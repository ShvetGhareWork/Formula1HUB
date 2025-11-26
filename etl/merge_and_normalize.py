#!/usr/bin/env python3
"""
F1Hub ETL Script - Merge and Normalize Kaggle F1 Datasets
Processes multiple Kaggle CSV datasets and loads them into MongoDB
Supports reading from subdirectories to avoid file conflicts
"""

import os
import sys
import json
import argparse
import logging
from datetime import datetime
from pathlib import Path
import pandas as pd
from pymongo import MongoClient, UpdateOne
from fuzzywuzzy import fuzz
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configuration
INPUT_DIR = Path(os.getenv('ETL_INPUT_DIR', './input'))
LOG_DIR = Path(os.getenv('ETL_LOG_DIR', './logs'))
MONGO_URI = os.getenv('MONGO_URI', 'mongodb://localhost:27017/f1hub')
BATCH_SIZE = int(os.getenv('ETL_BATCH_SIZE', 1000))

# Setup logging
LOG_DIR.mkdir(exist_ok=True)
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler(LOG_DIR / f'etl_{datetime.now().strftime("%Y%m%d_%H%M%S")}.log'),
        logging.StreamHandler(sys.stdout)
    ]
)
logger = logging.getLogger(__name__)


class F1ETL:
    def __init__(self, dry_run=False, reset=False, batch_size=BATCH_SIZE):
        self.dry_run = dry_run
        self.reset = reset
        self.batch_size = batch_size
        self.stats = {
            'drivers': {'new': 0, 'updated': 0},
            'constructors': {'new': 0, 'updated': 0},
            'circuits': {'new': 0, 'updated': 0},
            'races': {'new': 0, 'updated': 0},
            'results': {'new': 0, 'updated': 0},
            'lapTimes': {'new': 0, 'updated': 0},
            'pitStops': {'new': 0, 'updated': 0},
            'qualifying': {'new': 0, 'updated': 0},
        }
        
        # Load mappings
        self.load_mappings()
        
        # Connect to MongoDB
        if not dry_run:
            self.connect_db()

    def load_mappings(self):
        """Load column and name mappings"""
        mapping_file = Path(__file__).parent / 'sample_mappings.json'
        if mapping_file.exists():
            with open(mapping_file, 'r') as f:
                self.mappings = json.load(f)
        else:
            self.mappings = {
                'driver_names': {},
                'constructor_names': {}
            }
        logger.info("Loaded mappings")

    def connect_db(self):
        """Connect to MongoDB"""
        try:
            self.client = MongoClient(MONGO_URI)
            self.db = self.client.get_database()
            logger.info(f"Connected to MongoDB: {self.db.name}")
            
            if self.reset:
                logger.warning("RESET mode: Dropping existing collections")
                for collection in ['drivers', 'constructors', 'circuits', 'races', 'results', 'lapTimes', 'pitStops', 'qualifying']:
                    self.db[collection].drop()
                logger.info("Collections dropped")
        except Exception as e:
            logger.error(f"MongoDB connection failed: {e}")
            sys.exit(1)

    def find_csv_files(self, filename):
        """Find all CSV files with given name in input directory and subdirectories"""
        files = []
        
        # Check root input directory
        root_file = INPUT_DIR / filename
        if root_file.exists():
            files.append(root_file)
            logger.info(f"Found {filename} in root directory")
        
        # Check all subdirectories
        for subdir in INPUT_DIR.iterdir():
            if subdir.is_dir():
                subfile = subdir / filename
                if subfile.exists():
                    files.append(subfile)
                    logger.info(f"Found {filename} in {subdir.name}")
        
        return files

    def merge_dataframes(self, files):
        """Merge multiple CSV files into one DataFrame"""
        if not files:
            return None
        
        dfs = []
        for file in files:
            try:
                df = pd.read_csv(file)
                logger.info(f"Loaded {len(df)} rows from {file}")
                dfs.append(df)
            except Exception as e:
                logger.error(f"Error reading {file}: {e}")
        
        if not dfs:
            return None
        
        # Merge all dataframes
        merged_df = pd.concat(dfs, ignore_index=True)
        
        # Remove duplicates based on ID column (if exists)
        id_columns = [col for col in merged_df.columns if col.endswith('Id')]
        if id_columns:
            merged_df = merged_df.drop_duplicates(subset=id_columns[0], keep='first')
            logger.info(f"Merged to {len(merged_df)} unique rows")
        
        return merged_df

    def normalize_driver_name(self, forename, surname):
        """Normalize driver name using fuzzy matching"""
        full_name = f"{forename} {surname}"
        
        # Check exact match in mappings
        if full_name in self.mappings['driver_names']:
            return self.mappings['driver_names'][full_name]
        
        # Fuzzy match
        for known_name, canonical_name in self.mappings['driver_names'].items():
            if fuzz.token_sort_ratio(full_name, known_name) > 90:
                return canonical_name
        
        return {'forename': forename, 'surname': surname}

    def process_drivers(self):
        """Process drivers from CSV files"""
        logger.info("Processing drivers...")
        
        # Find all drivers.csv files
        files = self.find_csv_files('drivers.csv')
        if not files:
            logger.warning("No drivers.csv files found")
            return
        
        # Merge all files
        df = self.merge_dataframes(files)
        if df is None:
            return
        
        operations = []
        for _, row in df.iterrows():
            driver_doc = {
                'driverId': int(row['driverId']),
                'driverRef': row['driverRef'],
                'number': int(row['number']) if pd.notna(row.get('number')) else None,
                'code': row.get('code', '').upper() if pd.notna(row.get('code')) else None,
                'forename': row['forename'],
                'surname': row['surname'],
                'fullName': f"{row['forename']} {row['surname']}",
                'dob': pd.to_datetime(row['dob']).isoformat() if pd.notna(row.get('dob')) else None,
                'nationality': row['nationality'],
                'url': row.get('url'),
                'stats': {
                    'totalRaces': 0,
                    'totalWins': 0,
                    'totalPodiums': 0,
                    'totalPoles': 0,
                    'totalPoints': 0,
                    'totalChampionships': 0,
                    'totalFastestLaps': 0,
                    'dnfCount': 0,
                }
            }
            
            operations.append(
                UpdateOne(
                    {'driverId': driver_doc['driverId']},
                    {'$set': driver_doc},
                    upsert=True
                )
            )
        
        if not self.dry_run and operations:
            result = self.db.drivers.bulk_write(operations)
            self.stats['drivers']['new'] = result.upserted_count
            self.stats['drivers']['updated'] = result.modified_count
            logger.info(f"Drivers: {result.upserted_count} new, {result.modified_count} updated")
        else:
            logger.info(f"[DRY RUN] Would process {len(operations)} drivers")

    def process_constructors(self):
        """Process constructors from CSV files"""
        logger.info("Processing constructors...")
        
        files = self.find_csv_files('constructors.csv')
        if not files:
            logger.warning("No constructors.csv files found")
            return
        
        df = self.merge_dataframes(files)
        if df is None:
            return
        
        operations = []
        for _, row in df.iterrows():
            constructor_doc = {
                'constructorId': int(row['constructorId']),
                'constructorRef': row['constructorRef'],
                'name': row['name'],
                'nationality': row['nationality'],
                'url': row.get('url'),
                'stats': {
                    'totalRaces': 0,
                    'totalWins': 0,
                    'totalPodiums': 0,
                    'totalPoles': 0,
                    'totalPoints': 0,
                    'totalChampionships': 0,
                }
            }
            
            operations.append(
                UpdateOne(
                    {'constructorId': constructor_doc['constructorId']},
                    {'$set': constructor_doc},
                    upsert=True
                )
            )
        
        if not self.dry_run and operations:
            result = self.db.constructors.bulk_write(operations)
            self.stats['constructors']['new'] = result.upserted_count
            self.stats['constructors']['updated'] = result.modified_count
            logger.info(f"Constructors: {result.upserted_count} new, {result.modified_count} updated")
        else:
            logger.info(f"[DRY RUN] Would process {len(operations)} constructors")

    def process_circuits(self):
        """Process circuits from CSV files"""
        logger.info("Processing circuits...")
        
        files = self.find_csv_files('circuits.csv')
        if not files:
            logger.warning("No circuits.csv files found")
            return
        
        df = self.merge_dataframes(files)
        if df is None:
            return
        
        operations = []
        for _, row in df.iterrows():
            circuit_doc = {
                'circuitId': int(row['circuitId']),
                'circuitRef': row['circuitRef'],
                'name': row['name'],
                'location': row.get('location'),
                'country': row.get('country'),
                'lat': float(row['lat']) if pd.notna(row.get('lat')) else None,
                'lng': float(row['lng']) if pd.notna(row.get('lng')) else None,
                'alt': float(row['alt']) if pd.notna(row.get('alt')) else None,
                'url': row.get('url'),
            }
            
            operations.append(
                UpdateOne(
                    {'circuitId': circuit_doc['circuitId']},
                    {'$set': circuit_doc},
                    upsert=True
                )
            )
        
        if not self.dry_run and operations:
            result = self.db.circuits.bulk_write(operations)
            self.stats['circuits']['new'] = result.upserted_count
            self.stats['circuits']['updated'] = result.modified_count
            logger.info(f"Circuits: {result.upserted_count} new, {result.modified_count} updated")
        else:
            logger.info(f"[DRY RUN] Would process {len(operations)} circuits")

    def process_races(self):
        """Process races from CSV files"""
        logger.info("Processing races...")
        
        files = self.find_csv_files('races.csv')
        if not files:
            logger.warning("No races.csv files found")
            return
        
        df = self.merge_dataframes(files)
        if df is None:
            return
        
        operations = []
        for _, row in df.iterrows():
            race_doc = {
                'raceId': int(row['raceId']),
                'year': int(row['year']),
                'round': int(row['round']),
                'circuitId': int(row['circuitId']),
                'name': row['name'],
                'date': pd.to_datetime(row['date']).isoformat() if pd.notna(row.get('date')) else None,
                'time': row.get('time'),
                'url': row.get('url'),
            }
            
            operations.append(
                UpdateOne(
                    {'raceId': race_doc['raceId']},
                    {'$set': race_doc},
                    upsert=True
                )
            )
        
        if not self.dry_run and operations:
            result = self.db.races.bulk_write(operations)
            self.stats['races']['new'] = result.upserted_count
            self.stats['races']['updated'] = result.modified_count
            logger.info(f"Races: {result.upserted_count} new, {result.modified_count} updated")
        else:
            logger.info(f"[DRY RUN] Would process {len(operations)} races")

    def process_results(self):
        """Process results from CSV files"""
        logger.info("Processing results...")
        
        files = self.find_csv_files('results.csv')
        if not files:
            logger.warning("No results.csv files found")
            return
        
        df = self.merge_dataframes(files)
        if df is None:
            return
        
        # Process in batches
        for i in range(0, len(df), self.batch_size):
            batch = df.iloc[i:i+self.batch_size]
            operations = []
            
            for _, row in batch.iterrows():
                result_doc = {
                    'resultId': int(row['resultId']),
                    'raceId': int(row['raceId']),
                    'driverId': int(row['driverId']),
                    'constructorId': int(row['constructorId']),
                    'number': int(row.get('number', 0)) if pd.notna(row.get('number')) else None,
                    'grid': int(row['grid']),
                    'position': int(row['position']) if pd.notna(row.get('position')) and row['position'] != '\\N' else None,
                    'positionText': str(row.get('positionText', '')),
                    'positionOrder': int(row['positionOrder']),
                    'points': float(row['points']),
                    'laps': int(row['laps']),
                    'time': row.get('time'),
                    'milliseconds': int(row['milliseconds']) if pd.notna(row.get('milliseconds')) else None,
                    'fastestLap': int(row['fastestLap']) if pd.notna(row.get('fastestLap')) else None,
                    'rank': int(row['rank']) if pd.notna(row.get('rank')) else None,
                    'fastestLapTime': row.get('fastestLapTime'),
                    'fastestLapSpeed': float(row['fastestLapSpeed']) if pd.notna(row.get('fastestLapSpeed')) else None,
                    'statusId': int(row['statusId']),
                }
                
                operations.append(
                    UpdateOne(
                        {'resultId': result_doc['resultId']},
                        {'$set': result_doc},
                        upsert=True
                    )
                )
            
            if not self.dry_run and operations:
                result = self.db.results.bulk_write(operations)
                self.stats['results']['new'] += result.upserted_count
                self.stats['results']['updated'] += result.modified_count
                logger.info(f"Results batch {i//self.batch_size + 1}: {result.upserted_count} new, {result.modified_count} updated")
        
        if self.dry_run:
            logger.info(f"[DRY RUN] Would process {len(df)} results")

    def run(self):
        """Run the complete ETL process"""
        logger.info("=" * 80)
        logger.info("F1Hub ETL Process Started")
        logger.info(f"Mode: {'DRY RUN' if self.dry_run else 'LIVE'}")
        logger.info(f"Reset: {self.reset}")
        logger.info(f"Batch Size: {self.batch_size}")
        logger.info(f"Input Directory: {INPUT_DIR.absolute()}")
        logger.info("=" * 80)
        
        start_time = datetime.now()
        
        try:
            # Process all entities
            self.process_drivers()
            self.process_constructors()
            self.process_circuits()
            self.process_races()
            self.process_results()
            
            # Print summary
            logger.info("=" * 80)
            logger.info("ETL Process Completed Successfully")
            logger.info(f"Duration: {datetime.now() - start_time}")
            logger.info("\nSummary:")
            for entity, counts in self.stats.items():
                logger.info(f"  {entity}: {counts['new']} new, {counts['updated']} updated")
            logger.info("=" * 80)
            
        except Exception as e:
            logger.error(f"ETL process failed: {e}", exc_info=True)
            sys.exit(1)
        finally:
            if hasattr(self, 'client'):
                self.client.close()


def main():
    parser = argparse.ArgumentParser(description='F1Hub ETL - Merge and normalize Kaggle F1 datasets')
    parser.add_argument('--dry-run', action='store_true', help='Preview changes without writing to database')
    parser.add_argument('--reset', action='store_true', help='Drop existing collections before import')
    parser.add_argument('--batch-size', type=int, default=BATCH_SIZE, help='Batch size for bulk operations')
    
    args = parser.parse_args()
    
    # Create input directory if it doesn't exist
    INPUT_DIR.mkdir(exist_ok=True)
    
    # Run ETL
    etl = F1ETL(dry_run=args.dry_run, reset=args.reset, batch_size=args.batch_size)
    etl.run()


if __name__ == '__main__':
    main()

# ETL Input Directory Structure

## Recommended Structure: Organized by Dataset

To avoid file conflicts, organize CSV files by dataset:

```
etl/input/
├── dataset1-championship-1950-2020/
│   ├── drivers.csv
│   ├── constructors.csv
│   ├── circuits.csv
│   ├── races.csv
│   ├── results.csv
│   ├── qualifying.csv
│   ├── lap_times.csv
│   ├── pit_stops.csv
│   ├── driver_standings.csv
│   ├── constructor_standings.csv
│   └── status.csv
│
├── dataset2-race-data-1950-2017/
│   ├── drivers.csv
│   ├── constructors.csv
│   ├── races.csv
│   ├── results.csv
│   ├── lap_times.csv
│   ├── pit_stops.csv
│   └── status.csv
│
├── dataset3-race-results-1950-2022/
│   ├── race_results.csv
│   ├── drivers.csv
│   └── teams.csv
│
└── dataset4-drivers-stats/
    └── drivers_stats.csv
```

## Download Instructions

### 1. Formula 1 World Championship (1950-2020)
**URL:** https://www.kaggle.com/datasets/rohanrao/formula-1-world-championship-1950-2020

1. Download the dataset ZIP
2. Create folder: `dataset1-championship-1950-2020`
3. Extract all CSV files into that folder

### 2. Formula 1 Race Data (1950-2017)
**URL:** https://www.kaggle.com/datasets/cjgdev/formula-1-race-data-19502017

1. Download the dataset ZIP
2. Create folder: `dataset2-race-data-1950-2017`
3. Extract all CSV files into that folder

### 3. Formula One Race Results (1950-2022)
**URL:** https://www.kaggle.com/datasets/ignale/formula-one-races-results-1950-2022

1. Download the dataset ZIP
2. Create folder: `dataset3-race-results-1950-2022`
3. Extract all CSV files into that folder

### 4. F1 Drivers Dataset (Career Stats)
**URL:** https://www.kaggle.com/datasets/dubradave/formula-1-drivers-dataset

1. Download the dataset ZIP
2. Create folder: `dataset4-drivers-stats`
3. Extract all CSV files into that folder

## After Organizing Files

The ETL script will automatically:
- ✅ Read from all subdirectories
- ✅ Merge data from multiple sources
- ✅ Deduplicate records
- ✅ Normalize column names
- ✅ Handle conflicts intelligently

Run the ETL:

```bash
cd etl

# Preview what will be imported
python merge_and_normalize.py --dry-run

# Import all data
python merge_and_normalize.py
```

## Why This Structure?

✅ **No file conflicts** - Each dataset in its own folder  
✅ **Easy to manage** - Clear which files came from which source  
✅ **Traceable** - Can identify data source if issues arise  
✅ **Flexible** - Easy to add/remove datasets  

## Quick Commands

```bash
# Create the folder structure
cd etl/input
mkdir dataset1-championship-1950-2020
mkdir dataset2-race-data-1950-2017
mkdir dataset3-race-results-1950-2022
mkdir dataset4-drivers-stats

# Then extract each Kaggle ZIP into its respective folder
```

The ETL script has been updated to scan all subdirectories automatically!

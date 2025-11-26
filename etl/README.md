# F1Hub ETL

Place your Kaggle CSV files in this directory:

## Required Files:
- drivers.csv
- constructors.csv
- circuits.csv
- races.csv
- results.csv
- lap_times.csv (optional)
- pit_stops.csv (optional)
- qualifying.csv (optional)

## Usage:

```bash
# Preview changes
python merge_and_normalize.py --dry-run

# Run full import
python merge_and_normalize.py

# Reset and reimport
python merge_and_normalize.py --reset

# Custom batch size
python merge_and_normalize.py --batch-size 500
```

## Data Sources:

1. Formula 1 World Championship (1950-2020)
   https://www.kaggle.com/datasets/rohanrao/formula-1-world-championship-1950-2020

2. Formula 1 Race Data (1950-2017)
   https://www.kaggle.com/datasets/cjgdev/formula-1-race-data-19502017

3. Formula One Race Results (1950-2022)
   https://www.kaggle.com/datasets/ignale/formula-one-races-results-1950-2022

4. F1 Drivers Dataset
   https://www.kaggle.com/datasets/dubradave/formula-1-drivers-dataset

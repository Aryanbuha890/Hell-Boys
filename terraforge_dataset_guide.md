# 📂 TerraForge — Master Dataset Acquisition Guide
*The Ultimate Step-by-Step Guide to Sourcing the 8 Core Data Components.*

I have already created the exact folder structure on your computer at **`D:\Dotslash SVNIT\TerraForge\data\`**. 

Your job is to go to the links provided, search the exact text, download the CSV, rename it exactly as shown, and place it in the correct folder.

---

## 🔗 LINK 1: Emissions & Weather (The Triggers)

### 1. Fire Hotspots (NASA)
*   **Where to go:** [NASA FIRMS Archive](https://firms.modaps.eosdis.nasa.gov/download/)
*   **What to do:** 
    1. Select "VIIRS NO20" or "MODIS" sensor.
    2. Select Region: "South Asia" or "India".
    3. Select Date Range: Use the last 2 years (e.g., Jan 2023 to Dec 2024).
    4. Click "Download" (Requires free NASA Earthdata account).
*   **What to name the file:** `fire_data_india_2023-24.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\1_fire_emissions\nasa_firms\`

### 1b. Industrial CO₂ Emissions (Climate TRACE) - *Advanced/Optional*
*   *Note: This strengthens causal evidence and improves enforcement reports for the Admin dashboard.*
*   **Where to go:** [Climate TRACE Data Downloads](https://climatetrace.org/data)
*   **What to do:**
    1. Filter by country: India.
    2. Filter by sector: Industry and Transport.
    3. Download the state-level emissions CSV.
*   **What to name the file:** `climate_trace_emissions_india.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\1_fire_emissions\climate_trace\`

### 2. Air Quality / Pollution (OpenAQ)
*   **Where to go:** [OpenAQ Explorer](https://openaq.org/explore/)
*   **What to do:**
    1. Search location: "Delhi", "Punjab", or "Gujarat" (Pick your target region).
    2. Filter by parameters: PM2.5, PM10.
    3. Click the "Download Data" icon (CSV format).
*   **What to name the file:** `openaq_pm25_target_region.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\2_air_weather\openaq_pollution\`

### 3. Weather & Temperature (IMD via data.gov.in)
*   **Where to go:** [data.gov.in](https://www.data.gov.in/)
*   **What to search:** `"District Rainfall Normal"` and secondly `"Maximum and Minimum Temperature"`
*   **What to do:** Click on the most recent dataset (e.g., 2022/2023) and click the **CSV / JSON download button**.
*   **What to name the files:** `district_rainfall_imd.csv` and `district_temperature_imd.csv`
*   **Where to save them:** `D:\Dotslash SVNIT\TerraForge\data\2_air_weather\imd_weather\`

---

## 🔗 LINK 2: Environment Health & Agriculture

### 4. Groundwater Quality (CGWB via data.gov.in)
*   **Where to go:** [data.gov.in](https://www.data.gov.in/)
*   **What to search:** `"Groundwater Quality Data"` or `"Water Quality Monitoring Stations"`
*   **What to do:** Look for the dataset published by the Ministry of Jal Shakti. Download the CSV that contains parameters like TDS, Nitrate, or Fluoride.
*   **What to name the file:** `groundwater_quality_cgwb.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\3_water_quality\cgwb_groundwater\`

### 5. Crop Health / NDVI (Bhuvan or USGS)
*   *Note: NDVI acts as the "Crop Stress" indicator showing if crops are dying due to air/weather.*
*   **Where to go:** [Bhuvan ISRO VEDAS](https://vedas.sac.gov.in/vedas/) or [USGS EarthExplorer](https://earthexplorer.usgs.gov/)
*   **What to search:** `"Vegetation Index"` or `"NDVI India"`
*   **What to do:** Request the latest time-series CSV extract for agricultural zones, or download the spatial data if CSV isn't directly available (we can process this in Python later).
*   **What to name the file:** `ndvi_crop_health.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\4_crop_health\usgs_ndvi\`

### 6. Crop Production & Yield (data.gov.in)
*   **Where to go:** [data.gov.in](https://www.data.gov.in/)
*   **What to search:** `"District wise Area, Production and Yield"` or `"Crop Production Statistics"`
*   **What to do:** Download the dataset published by the Ministry of Agriculture.
*   **What to name the file:** `crop_production_yield.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\4_crop_health\crop_production\`

---

## 🔗 LINK 3: Livestock & Economy (The Output)

### 7. Milk Production Yield (data.gov.in)
*   **Where to go:** [data.gov.in](https://www.data.gov.in/)
*   **What to search:** `"Season wise Milk Production"` or `"Estimates of Milk Production"`
*   **What to do:** Download the CSV from the Dept of Animal Husbandry.
*   **What to name the file:** `milk_production_seasons.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\5_livestock\nddb_milk_yield\`

### 8. Mandi Prices / Farm Income (data.gov.in)
*   **Where to go:** [data.gov.in](https://www.data.gov.in/)
*   **What to search:** `"Agmarknet Mandi Prices"` or `"Daily Wholesale Price of Agricultural Commodities"`
*   **What to do:** Download the most recent CSV (this dataset is huge, so a 1-year snapshot is fine).
*   **What to name the file:** `agmarknet_mandi_prices_2024.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\4_crop_health\agmarknet_prices\`

### 9. Population & Vulnerability (data.gov.in)
*   **Where to go:** [data.gov.in](https://www.data.gov.in/)
*   **What to search:** `"District population census"` or `"Rural Households"`
*   **What to do:** Download the standard Census CSV data from the Ministry of Home Affairs.
*   **What to name the file:** `census_population_rural.csv`
*   **Where to save it:** `D:\Dotslash SVNIT\TerraForge\data\6_vulnerability\census_population\`

---

## 💻 What Happens Next?
Once you have saved these 9 files exactly as named above into their respective folders, **do not worry if they look messy or have empty rows**. 

When we build the Python backend, our first file will be `data_pipeline.py`. It will:
1. Automatically scan `D:\Dotslash SVNIT\TerraForge\data\`
2. Clean all the missing values.
3. Merge them based on `Date` and `District`.
4. Run the **Granger Causality** math on the merged data.
5. Save the final clean version in `D:\Dotslash SVNIT\TerraForge\data\7_processed_clean\`.

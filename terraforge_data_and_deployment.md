# 🌍 TerraForge — Data, AI & Deployment Strategy
*A-to-Z guide for preparing the backend while the frontend is being built.*

Since you are reducing the frontend to **3 users (Farmer, Admin, NGO)**, we will consolidate the Environmental Officer's data into the Admin dashboard, and the Livestock Manager's data into the NGO/Admin dashboards.

While the frontend is being built, your job is to download the following datasets and prepare the Conda environment.

---

## 📊 PART 1: The Datasets (The Foundation of TerraForge)

To power the core features (Crop Stress Index, Vulnerability Maps, Cattle Risk, Economic Loss), you need real historical data spanning at least **2-3 years (e.g., 2021-2024)** for a specific region (like Punjab-Haryana or Gujarat). 

Here is the **exact, upgraded dataset checklist** to download. 

### 🟢 1. The "CRITICAL 3" You Must Download First
These three unlock your most powerful dashboard features (Vulnerability Maps, Crop Stress, Water Alerts):

1. **💧 Water Quality Data** (Crucial for Cattle & Human Health risk)
   *   **Source:** `data.gov.in` (from Central Ground Water Board)
   *   **Search:** "Groundwater Quality Data" or "Water Quality Monitoring Stations" (TDS / Fluoride / Nitrate levels).
2. **🌿 Crop Health / NDVI** (Powers the Crop Stress Index)
   *   **Source:** United States Geological Survey (USGS) or Bhuvan (ISRO)
   *   **Search:** "NDVI India satellite data" or "Vegetation index".
3. **👥 Population / Vulnerability** (Powers the NGO Impact Scale)
   *   **Source:** Census of India / `data.gov.in`
   *   **Search:** "District population", "Rural households", or "Livelihood dependency".

### 🟡 2. The Core Chain Datasets (Environment → Agriculture → Economy)
1. **🔥 Emissions & Fires**
   *   **Source for Fires:** [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov/) (Download VIIRS active fire hotspots CSVs).
   *   **Source for Sector Emissions:** [Climate TRACE](https://climatetrace.org/data) (Industry & Transport state-level emissions).
2. **💨 Air Quality & Weather**
   *   **Source:** [OpenAQ](https://openaq.org/) or CPCB API for PM2.5/AQI.
   *   **Source:** `data.gov.in` (Search: "District Rainfall Normal" and "Maximum and Minimum Temperature").
3. **🌾 Agriculture & Economy**
   *   **Source:** `data.gov.in` (Search: "Agmarknet Mandi Prices" and "Crop Production Statistics").
4. **🐄 Livestock Production**
   *   **Source:** `data.gov.in` (Search: "Season wise Milk Production").

### 🔵 3. Powerful "Bonus" Datasets (Optional for Hackathon)
1. **🏥 Health Indicators** (From National Health Mission: "Respiratory disease cases").
2. **🐄 Livestock Population** (From Dept of Animal Husbandry: "District cattle population").

### 🏆 Which ones to use for the Hackathon?
You do **not** need 20 datasets right now. To guarantee a working demo, strong judging, and a reliable causal model, you only need this **Minimum Complete System (8 Datasets)**:
`1. Fires` • `2. AQI` • `3. Weather` • `4. Water Quality` • `5. NDVI` • `6. Crop Production` • `7. Milk Production` • `8. Population / Mandi Prices`

> **💡 YOUR TASK RIGHT NOW:** Create a folder inside `D:\Dotslash SVNIT\TerraForge\data\` and download these CSVs into it. Clean them (remove empty rows) using Pandas.

---

## 🤖 PART 2: ML Models Preparation

You already have the hardest parts done! Here is the complete list of models and their status:

### ✅ 1. Existing Models (Already in your `backend/models` folder)
*   **Whisper Multilingual (Fine-tuned):** Used for converting Farmer's Gujarati/Hindi voice to English text.
*   **TinyLlama 1.1B (with LoRA Adapters):** Returns the intelligent, agriculture-specific answer to the farmer quickly.
*   **NLLB-200-Distilled-600M:** *(Action: Need to download)*
    *   Run this in your terminal to download it locally to your conda env so it runs offline:
    *   `python -c "from transformers import AutoModelForSeq2SeqLM; AutoModelForSeq2SeqLM.from_pretrained('facebook/nllb-200-distilled-600M', cache_dir='./models/')"`

### 🚧 2. Models to Train (The "Causal AI")
Since TerraForge is about the **5-link chain**, you don't need massive Neural Networks for the core logic. You will train **Statistical and Cascade Regression Models**.

You will use these libraries in your Conda environment:
*   `pip install statsmodels pmdarima scikit-learn networkx`

**The Models you will train:**
1.  **Granger Causality Model (statsmodels):**
    *   *Input:* Fire CSV + AQI CSV + NDVI CSV.
    *   *Output:* A mathematical proof (p-value < 0.05) that Fires *cause* AQI drops 3 days later, which *cause* Crop NDVI (health) drops 14 days later.
2.  **Cascade Regressors (RandomForestRegressor):**
    *   *Input:* Today's Fire count + Temperature + Water Quality.
    *   *Output:* Predicts exact ₹ loss in mandi prices next week.
    *   *Note:* These train in seconds on CPU, so you can train them right before the presentation on your downloaded CSVs!

---

## 🚀 PART 3: A-to-Z Architecture & Deployment Plan

To win the hackathon, the deployment must look professional and scalable. Here is the architecture we are building towards:

### 1. The Frontend (Next.js 14 App Router)
*   **What it is:** The UI with the interactive maps, charts, and voice button.
*   **Where to Deploy:** **Vercel** or **Render** (Free tier).
*   *Why:* Vercel is made by the creators of Next.js. It deploys directly from your GitHub repo in 2 minutes globally.

### 2. The Backend (Python FastAPI)
*   **What it is:** The server that runs TinyLlama, Whisper, and the Causal ML models.
*   **The Catch:** Free cloud servers (like PythonAnywhere or Render free tier) **DO NOT HAVE GPUs**. TinyLlama and Whisper will crash or take 30 seconds to answer on a free cloud CPU.
*   **THE HACKATHON SOLUTION:**
    *   Deploy the **Frontend to Vercel** (so judges can open it on their phones via a live URL).
    *   Run the **FastAPI Backend LOCALLY on your laptop's GPU** (`uvicorn main:app --host 0.0.0.0 --port 8000`).
    *   Use **Ngrok** (`ngrok http 8000`) or **Cloudflare Tunnels** to expose your local backend to the internet securely.
    *   Put the Ngrok URL into your Vercel frontend's [.env](file:///d:/AgriForge/Urban%20Intel%20AI/Urban_Intel_AI/.env) file!
    *   *Result:* The judges see a live `.com` website on their phones, but when they press the Voice Button, the heavy AI processing is being done securely by your laptop's GPU in the background! It looks like magic and zero cloud costs.

### 3. The Database (Supabase)
*   **What it is:** Stores the user profiles (Farmer vs Admin), the generated alerts, and chat history.
*   **Where to Deploy:** Use **Supabase Cloud** (Free tier). It gives you a real PostgreSQL database with a live API instantly.

### Summary Flow when Live:
1. Judge opens `terraforge.vercel.app` on their phone.
2. Judge selects "Admin", logs in through Supabase.
3. Judge moves the "What-If" slider.
4. Next.js sends POST request to `https://your-ngrok-url.app`.
5. Ngrok tunnels it to your Laptop running the Conda env.
6. Local Python Granger Causality calculations execute on the datasets.
7. Ngrok sends the resulting Cascade back to the phone instantly!

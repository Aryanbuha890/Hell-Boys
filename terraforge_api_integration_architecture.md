# 🧠 TerraForge — How the AI and APIs Actually Connect

You asked a very smart question: *“If we are downloading all these historical CSVs to train the models, how does the live API integration work when the platform is running? How do they connect?”*

Here is the exact technical flow of how we separate **Training (Past)** from **Live Integration (Present/Future)**, and how all 4 pieces (CSVs, ML Models, Live APIs, and TinyLlama) talk to each other to generate the "Wow Factor" analysis on the dashboards.

---

## 🏗️ Phase 1: The Offline Training (What we do with the CSVs)
The CSVs you download (2021-2024 data for Fires, AQI, Water, Yields) are **ONLY used once** before the hackathon starts.

1.  **Feed CSVs to the Causal Algorithm:** We write a Python script that reads the historical CSVs and runs Granger Causality (a statistical math test).
2.  **Discover the Rules:** The math finds the exact "Rules" of the chain for your region. For example, it calculates: 
    *   *Rule A:* `100 extra fires` = `+50 AQI` (Delay: 3 days)
    *   *Rule B:* `+50 AQI` = `-2 Ltr Milk/day` (Delay: 5 days)
    *   *Rule C:* `+50 AQI` = `15% Crop Stress`
3.  **Save the Rules:** We save these discovered rules as a mathematical model file (`.pkl` or `.joblib`), just like you save a neural network.

---

## ⚡ Phase 2: The Live API Integration (When the App is Running)
When the judges look at the TerraForge Admin or NGO dashboard, the system is **NOT** looking at the old CSVs. It is doing this:

### 📡 1. Fetching Live Data (from APIs)
Every time a user opens the dashboard, your FastAPI Python server instantly calls these 100% free external Live APIs:
*   **Weather API (Open-Meteo):** Gets today's exact temperature and rainfall for the user's GPS coordinates.
*   **Air Quality API (OpenAQ or WAQI):** Gets today's real-time PM2.5 and AQI.
*   **Fires API (NASA FIRMS Live API):** Gets the number of active fires detected by satellites *today*.

### 🧮 2. Generating the Cascade Analysis (The Math Models)
Your FastAPI server takes today's live numbers (e.g., *Today's AQI is 300*) and feeds them directly into the mathematical "Rules" we saved in Phase 1:
*   **Live Input:** AQI = 300.
*   **Model Calculation:** `AQI 300` hits *Rule B* and *Rule C*.
*   **Live Output:** The server instantly calculates: "Milk yield will drop by 4 liters next week. Crop stress is currently 22%."

### 📝 3. Making it Human-Readable (TinyLlama)
Numbers look boring to a farmer or an NGO worker. We need to generate an **Analysis Alert**. This is where your locally trained **TinyLlama** comes in.

The FastAPI server sends a hidden prompt to TinyLlama:
> *"System: You are an agricultural AI. Data: The AQI today is 300. Our models predict a 4-liter milk drop next week and 22% crop stress. The user is a Farmer. Write a short alert in 2 sentences."*

**TinyLlama generates:** 
> *"⚠️ High pollution alert! The air quality is currently severe. We predict your cattle's milk yield may drop next week, so please keep them indoors and ensure clean water."*

### 🗣️ 4. Voice and Translation (NLLB + Whisper)
If the Farmer pressed the Voice Button and spoke Gujarati:
1.  Farmer voice → **Whisper Model** → Translates speech to English text.
2.  English text searches the Live Data and gets the TinyLlama response (in English).
3.  English response → **NLLB-200** → Translates back to Gujarati text.
4.  Gujarati text → Sent to Frontend to be displayed and spoken aloud.

---

## 🆚 Summary of the "Pipeline"

Here is the flow from start to finish on a Live Dashboard:

```text
[LIVE API: OpenAQ says AQI is 250]
                 ↓
[PYTHON BACKEND feeds '250' into the trained Causal Model]
                 ↓
[CAUSAL MODEL mathematically predicts 'Crop Stress = +18%']
                 ↓
[TINYLLAMA reads the prediction and writes a readable 'Evidence Report']
                 ↓
[NEXT.JS FRONTEND displays the Report, and plots '18%' on the visual Chain]
```

### Why this structure wins Hackathons:
1.  **It's real AI:** You aren't just writing `if AQI > 200 then alert "Bad Air"`. You are using mathematical Granger Causality to *predict the future* based on historical facts.
2.  **It's scalable:** If you want to deploy this to 10,000 farmers tomorrow, you just swap the free APIs for paid APIs. Everything else runs flawlessly.
3.  **It's offline-capable for inference:** TinyLlama, Whisper, and NLLB run entirely offline on your GPU, meaning zero latency and zero cloud costs.

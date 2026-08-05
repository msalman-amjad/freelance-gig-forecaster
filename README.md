# 🚀 Freelance Gig Forecaster AI

An AI-powered web application that helps freelancers estimate their probability of securing a gig based on their hourly rate, delivery timeline, portfolio size, and technical stack. 

Stop guessing and start winning gigs by using machine learning to find your perfect pricing sweet spot!

## 🌐 Live Demo
- **Frontend (Vercel):** [https://freelance-gig-forecaster.vercel.app](https://freelance-gig-forecaster.vercel.app)
- **Backend API (Render):** [https://freelance-gig-forecaster.onrender.com](https://freelance-gig-forecaster.onrender.com)

## ✨ Features
- **Instant AI Predictions:** Get real-time feedback on your gig proposals before you hit send.
- **Data-Driven Insights:** Uses a trained Scikit-Learn Gradient Boosting model to analyze historical conversion rates.
- **Modern UI/UX:** Sleek, dark-mode glassmorphism interface built with the latest React 19 and Tailwind CSS v4.
- **High-Performance API:** Lightning-fast inference via a Python FastAPI backend.

## 🛠️ Tech Stack
**Frontend:**
- React 19 (via Vite)
- Tailwind CSS v4
- Lucide React (Icons)

**Backend / Machine Learning:**
- Python 3
- FastAPI & Uvicorn
- Scikit-Learn (GradientBoostingClassifier)
- Pandas & Joblib (Model persistence)

---

## 💻 Local Development Setup

To run this project locally, you will need to start both the frontend development server and the backend API server.

### 1. Backend Setup (FastAPI + Machine Learning)
Open a terminal and navigate to the `backend` folder:
```bash
cd backend
```

Create a virtual environment and install the required dependencies:
```bash
python -m venv venv
# Activate on Windows:
.\venv\Scripts\activate
# Activate on Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

Start the FastAPI server:
```bash
uvicorn api:app --reload
```
The backend API will now be running on `http://127.0.0.1:8000`.

### 2. Frontend Setup (React + Vite)
Open a **new** terminal and navigate to the `frontend` folder:
```bash
cd frontend
```

Install the Node modules:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```
The frontend will now be running on `http://localhost:5173`. 

*(Note: The frontend will automatically route requests to the live Render backend by default. To point it to your local backend for testing, create a `.env.local` file in the `frontend` directory with `VITE_API_URL="http://127.0.0.1:8000"`).*

---

## 📡 API Documentation
The backend exposes a single POST endpoint for making predictions.

**Endpoint:** `POST /predict`

**Request Payload:**
```json
{
  "hourly_rate": 50,
  "delivery_days": 7,
  "portfolio_items": 10,
  "tech_stack": "React"
}
```

**Response:**
```json
{
  "hired": 1,
  "confidence": 0.8299
}
```
*(You can also visit `http://127.0.0.1:8000/docs` when running locally to use the interactive Swagger UI).*

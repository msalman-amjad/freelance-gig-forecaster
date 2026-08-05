from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import pandas as pd
import os

app = FastAPI(title="Freelance Gig Forecaster API")

# Enable CORS so the frontend can communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "https://freelance-gig-forecaster.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, 'gig_forecaster_model.pkl')
model = joblib.load(model_path)

# Define the input data schema
class GigData(BaseModel):
    hourly_rate: float
    delivery_days: int
    portfolio_items: int
    tech_stack: str

@app.get("/")
def home():
    return {"message": "Freelance Gig Forecaster API is running"}

@app.post("/predict")
def predict(data: GigData):
    # Convert the input data to a pandas DataFrame (as expected by the pipeline)
    df = pd.DataFrame([data.model_dump()])
    
    # Get the prediction and probability
    prediction = model.predict(df)
    probabilities = model.predict_proba(df)
    
    # Assuming the positive class (hired) is at index 1
    confidence = float(probabilities[0][1])
    
    # Return the prediction result and confidence score
    return {
        "hired": int(prediction[0]),
        "confidence": confidence
    }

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
    allow_origins=["*"],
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
    
    # Get the prediction
    prediction = model.predict(df)
    
    # Return the prediction result
    return {"hired": int(prediction[0])}

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd
import numpy as np
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Ideally, restrict this to your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the model
try:
    model_path = os.path.join(os.path.dirname(__file__), 'cardio_prediction_model.pkl')
    pipeline = joblib.load(model_path)
    print("Model loaded successfully.")
except Exception as e:
    print(f"Error loading model: {e}")
    # In a real app, you might want to exit or handle this more gracefully
    pipeline = None

class PatientData(BaseModel):
    age: int
    gender: int
    height: int
    weight: float
    ap_hi: int
    ap_lo: int
    cholesterol: int
    gluc: int
    smoke: int
    alco: int
    active: int

@app.post("/predict")
def predict(data: PatientData):
    if pipeline is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    # Create a DataFrame from the input data
    input_df = pd.DataFrame([data.dict()])
    
    try:
        # Make prediction
        prediction = pipeline.predict(input_df)[0]
        probability = pipeline.predict_proba(input_df)[0][1]
        
        return {
            "prediction": int(prediction),
            "probability": float(probability),
            "risk_level": "High Risk" if prediction == 1 else "Low Risk"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

from fastapi.responses import HTMLResponse, FileResponse
from fastapi.staticfiles import StaticFiles

# Serve static files from the React frontend build
frontend_path = os.path.join(os.path.dirname(__file__), "frontend", "dist")
if os.path.exists(frontend_path):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_path, "assets")), name="assets")

    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        # Serve the requested file if it exists (e.g., vite.svg, favicon.ico)
        requested_path = os.path.join(frontend_path, full_path)
        if full_path and os.path.isfile(requested_path):
            return FileResponse(requested_path)
        
        # fallback: Serve index.html for any remaining route so React Router can handle it
        index_path = os.path.join(frontend_path, "index.html")
        if os.path.exists(index_path):
            with open(index_path, "r", encoding="utf-8") as f:
                return HTMLResponse(content=f.read(), status_code=200)
        return HTMLResponse(content="Frontend build not found. Run npm run build.", status_code=404)
else:
    print(f"Warning: Frontend build directory not found at {frontend_path}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("api:app", host="0.0.0.0", port=8000, reload=True)

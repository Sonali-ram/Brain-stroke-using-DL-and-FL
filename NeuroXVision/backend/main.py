from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
import uvicorn
import os
import sys
import numpy as np
from typing import Dict, Any
import logging
from datetime import datetime

# Add the project root to the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Import our model handler
from model_handler import StrokeModel

# Import PDF generator
from pdf_generator import generate_neuroxvision_pdf

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="NeuroXVision Stroke Detection API",
    description="AI-powered stroke detection system using CNN and Federated Learning",
    version="2.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize the model
model_handler = StrokeModel()

@app.get("/ping", summary="Health check endpoint")
async def ping():
    """
    Health check endpoint to verify the API is running.
    Returns a simple JSON response with status information.
    """
    return {"status": "healthy", "message": "NeuroXVision API is running"}

@app.post("/predict", summary="Stroke detection prediction")
async def predict(file: UploadFile = File(...)):
    """
    Accepts an MRI/CT image upload, processes it, runs inference using the stroke detection model,
    and returns JSON output with predicted class and confidence score.
    
    Args:
        file: Uploaded image file (JPEG, PNG, etc.)
        
    Returns:
        JSON response with prediction results
    """
    try:
        # Validate file type
        if not file.content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="Invalid file type. Please upload an image file.")
        
        # Read image file
        contents = await file.read()
        
        # Process image and run prediction
        result = model_handler.predict(contents)
        
        return JSONResponse(content=result)
        
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.get("/", summary="API Root")
async def root():
    """API root endpoint with basic information"""
    return {
        "message": "Welcome to NeuroXVision Stroke Detection API",
        "version": "2.0.0",
        "endpoints": {
            "health_check": "/ping",
            "prediction": "/predict",
            "generate_pdf": "/generate-pdf"
        }
    }

@app.post("/generate-pdf", summary="Generate diagnostic PDF report")
async def generate_pdf(
    patient_id: str = Form(...),
    patient_name: str = Form(...),
    scan_type: str = Form(...),
    hospital: str = Form(...),
    prediction_result: str = Form(...),
    confidence_hemorrhagic: float = Form(...),
    confidence_ischemic: float = Form(...),
    confidence_normal: float = Form(...)
):
    """
    Generate a professional PDF diagnostic report based on prediction results.
    
    Args:
        patient_id: Patient identification number
        patient_name: Patient name
        scan_type: Type of scan (MRI/CT)
        hospital: Hospital name
        prediction_result: Predicted stroke type
        confidence_hemorrhagic: Confidence score for hemorrhagic
        confidence_ischemic: Confidence score for ischemic
        confidence_normal: Confidence score for normal
        
    Returns:
        PDF file download
    """
    try:
        # Prepare patient data
        patient_data = {
            "id": patient_id,
            "name": patient_name,
            "scan_type": scan_type,
            "scan_date": datetime.now().strftime("%Y-%m-%d"),
            "hospital": hospital
        }
        
        # Prepare confidence scores
        confidence_scores = {
            "Haemorrhagic": float(confidence_hemorrhagic),
            "Ischemic": float(confidence_ischemic),
            "Normal": float(confidence_normal)
        }
        
        # Generate PDF filename
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        pdf_filename = f"NeuroXVision_Report_{patient_id}_{timestamp}.pdf"
        pdf_path = os.path.join("reports", pdf_filename)
        
        # Create reports directory if it doesn't exist
        os.makedirs("reports", exist_ok=True)
        
        # Generate the PDF report
        generated_path = generate_neuroxvision_pdf(
            patient_data=patient_data,
            prediction_result=prediction_result,
            confidence_scores=confidence_scores,
            save_path=pdf_path
        )
        
        # Return the PDF file
        return FileResponse(
            path=generated_path,
            media_type='application/pdf',
            filename=pdf_filename
        )
        
    except Exception as e:
        logger.error(f"PDF generation error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"PDF generation failed: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8002)
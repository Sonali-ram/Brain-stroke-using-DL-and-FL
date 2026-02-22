# NeuroXVision API Documentation

This document provides technical details about the NeuroXVision backend API endpoints.

## Base URL

```
http://localhost:8001
```

For production deployments, this will be your configured domain.

## Authentication

All endpoints are publicly accessible. In production, consider implementing authentication middleware.

## Endpoints

### Health Check

#### `GET /ping`

Health check endpoint to verify the API is running.

**Response:**
```json
{
  "status": "healthy",
  "message": "NeuroXVision API is running"
}
```

### Root Endpoint

#### `GET /`

API root endpoint with basic information.

**Response:**
```json
{
  "message": "Welcome to NeuroXVision Stroke Detection API",
  "version": "2.0.0",
  "endpoints": {
    "health_check": "/ping",
    "prediction": "/predict",
    "generate_pdf": "/generate-pdf"
  }
}
```

### Stroke Detection

#### `POST /predict`

Accepts an MRI/CT image upload, processes it, runs inference using the stroke detection model, and returns JSON output with predicted class and confidence score.

**Request:**
- **Method**: POST
- **Content-Type**: multipart/form-data
- **Body**:
  - `file`: Image file (JPEG, PNG, etc.)

**Response:**
```json
{
  "predicted_class": "Ischemic",
  "confidence": 0.92,
  "class_probabilities": {
    "Haemorrhagic": 0.05,
    "Ischemic": 0.92,
    "Normal": 0.03
  }
}
```

**Error Responses:**
- 400: Invalid file type
- 500: Prediction failed

### PDF Generation

#### `POST /generate-pdf`

Generate a professional PDF diagnostic report based on prediction results.

**Request:**
- **Method**: POST
- **Content-Type**: application/x-www-form-urlencoded
- **Parameters**:
  - `patient_id` (string): Patient identification number
  - `patient_name` (string): Patient name
  - `scan_type` (string): Type of scan (MRI/CT)
  - `hospital` (string): Hospital name
  - `prediction_result` (string): Predicted stroke type
  - `confidence_hemorrhagic` (float): Confidence score for hemorrhagic
  - `confidence_ischemic` (float): Confidence score for ischemic
  - `confidence_normal` (float): Confidence score for normal

**Response:**
- **Content-Type**: application/pdf
- **Headers**: 
  - Content-Disposition: attachment; filename="NeuroXVision_Report_{id}_{timestamp}.pdf"
- **Body**: Binary PDF content

**Error Responses:**
- 500: PDF generation failed

## Data Models

### Prediction Result

```json
{
  "predicted_class": "string",           // "Normal", "Ischemic", or "Haemorrhagic"
  "confidence": "number",                // Float between 0 and 1
  "class_probabilities": {
    "Haemorrhagic": "number",            // Float between 0 and 1
    "Ischemic": "number",                // Float between 0 and 1
    "Normal": "number"                   // Float between 0 and 1
  }
}
```

### Patient Data

```json
{
  "id": "string",                        // Patient identification number
  "name": "string",                      // Patient name
  "scan_type": "string",                 // "MRI" or "CT"
  "scan_date": "string",                 // ISO date format (YYYY-MM-DD)
  "hospital": "string"                   // Hospital name
}
```

## Error Handling

All error responses follow this format:

```json
{
  "detail": "Error message describing what went wrong"
}
```

Common HTTP status codes:
- 200: Success
- 400: Bad Request (invalid input)
- 404: Not Found
- 500: Internal Server Error

## Rate Limiting

The API does not implement rate limiting by default. For production deployments, consider adding rate limiting middleware.

## Example Usage

### Python Client Example

```python
import requests

# Upload and analyze a scan
with open('brain_scan.jpg', 'rb') as f:
    response = requests.post(
        'http://localhost:8001/predict',
        files={'file': f}
    )
    
if response.status_code == 200:
    result = response.json()
    print(f"Prediction: {result['predicted_class']}")
    print(f"Confidence: {result['confidence']:.2%}")
```

### JavaScript Client Example

```javascript
// Upload and analyze a scan
const formData = new FormData();
formData.append('file', fileInput.files[0]);

fetch('http://localhost:8001/predict', {
    method: 'POST',
    body: formData
})
.then(response => response.json())
.then(data => {
    console.log('Prediction:', data.predicted_class);
    console.log('Confidence:', (data.confidence * 100).toFixed(2) + '%');
})
.catch(error => {
    console.error('Error:', error);
});
```

### PDF Generation Example

```python
import requests

# Generate PDF report
data = {
    'patient_id': 'PX123456',
    'patient_name': 'John Doe',
    'scan_type': 'MRI',
    'hospital': 'General Hospital',
    'prediction_result': 'Ischemic',
    'confidence_hemorrhagic': '5.0',
    'confidence_ischemic': '92.0',
    'confidence_normal': '3.0'
}

response = requests.post(
    'http://localhost:8001/generate-pdf',
    data=data
)

if response.status_code == 200:
    with open('report.pdf', 'wb') as f:
        f.write(response.content)
    print("PDF report saved as report.pdf")
```

## Security Considerations

### Data Privacy

- All processing happens locally on the server
- No patient data is transmitted to external services
- Images are processed in memory and not stored permanently

### Input Validation

- File type validation for uploaded images
- Size limits to prevent abuse
- Sanitization of form data

### CORS Policy

The API allows all origins by default:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

For production, restrict origins to known domains.

## Performance

### Response Times

- Health check: < 10ms
- Prediction: 1-2 seconds (depending on hardware)
- PDF generation: 2-3 seconds

### Resource Usage

- Memory: 2-4GB during prediction
- CPU: Single core utilization during inference
- Storage: Temporary files cleaned up after use

## Versioning

The API version is included in:
1. The root endpoint response
2. The OpenAPI specification title

Current version: 2.0.0

## Changelog

### v2.0.0
- Updated PDF generation with improved formatting
- Enhanced error handling
- Added detailed API documentation

### v1.0.0
- Initial release
- Basic prediction and PDF generation endpoints

---

*NeuroXVision - Advancing stroke diagnosis through artificial intelligence*
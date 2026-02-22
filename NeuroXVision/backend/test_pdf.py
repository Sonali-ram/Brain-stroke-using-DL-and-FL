import os
import sys

# Add the project root to the Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Import the PDF generator
from pdf_generator import generate_neuroxvision_pdf

def test_pdf_generation():
    """Test the PDF generation functionality"""
    
    # Sample patient data
    patient_data = {
        "id": "TEST001",
        "name": "John Doe",
        "scan_type": "MRI",
        "scan_date": "2025-12-07",
        "hospital": "Test Hospital"
    }
    
    # Sample prediction results
    prediction_result = "Ischemic"
    confidence_scores = {
        "Haemorrhagic": 15.2,
        "Ischemic": 78.5,
        "Normal": 6.3
    }
    
    # Create reports directory if it doesn't exist
    os.makedirs("reports", exist_ok=True)
    
    # Generate the PDF
    try:
        pdf_path = generate_neuroxvision_pdf(
            patient_data=patient_data,
            prediction_result=prediction_result,
            confidence_scores=confidence_scores,
            save_path="reports/test_report.pdf"
        )
        
        print(f"PDF generated successfully at: {pdf_path}")
        print(f"File exists: {os.path.exists(pdf_path)}")
        print(f"File size: {os.path.getsize(pdf_path) if os.path.exists(pdf_path) else 'N/A'} bytes")
        
        return pdf_path
    except Exception as e:
        print(f"Error generating PDF: {e}")
        import traceback
        traceback.print_exc()
        return None

if __name__ == "__main__":
    test_pdf_generation()
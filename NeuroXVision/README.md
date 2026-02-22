# NeuroXVision - Federated Stroke Detection System

![NeuroXVision Banner](docs/banner.png)

NeuroXVision is an advanced AI-powered stroke detection platform that utilizes Convolutional Neural Networks (CNN) and Federated Learning to provide accurate, privacy-preserving stroke diagnosis from MRI/CT scans.

## 🚀 Features

- **AI-Powered Detection**: 93.18% accuracy in detecting ischemic, hemorrhagic, and normal scans
- **Federated Learning**: Privacy-preserving model training across multiple hospitals
- **Modern UI/UX**: Glassmorphism + cyberpunk neon aesthetic with smooth animations
- **Professional Reporting**: Generate HIPAA-compliant PDF diagnostic reports
- **Real-time Visualization**: Heatmap overlays and confidence visualizations
- **Secure by Design**: Zero patient data leaves the facility

## 📁 Project Structure

```
NeuroXVision/
├── backend/
│   ├── main.py              # FastAPI server
│   ├── model_handler.py      # ML model interface
│   ├── pdf_generator.py      # PDF report generation
│   ├── assets/              # Images for PDF reports
│   └── models/              # Trained models
├── frontend/
│   ├── src/
│   │   ├── pages/           # React pages
│   │   ├── components/      # React components
│   │   └── assets/          # Frontend assets
│   └── public/
│       └── assets/          # Public assets
└── docs/                    # Documentation
```

## 🛠️ Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js 14+
- pip (Python package manager)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd NeuroXVision/backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the backend server:
   ```bash
   python main.py
   ```
   
   The backend will be available at `http://localhost:8001`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd NeuroXVision/frontend
   ```

2. Install Node dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   
   The frontend will be available at `http://localhost:3000`

## 🔧 Usage

1. **Upload a Scan**: Navigate to the Upload page and drag/drop an MRI/CT scan
2. **View Results**: See AI prediction results with confidence scores and visualizations
3. **Generate Report**: Download a professional PDF diagnostic report
4. **Check Performance**: View model performance metrics and analytics

## 📄 PDF Report Generation

The system generates comprehensive diagnostic reports with:

- Patient information and scan details
- AI prediction results with confidence scores
- Visual heatmap analysis
- Model performance metrics
- Compliance and security information

To generate a report:
1. Complete a scan analysis
2. Click "Download Report" or "View Report" on the results page
3. The PDF will be generated and downloaded automatically

## 🔒 Security & Privacy

- **Federated Learning**: Model training occurs without sharing raw patient data
- **Local Processing**: All inference happens on-premise
- **HIPAA Compliant**: Designed to meet healthcare data protection standards
- **Zero Data Transfer**: Patient scans never leave the facility

## 🤖 Model Information

- **Architecture**: Convolutional Neural Network (CNN)
- **Accuracy**: 93.18% overall accuracy
- **Classes**: Ischemic, Hemorrhagic, Normal
- **Training**: Federated learning across 3 hospital nodes
- **Inference Time**: < 2 seconds per scan

## 📞 Support

For issues, questions, or contributions, please contact the development team.

---

*NeuroXVision - Advancing stroke diagnosis through artificial intelligence*
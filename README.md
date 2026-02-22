Stroke Detection Project
=======================

This repository contains a complete stroke detection system with machine learning models, visualizations, and UI concepts.

## Project Overview

This project implements a stroke detection system using Convolutional Neural Networks (CNN) with both centralized and federated learning approaches. The system can classify brain scans into three categories:
- Haemorrhagic Stroke
- Ischemic Stroke
- Normal (No Stroke)

## Key Components

### 1. Machine Learning Models
- **Centralized CNN Model**: Traditional training approach with 89.06% test accuracy
- **Federated Learning Model**: Distributed training approach with 93.18% test accuracy

### 2. Generated Visualizations
All visualizations are located in the `Results` directory:

1. `accuracy_vs_epoch.png` - Model accuracy progression during training
2. `loss_vs_epoch.png` - Model loss progression during training
3. `confusion_matrix.png` - Classification performance matrix
4. `roc_curve.png` - Receiver Operating Characteristic curves for each class
5. `federated_vs_centralized.png` - Performance comparison between models
6. `workflow_diagram.png` - Overall system workflow
7. `federated_architecture.png` - Federated learning system architecture
8. `cnn_architecture.png` - Detailed CNN model architecture
9. `ui_deployment_flow.png` - UI deployment architecture

### 3. Documentation
- `index.html` - Interactive presentation of all visualizations
- `neuroxvision_ui_concept.txt` - Detailed UI design specification
- `final_report.txt` - Comprehensive project report

## Technology Stack

### Machine Learning
- Python 3.x
- TensorFlow/Keras
- Scikit-learn
- OpenCV
- NumPy
- Pandas

### Visualization
- Matplotlib
- Seaborn

### UI Concept
- React.js
- TailwindCSS
- Three.js
- TensorFlow.js (optional)

### Backend
- Flask/FastAPI

## How to View Results

1. Open `Results/index.html` in a web browser to view all visualizations in an interactive presentation
2. Review `Results/neuroxvision_ui_concept.txt` for detailed UI specifications
3. Read `Results/final_report.txt` for comprehensive project documentation

## Model Performance

| Model Type | Test Accuracy |
|------------|---------------|
| Centralized | 89.06% |
| Federated | 93.18% |

The federated learning approach shows a 4.12 percentage point improvement over centralized training while preserving data privacy.

## UI Concept: NeuroXVision

NeuroXVision is a cutting-edge interface designed for medical professionals featuring:
- Animated brain visualization
- Drag-and-drop image upload
- Real-time processing with federated inference
- Comprehensive results dashboard
- Scan history management
- Secure mode toggle

### Color Theme
- Background: #111111 (Deep Black)
- Primary Buttons: #9D00FF (Purple)
- Highlights: Mint Neon
- Critical Alerts: Red

## Future Enhancements

1. Integration with hospital PACS systems
2. Mobile application development
3. Multi-language support
4. Advanced analytics and reporting
5. Electronic health record integration

## License

This project is for educational and research purposes.
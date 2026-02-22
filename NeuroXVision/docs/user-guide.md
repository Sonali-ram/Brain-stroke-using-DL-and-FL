# NeuroXVision User Guide

Welcome to NeuroXVision, the advanced AI-powered stroke detection system. This guide will help you navigate and use all features of the platform effectively.

## Getting Started

### Accessing the Platform

1. Open your web browser and navigate to your NeuroXVision instance URL
2. You'll be greeted by the dashboard with an overview of the system

### Navigation

The main navigation bar at the top provides access to all major sections:
- **Dashboard**: System overview and quick access
- **Upload**: Upload MRI/CT scans for analysis
- **Performance**: View model performance metrics
- **Reports**: Generate and manage diagnostic reports

## Uploading Scans

### Supported Formats

NeuroXVision accepts the following image formats:
- JPEG (.jpg, .jpeg)
- PNG (.png)
- BMP (.bmp)
- TIFF (.tif, .tiff)

Scans should be at least 224x224 pixels for optimal analysis.

### Upload Process

1. Click on "Upload" in the navigation bar
2. Either:
   - Drag and drop your scan file into the upload area
   - Click "Browse Files" to select a file from your computer
3. Click "Detect Stroke" to begin analysis

**Note**: Your scan is processed locally and never leaves your facility.

## Viewing Results

After uploading and analyzing a scan, you'll be taken to the results page which displays:

### Prediction Results

- **Predicted Class**: Normal, Ischemic, or Haemorrhagic
- **Confidence Score**: Percentage confidence in the prediction
- **Severity Level**: Low, Medium, or High

### Visualizations

- **Confidence Distribution**: Bar chart showing confidence across all classes
- **Heatmap Overlay**: AI-generated heatmap highlighting areas of interest
- **Model Performance**: Confusion matrix showing model accuracy

### Important Notice

All results are AI-assisted diagnoses. Always consult with qualified medical professionals for final diagnosis and treatment decisions.

## Generating Reports

### Creating a PDF Report

1. On the results page, click "Download Report"
2. The system will generate a professional PDF diagnostic report
3. The report will automatically download to your computer

### Report Contents

Each PDF report includes:
- Patient information and scan details
- AI prediction results with confidence scores
- Visual heatmap analysis
- Model performance metrics
- Compliance and security information

### Viewing Reports Online

Click "View Report" to preview the PDF in your browser before downloading.

## Performance Metrics

The "Performance" page displays detailed information about the AI model:

### Overall Metrics

- **Accuracy**: 93.18%
- **Precision**: 92.5%
- **Recall**: 91.8%
- **F1-Score**: 92.1%

### Class-wise Performance

Detailed breakdown of model performance for each stroke type:
- **Haemorrhagic**: 94.2%
- **Ischemic**: 91.5%
- **Normal**: 93.8%

### Training Insights

Information about model training:
- Converged in 15 epochs with 100% accuracy
- Federated learning improved accuracy by 4.12%
- Average inference time: 1.8 seconds

## Security Features

### Secure Mode

The "Secure Mode" button in the navigation bar indicates that:
- All processing happens locally
- No patient data is transmitted
- Federated learning preserves privacy

### Data Privacy

- **Zero Data Transfer**: Patient scans never leave your facility
- **Federated Learning**: Model improvements happen without sharing data
- **HIPAA Compliant**: Designed to meet healthcare data protection standards

## Troubleshooting

### Common Issues

1. **Upload fails**:
   - Ensure file is in a supported format
   - Check file size (should be under 10MB)
   - Verify file is not corrupted

2. **Analysis takes too long**:
   - Check system resources
   - Ensure adequate RAM is available
   - Close other applications to free resources

3. **PDF generation fails**:
   - Check browser popup blocker settings
   - Ensure sufficient disk space for download
   - Try using a different browser

### Browser Compatibility

NeuroXVision works best with:
- Google Chrome (latest version)
- Mozilla Firefox (latest version)
- Microsoft Edge (latest version)
- Safari (latest version)

Mobile browsers are supported but desktop is recommended for best experience.

## Best Practices

### For Optimal Results

1. **Image Quality**:
   - Use high-resolution scans when possible
   - Ensure scans are properly oriented
   - Avoid scans with artifacts or noise

2. **Workflow**:
   - Upload one scan at a time for best performance
   - Review results before generating reports
   - Keep a record of scan IDs for reference

3. **Security**:
   - Regularly update your browser
   - Use strong passwords for system access
   - Log out when finished using shared computers

## Support and Resources

### Documentation

- Setup Guide: Installation and configuration instructions
- Deployment Guide: Production deployment information
- API Documentation: Technical details for developers

### Getting Help

For issues, questions, or contributions:
1. Check the documentation in the `docs/` folder
2. Contact your system administrator
3. Submit issues through the official support channel

## Glossary

### Terms Used in NeuroXVision

- **Ischemic Stroke**: Caused by a blood clot blocking blood flow to the brain
- **Haemorrhagic Stroke**: Caused by bleeding in or around the brain
- **Normal**: No signs of stroke detected
- **Confidence Score**: AI's certainty in its prediction (higher is better)
- **Federated Learning**: AI training method that preserves data privacy
- **Heatmap**: Visual representation of AI's focus areas in the scan

---

*NeuroXVision - Advancing stroke diagnosis through artificial intelligence*
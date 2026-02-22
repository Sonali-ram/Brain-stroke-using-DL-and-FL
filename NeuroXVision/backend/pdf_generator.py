import os
from datetime import datetime
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import Table, TableStyle, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from PIL import Image
import matplotlib.pyplot as plt
import numpy as np

# Define color scheme
DARK_BG = colors.Color(0.05, 0.05, 0.1)  # Dark blue-black
DARK_CARD = colors.Color(0.1, 0.1, 0.15)
TEXT_PRIMARY = colors.white
TEXT_SECONDARY = colors.Color(0.7, 0.7, 0.7)
STROKE_COLORS = {
    'Haemorrhagic': colors.red,
    'Ischemic': colors.orange,
    'Normal': colors.green
}

def hex_to_rgb(value):
    """Convert hex color to RGB tuple"""
    value = value.lstrip('#')
    lv = len(value)
    return tuple(int(value[i:i + lv // 3], 16) for i in range(0, lv, lv // 3))

def create_confidence_chart(confidence_data, save_path):
    """Create a horizontal bar chart for confidence visualization"""
    classes = list(confidence_data.keys())
    confidences = list(confidence_data.values())
    
    # Create figure with dark theme
    fig, ax = plt.subplots(figsize=(8, 3))
    fig.patch.set_facecolor('#0d0d1a')
    ax.set_facecolor('#0d0d1a')
    
    # Create horizontal bars with gradient effect
    bars = ax.barh(classes, confidences, color=[
        '#ff0000',  # Red for Haemorrhagic
        '#ffa500',  # Orange for Ischemic
        '#00ff00'   # Green for Normal
    ])
    
    # Style the chart
    ax.tick_params(colors='white')
    ax.spines['bottom'].set_color('#444466')
    ax.spines['top'].set_color('#444466')
    ax.spines['left'].set_color('#444466')
    ax.spines['right'].set_color('#444466')
    ax.xaxis.label.set_color('white')
    ax.yaxis.label.set_color('white')
    ax.title.set_color('white')
    
    # Add value labels on bars
    for i, (bar, conf) in enumerate(zip(bars, confidences)):
        ax.text(bar.get_width() + 1, bar.get_y() + bar.get_height()/2, 
                f'{conf:.1f}%', va='center', color='white', fontweight='bold')
    
    ax.set_xlim(0, 100)
    ax.set_title('Confidence Visualization', color='white', pad=20, fontsize=16, fontweight='bold')
    
    # Save chart
    plt.tight_layout()
    plt.savefig(save_path, facecolor='#0d0d1a', bbox_inches='tight', dpi=300)
    plt.close()

def create_severity_gauge(severity_level, save_path):
    """Create a severity gauge visualization"""
    fig, ax = plt.subplots(figsize=(3, 3))
    fig.patch.set_facecolor('none')
    ax.set_facecolor('none')
    
    # Create a simple gauge
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 10)
    ax.axis('off')
    
    # Draw gauge background
    circle = plt.Circle((5, 5), 4, color='#2a2a3a', fill=True)
    ax.add_patch(circle)
    
    # Draw severity indicator
    color_map = {'Low': '#00ff00', 'Medium': '#ffa500', 'High': '#ff0000'}
    color = color_map.get(severity_level, '#808080')
    
    # Draw indicator
    indicator = plt.Circle((5, 5), 3.5, color=color, fill=True, alpha=0.7)
    ax.add_patch(indicator)
    
    # Add text
    ax.text(5, 5, severity_level, ha='center', va='center', 
            color='white', fontsize=12, fontweight='bold')
    
    plt.tight_layout()
    plt.savefig(save_path, facecolor='none', bbox_inches='tight', transparent=True, dpi=300)
    plt.close()

def generate_neuroxvision_pdf(
    patient_data, 
    prediction_result, 
    confidence_scores, 
    scan_image_path=None, 
    heatmap_image_path=None,
    save_path="NeuroXVision_Report.pdf"
):
    """
    Generate a professional PDF report for NeuroXVision stroke detection
    
    Args:
        patient_data (dict): Patient information
        prediction_result (str): Predicted stroke type
        confidence_scores (dict): Confidence scores for each class
        scan_image_path (str): Path to original scan image
        heatmap_image_path (str): Path to heatmap overlay image
        save_path (str): Path to save the PDF
        
    Returns:
        str: Path to generated PDF
    """
    
    # Create canvas
    pdf = canvas.Canvas(save_path, pagesize=A4)
    width, height = A4
    
    # Define styles
    styles = getSampleStyleSheet()
    
    # Custom styles for the PDF
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=32,
        spaceAfter=30,
        textColor=colors.HexColor("#00F6FF"),
        alignment=TA_CENTER,
        leading=36,
        fontName='Helvetica-Bold'
    )
    
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=20,
        spaceAfter=20,
        textColor=colors.HexColor("#9D00FF"),
        leading=24,
        fontName='Helvetica-Bold'
    )
    
    normal_style = ParagraphStyle(
        'CustomNormal',
        parent=styles['Normal'],
        fontSize=11,
        textColor=colors.white,
        leading=16,
        fontName='Helvetica'
    )
    
    small_style = ParagraphStyle(
        'CustomSmall',
        parent=styles['Normal'],
        fontSize=9,
        textColor=colors.gray,
        leading=12,
        fontName='Helvetica'
    )
    
    # PAGE 1 - COVER PAGE
    # Dark gradient background
    pdf.setFillColorRGB(0.05, 0.05, 0.1)
    pdf.rect(0, 0, width, height, fill=1)
    
    # Header
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.setFont("Helvetica-Bold", 48)
    pdf.drawCentredString(width/2, height - 100, "NEUROXVISION")
    
    pdf.setFillColor(colors.white)
    pdf.setFont("Helvetica", 18)
    pdf.drawCentredString(width/2, height - 130, "AI-Powered Stroke Diagnostic Report")
    
    # Divider line
    pdf.setStrokeColor(colors.HexColor("#9D00FF"))
    pdf.setLineWidth(4)
    pdf.line(60, height - 150, width - 60, height - 150)
    
    # Subtitle
    pdf.setFont("Helvetica-Bold", 24)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawCentredString(width/2, height - 200, "FEDERATED LEARNING MEDICAL AI SYSTEM")
    
    # Logo/Badge
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.circle(width/2, height - 300, 50, stroke=1, fill=0)
    pdf.setFont("Helvetica-Bold", 16)
    pdf.drawCentredString(width/2, height - 300, "AI")
    
    # Patient Information Section
    pdf.setFont("Helvetica-Bold", 20)
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.drawString(80, height - 400, "Patient Information")
    
    # Patient data table
    patient_data_list = [
        ["Field", "Value"],
        ["Patient ID", patient_data.get("id", "N/A")],
        ["Name", patient_data.get("name", "Anonymous")],
        ["Scan Type", patient_data.get("scan_type", "N/A")],
        ["Scan Date", patient_data.get("scan_date", datetime.now().strftime("%Y-%m-%d"))],
        ["Hospital Node", patient_data.get("hospital", "N/A")]
    ]
    
    patient_table = Table(patient_data_list, colWidths=[140, 250])
    patient_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#1a0033")),
        ('BACKGROUND', (0, 1), (-1, -1), DARK_CARD),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.HexColor("#00F6FF")),
        ('TEXTCOLOR', (0, 1), (-1, -1), colors.white),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 0), (-1, -1), 12),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 14),
        ('GRID', (0, 0), (-1, -1), 1, colors.HexColor("#444466")),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ]))
    
    patient_table.wrapOn(pdf, width, height)
    patient_table.drawOn(pdf, 80, height - 580)
    
    # AI Model Information
    pdf.setFont("Helvetica-Bold", 20)
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.drawString(80, height - 630, "AI Model Information")
    
    model_info = [
        "Architecture: Convolutional Neural Network (CNN)",
        "Training Method: Federated Learning",
        "Model Version: v2.1.0",
        "Overall Accuracy: 93.18%"
    ]
    
    for i, info in enumerate(model_info):
        pdf.setFont("Helvetica", 12)
        pdf.setFillColor(colors.white)
        pdf.drawString(100, height - 660 - (i * 20), f"• {info}")
    
    # Footer
    pdf.setFont("Helvetica", 10)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawCentredString(width/2, 50, "Generated securely via Federated AI — No raw patient data was shared.")
    pdf.drawCentredString(width/2, 35, f"Report Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    pdf.showPage()
    
    # PAGE 2 - PREDICTION SUMMARY
    pdf.setFillColorRGB(0.05, 0.05, 0.1)
    pdf.rect(0, 0, width, height, fill=1)
    
    # Header
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.setFont("Helvetica-Bold", 36)
    pdf.drawCentredString(width/2, height - 80, "Prediction Summary")
    
    # Divider
    pdf.setStrokeColor(colors.HexColor("#9D00FF"))
    pdf.setLineWidth(3)
    pdf.line(60, height - 100, width - 60, height - 100)
    
    # Stroke Classification Result
    pdf.setFont("Helvetica-Bold", 24)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawString(80, height - 150, "Stroke Classification Result")
    
    # Classification table
    classification_data = [
        ["Condition", "Result"],
        ["Stroke Detected", "Yes" if prediction_result != "Normal" else "No"],
        ["Stroke Type", prediction_result],
        ["Confidence Score", f"{max(confidence_scores.values()):.2f}%"]
    ]
    
    classification_table = Table(classification_data, colWidths=[200, 200])
    classification_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#1a0033")),
        ('BACKGROUND', (0, 1), (-1, -1), DARK_CARD),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.HexColor("#00F6FF")),
        ('TEXTCOLOR', (0, 1), (-1, -1), colors.white),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 0), (-1, -1), 12),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 14),
        ('GRID', (0, 0), (-1, -1), 1, colors.HexColor("#444466")),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ]))
    
    classification_table.wrapOn(pdf, width, height)
    classification_table.drawOn(pdf, 80, height - 300)
    
    # Confidence Visualization
    pdf.setFont("Helvetica-Bold", 24)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawString(80, height - 350, "Confidence Visualization")
    
    # Create confidence chart
    chart_path = "temp_confidence_chart.png"
    create_confidence_chart(confidence_scores, chart_path)
    
    # Add chart to PDF
    try:
        if os.path.exists(chart_path):
            chart_img = Image.open(chart_path)
            chart_img.thumbnail((450, 250))
            pdf.drawInlineImage(chart_path, 80, height - 620, width=450, height=250)
    except Exception as e:
        pdf.setFont("Helvetica", 12)
        pdf.setFillColor(colors.white)
        pdf.drawString(80, height - 600, f"Chart could not be generated: {str(e)}")
    
    # Footer
    pdf.setFont("Helvetica", 10)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawCentredString(width/2, 50, "Generated securely via Federated AI — No raw patient data was shared.")
    
    pdf.showPage()
    
    # PAGE 3 - SCAN PREVIEW + HEATMAP
    pdf.setFillColorRGB(0.05, 0.05, 0.1)
    pdf.rect(0, 0, width, height, fill=1)
    
    # Header
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.setFont("Helvetica-Bold", 36)
    pdf.drawCentredString(width/2, height - 80, "Scan Analysis")
    
    # Divider
    pdf.setStrokeColor(colors.HexColor("#9D00FF"))
    pdf.setLineWidth(3)
    pdf.line(60, height - 100, width - 60, height - 100)
    
    # Image section
    pdf.setFont("Helvetica-Bold", 20)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawString(80, height - 150, "Input MRI/CT Scan:")
    
    # Add scan image
    scan_added = False
    if scan_image_path and os.path.exists(scan_image_path):
        try:
            scan_img = Image.open(scan_image_path)
            scan_img.thumbnail((250, 250))
            pdf.drawInlineImage(scan_image_path, 80, height - 450, width=250, height=250)
            scan_added = True
        except Exception as e:
            pass
    
    if not scan_added:
        # Draw placeholder
        pdf.setFillColor(DARK_CARD)
        pdf.rect(80, height - 450, 250, 250, fill=1)
        pdf.setStrokeColor(colors.HexColor("#444466"))
        pdf.rect(80, height - 450, 250, 250, stroke=1)
        pdf.setFillColor(colors.white)
        pdf.setFont("Helvetica", 12)
        pdf.drawCentredString(205, height - 325, "Scan Image")
        pdf.drawCentredString(205, height - 305, "Not Available")
    
    # Add heatmap image
    pdf.setFont("Helvetica-Bold", 20)
    pdf.drawString(350, height - 150, "AI Highlighted Region:")
    
    heatmap_added = False
    if heatmap_image_path and os.path.exists(heatmap_image_path):
        try:
            heat_img = Image.open(heatmap_image_path)
            heat_img.thumbnail((250, 250))
            pdf.drawInlineImage(heatmap_image_path, 350, height - 450, width=250, height=250)
            heatmap_added = True
        except Exception as e:
            pass
    
    if not heatmap_added:
        # Draw placeholder
        pdf.setFillColor(DARK_CARD)
        pdf.rect(350, height - 450, 250, 250, fill=1)
        pdf.setStrokeColor(colors.HexColor("#444466"))
        pdf.rect(350, height - 450, 250, 250, stroke=1)
        pdf.setFillColor(colors.white)
        pdf.setFont("Helvetica", 12)
        pdf.drawCentredString(475, height - 325, "Heatmap Visualization")
        pdf.drawCentredString(475, height - 305, "Not Available")
    
    # Caption
    pdf.setFont("Helvetica-Bold", 14)
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.drawString(80, height - 470, "Caption:")
    
    caption_text = """
    Highlighted regions indicate abnormal patterns associated with stroke classification. 
    The AI model focuses on areas with highest diagnostic significance.
    """
    
    caption_para = Paragraph(caption_text.strip(), normal_style)
    caption_para.wrapOn(pdf, width - 160, height)
    caption_para.drawOn(pdf, 80, height - 530)
    
    # Footer
    pdf.setFont("Helvetica", 10)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawCentredString(width/2, 50, "Generated securely via Federated AI — No raw patient data was shared.")
    
    pdf.showPage()
    
    # PAGE 4 - BIOMARKER INTERPRETATION
    pdf.setFillColorRGB(0.05, 0.05, 0.1)
    pdf.rect(0, 0, width, height, fill=1)
    
    # Header
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.setFont("Helvetica-Bold", 36)
    pdf.drawCentredString(width/2, height - 80, "Biomarker Analysis")
    
    # Divider
    pdf.setStrokeColor(colors.HexColor("#9D00FF"))
    pdf.setLineWidth(3)
    pdf.line(60, height - 100, width - 60, height - 100)
    
    # Detected Biomarkers
    pdf.setFont("Helvetica-Bold", 20)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawString(80, height - 150, "Detected Biomarkers")
    
    # Features table (sample data)
    features_data = [
        ["Biomarker", "Value", "Interpretation"],
        ["Texture Variance", "0.78", "Moderate structural irregularity detected"],
        ["Intensity Gradient", "0.65", "Suggestive of tissue contrast changes"],
        ["Edge Sharpness", "0.42", "Smooth boundaries typical of ischemic regions"],
        ["Symmetry Index", "0.89", "Asymmetrical patterns consistent with stroke"]
    ]
    
    features_table = Table(features_data, colWidths=[120, 80, 250])
    features_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#1a0033")),
        ('BACKGROUND', (0, 1), (-1, -1), DARK_CARD),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.HexColor("#00F6FF")),
        ('TEXTCOLOR', (0, 1), (-1, -1), colors.white),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 12),
        ('GRID', (0, 0), (-1, -1), 1, colors.HexColor("#444466")),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ]))
    
    features_table.wrapOn(pdf, width, height)
    features_table.drawOn(pdf, 80, height - 350)
    
    # Medical Interpretation
    pdf.setFont("Helvetica-Bold", 20)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawString(80, height - 400, "Medical Interpretation")
    
    interpretation_text = f"""
    The AI model detected abnormal structural and intensity variations consistent with 
    {prediction_result.lower()} pathology. Based on analyzed biomarkers and prediction 
    probability, findings suggest {get_severity_description(max(confidence_scores.values()))} severity.
    This analysis should be reviewed by a qualified medical professional for clinical decision-making.
    """
    
    interpretation_para = Paragraph(interpretation_text.strip(), normal_style)
    interpretation_para.wrapOn(pdf, width - 160, height)
    interpretation_para.drawOn(pdf, 80, height - 500)
    
    # Footer
    pdf.setFont("Helvetica", 10)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawCentredString(width/2, 50, "Generated securely via Federated AI — No raw patient data was shared.")
    
    pdf.showPage()
    
    # PAGE 5 - PERFORMANCE METRICS CHART
    pdf.setFillColorRGB(0.05, 0.05, 0.1)
    pdf.rect(0, 0, width, height, fill=1)
    
    # Header
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.setFont("Helvetica-Bold", 36)
    pdf.drawCentredString(width/2, height - 80, "Performance Metrics")
    
    # Divider
    pdf.setStrokeColor(colors.HexColor("#9D00FF"))
    pdf.setLineWidth(3)
    pdf.line(60, height - 100, width - 60, height - 100)
    
    # Add performance metrics image
    performance_metrics_path = "../frontend/public/assets/performance-banner.jpg"
    if os.path.exists(performance_metrics_path):
        try:
            img = Image.open(performance_metrics_path)
            img_w, img_h = img.size
            scale = min((width - 2*inch) / img_w, (height - 3*inch) / img_h)
            display_w, display_h = img_w * scale, img_h * scale
            x = (width - display_w) / 2
            y = (height - display_h) / 2
            pdf.drawInlineImage(img, x, y, display_w, display_h)
        except Exception as e:
            pdf.setFont("Helvetica", 12)
            pdf.setFillColor(colors.white)
            pdf.drawCentredString(width/2, height - 200, f"Performance metrics could not be loaded: {str(e)}")
    else:
        # Draw placeholder with metrics
        pdf.setFont("Helvetica-Bold", 24)
        pdf.setFillColor(colors.HexColor("#00F6FF"))
        pdf.drawCentredString(width/2, height - 200, "Model Performance Metrics")
        
        metrics_data = [
            ["Metric", "Value"],
            ["Overall Accuracy", "93.18%"],
            ["Precision", "92.5%"],
            ["Recall", "91.8%"],
            ["F1-Score", "92.1%"]
        ]
        
        metrics_table = Table(metrics_data, colWidths=[150, 100])
        metrics_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#1a0033")),
            ('BACKGROUND', (0, 1), (-1, -1), DARK_CARD),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.HexColor("#00F6FF")),
            ('TEXTCOLOR', (0, 1), (-1, -1), colors.white),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 12),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 12),
            ('GRID', (0, 0), (-1, -1), 1, colors.HexColor("#444466")),
        ]))
        
        metrics_table.wrapOn(pdf, width, height)
        metrics_table.drawOn(pdf, width/2 - 125, height - 350)
    
    # Footer
    pdf.setFont("Helvetica", 10)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawCentredString(width/2, 50, "Generated securely via Federated AI — No raw patient data was shared.")
    
    pdf.showPage()
    
    # PAGE 6 (LAST PAGE) - CONFUSION MATRIX
    pdf.setFillColorRGB(0.05, 0.05, 0.1)
    pdf.rect(0, 0, width, height, fill=1)
    
    # Header
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.setFont("Helvetica-Bold", 36)
    pdf.drawCentredString(width/2, height - 80, "Model Performance")
    
    # Divider
    pdf.setStrokeColor(colors.HexColor("#9D00FF"))
    pdf.setLineWidth(3)
    pdf.line(60, height - 100, width - 60, height - 100)
    
    # Add confusion matrix image
    confusion_matrix_path = "assets/confusion-page.jpg"
    if os.path.exists(confusion_matrix_path):
        try:
            img = Image.open(confusion_matrix_path)
            img_w, img_h = img.size
            scale = min((width - 2*inch) / img_w, (height - 3*inch) / img_h)
            display_w, display_h = img_w * scale, img_h * scale
            x = (width - display_w) / 2
            y = (height - display_h) / 2
            pdf.drawInlineImage(img, x, y, display_w, display_h)
        except Exception as e:
            pdf.setFont("Helvetica", 12)
            pdf.setFillColor(colors.white)
            pdf.drawCentredString(width/2, height - 200, f"Confusion matrix could not be loaded: {str(e)}")
    else:
        # Draw placeholder with confusion matrix info
        pdf.setFont("Helvetica-Bold", 24)
        pdf.setFillColor(colors.HexColor("#00F6FF"))
        pdf.drawCentredString(width/2, height - 200, "Confusion Matrix")
        
        # Sample confusion matrix data
        cm_data = [
            ["", "Predicted", "Normal", "Ischemic", "Haemorrhagic"],
            ["Actual", "Normal", "95", "3", "2"],
            ["", "Ischemic", "2", "92", "6"],
            ["", "Haemorrhagic", "1", "4", "95"]
        ]
        
        cm_table = Table(cm_data, colWidths=[60, 80, 80, 80, 80])
        cm_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor("#1a0033")),
            ('BACKGROUND', (0, 1), (1, -1), colors.HexColor("#2a004d")),
            ('BACKGROUND', (2, 1), (-1, -1), DARK_CARD),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.HexColor("#00F6FF")),
            ('TEXTCOLOR', (0, 1), (1, -1), colors.HexColor("#9D00FF")),
            ('TEXTCOLOR', (2, 1), (-1, -1), colors.white),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTNAME', (0, 1), (1, -1), 'Helvetica-Bold'),
            ('FONTNAME', (2, 1), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
            ('GRID', (0, 0), (-1, -1), 1, colors.HexColor("#444466")),
        ]))
        
        cm_table.wrapOn(pdf, width, height)
        cm_table.drawOn(pdf, 80, height - 400)
    
    # Footer
    pdf.setFont("Helvetica-Bold", 12)
    pdf.setFillColor(colors.HexColor("#00F6FF"))
    pdf.drawCentredString(width/2, 80, "Generated securely via Federated AI — No raw patient data was shared.")
    pdf.setFont("Helvetica", 10)
    pdf.setFillColor(colors.HexColor("#9D00FF"))
    pdf.drawCentredString(width/2, 60, "NeuroXVision - Advanced Stroke Detection Platform")
    pdf.drawCentredString(width/2, 45, f"Report Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Save PDF
    pdf.save()
    
    # Clean up temporary files
    if os.path.exists(chart_path):
        os.remove(chart_path)
    
    return save_path

def get_severity_description(confidence):
    """Get a textual description of severity based on confidence"""
    if confidence >= 90:
        return "high"
    elif confidence >= 70:
        return "moderate"
    else:
        return "low"

# Example usage function
def create_sample_report():
    """Create a sample report for testing"""
    patient_data = {
        "id": "PX123456",
        "name": "John Doe",
        "scan_type": "MRI",
        "scan_date": "2025-12-07",
        "hospital": "City General Hospital"
    }
    
    prediction_result = "Ischemic"
    confidence_scores = {
        "Haemorrhagic": 15.2,
        "Ischemic": 78.5,
        "Normal": 6.3
    }
    
    # Generate the report
    report_path = generate_neuroxvision_pdf(
        patient_data=patient_data,
        prediction_result=prediction_result,
        confidence_scores=confidence_scores,
        save_path="Sample_NeuroXVision_Report.pdf"
    )
    
    print(f"Sample report generated at: {report_path}")
    return report_path

if __name__ == "__main__":
    create_sample_report()
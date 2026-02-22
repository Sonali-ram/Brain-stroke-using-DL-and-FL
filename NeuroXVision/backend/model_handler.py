import tensorflow as tf
import numpy as np
import cv2
from PIL import Image
import io
import os
from typing import Dict, Any
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class StrokeModel:
    def __init__(self):
        """Initialize the stroke detection model"""
        self.model = None
        self.class_names = ['Haemorrhagic', 'Ischemic', 'Normal']
        self.img_size = (224, 224)
        self.load_model()
    
    def load_model(self):
        """Load the trained stroke detection model"""
        try:
            # Define model path - check multiple possible locations
            model_paths = [
                os.path.join(os.path.dirname(__file__), "models", "federated_brain_stroke_manual.h5"),
                os.path.join(os.path.dirname(__file__), "models", "stroke_model.h5"),
                os.path.join(os.path.dirname(__file__), "..", "..", "STROKE", "Models", "federated_brain_stroke_manual.h5"),
                os.path.join(os.path.dirname(__file__), "..", "..", "STROKE", "Models", "stroke_model.h5")
            ]
            
            model_loaded = False
            for model_path in model_paths:
                if os.path.exists(model_path):
                    logger.info(f"Loading model from: {model_path}")
                    self.model = tf.keras.models.load_model(model_path)
                    model_loaded = True
                    break
            
            if not model_loaded:
                raise FileNotFoundError("Could not find stroke detection model file")
                
            logger.info("Model loaded successfully")
            
        except Exception as e:
            logger.error(f"Failed to load model: {str(e)}")
            raise
    
    def preprocess_image(self, image_bytes: bytes) -> np.ndarray:
        """
        Preprocess the uploaded image for model inference
        
        Args:
            image_bytes: Raw image bytes from uploaded file
            
        Returns:
            Preprocessed image array ready for model input
        """
        try:
            # Convert bytes to PIL Image
            image = Image.open(io.BytesIO(image_bytes))
            
            # Convert to RGB if necessary
            if image.mode != 'RGB':
                image = image.convert('RGB')
            
            # Resize image to model input size
            image = image.resize(self.img_size)
            
            # Convert to numpy array and normalize
            img_array = np.array(image)
            img_array = img_array.astype(np.float32) / 255.0
            
            # Expand dimensions to match model input (batch_size, height, width, channels)
            img_array = np.expand_dims(img_array, axis=0)
            
            return img_array
            
        except Exception as e:
            logger.error(f"Image preprocessing failed: {str(e)}")
            raise ValueError(f"Failed to preprocess image: {str(e)}")
    
    def predict(self, image_bytes: bytes) -> Dict[str, Any]:
        """
        Run prediction on the preprocessed image
        
        Args:
            image_bytes: Raw image bytes from uploaded file
            
        Returns:
            Dictionary containing prediction results
        """
        try:
            # Preprocess the image
            processed_image = self.preprocess_image(image_bytes)
            
            # Run prediction
            predictions = self.model.predict(processed_image)
            
            # Get the predicted class and confidence
            predicted_class_idx = np.argmax(predictions[0])
            confidence = float(predictions[0][predicted_class_idx])
            predicted_class = self.class_names[predicted_class_idx]
            
            # Get all class probabilities
            class_probabilities = {}
            for i, class_name in enumerate(self.class_names):
                class_probabilities[class_name] = float(predictions[0][i])
            
            # Create result dictionary
            result = {
                "predicted_class": predicted_class,
                "confidence": confidence,
                "class_probabilities": class_probabilities,
                "stroke_type_color": self.get_stroke_color(predicted_class)
            }
            
            logger.info(f"Prediction completed: {predicted_class} ({confidence:.2%})")
            
            return result
            
        except Exception as e:
            logger.error(f"Prediction failed: {str(e)}")
            raise
    
    def get_stroke_color(self, stroke_type: str) -> str:
        """
        Get the color code for a stroke type based on the project specification
        
        Args:
            stroke_type: Type of stroke (Haemorrhagic, Ischemic, Normal)
            
        Returns:
            Hex color code for the stroke type
        """
        color_map = {
            "Normal": "#00FF00",      # Green
            "Ischemic": "#FFA500",    # Orange
            "Haemorrhagic": "#FF0000" # Red
        }
        return color_map.get(stroke_type, "#FFFFFF")  # Default to white if not found

# Example usage (for testing purposes)
if __name__ == "__main__":
    # This section is for testing the model handler independently
    try:
        model_handler = StrokeModel()
        print("Model handler initialized successfully")
    except Exception as e:
        print(f"Failed to initialize model handler: {e}")
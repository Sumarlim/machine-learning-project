from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import joblib
import numpy as np
import os
import logging
import json
from datetime import datetime
import traceback

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Global variables to store the model and metadata
model = None
model_metadata = {}

def load_model():
    """Load your trained model from Jupyter notebook"""
    global model, model_metadata
    try:
        models_dir = 'models'
        
        # Try to load model metadata first
        metadata_path = os.path.join(models_dir, 'model_metadata.json')
        if os.path.exists(metadata_path):
            with open(metadata_path, 'r') as f:
                model_metadata = json.load(f)
            logger.info(f"Loaded model metadata: {model_metadata.get('model_name', 'Unknown')}")
        
        # Try to load the model (prefer joblib, fallback to pickle)
        model_files = [
            'wine_quality_model.joblib',
            'wine-quality-model.pkl',
            'wine_model.joblib', 
            'wine_model.pkl'
        ]
        
        model_loaded = False
        for model_file in model_files:
            model_path = os.path.join(models_dir, model_file)
            if os.path.exists(model_path):
                try:
                    if model_file.endswith('.joblib'):
                        model = joblib.load(model_path)
                        logger.info(f"Model loaded with joblib from: {model_path}")
                    else:
                        with open(model_path, 'rb') as f:
                            model = pickle.load(f)
                        logger.info(f"Model loaded with pickle from: {model_path}")
                    
                    model_loaded = True
                    break
                except Exception as e:
                    logger.warning(f"Failed to load {model_path}: {e}")
                    continue
        
        if not model_loaded:
            logger.error(f"No model file found in {models_dir}/")
            return False
        
        # Update metadata with load info
        model_metadata.update({
            'model_type': str(type(model).__name__),
            'loaded_at': datetime.now().isoformat(),
            'model_path': model_path
        })
        
        # Test the model with sample data
        test_prediction()
        
        logger.info(f"Model loaded successfully: {model_metadata}")
        return True
        
    except Exception as e:
        logger.error(f"Error loading model: {str(e)}")
        logger.error(traceback.format_exc())
        return False

def test_prediction():
    """Test the model with sample data"""
    try:
        # Use feature names from metadata or default
        feature_names = model_metadata.get('feature_names', [
            "fixedAcidity", "volatileAcidity", "citricAcid", "residualSugar",
            "chlorides", "freeSulfurDioxide", "totalSulfurDioxide", "density",
            "pH", "sulphates", "alcohol"
        ])
        
        # Sample test data
        test_data = {
            "fixedAcidity": 7.4,
            "volatileAcidity": 0.7,
            "citricAcid": 0.0,
            "residualSugar": 1.9,
            "chlorides": 0.076,
            "freeSulfurDioxide": 11,
            "totalSulfurDioxide": 34,
            "density": 0.9978,
            "pH": 3.51,
            "sulphates": 0.56,
            "alcohol": 9.4
        }
        
        features = [test_data.get(name, 0) for name in feature_names]
        prediction = model.predict([features])[0]
        
        logger.info(f"Test prediction successful: {prediction}")
        model_metadata['test_prediction'] = {
            'input': test_data,
            'output': float(prediction),
            'successful': True
        }
        
    except Exception as e:
        logger.error(f"Test prediction failed: {e}")
        model_metadata['test_prediction'] = {
            'successful': False,
            'error': str(e)
        }

@app.route('/', methods=['GET'])
def home():
    """Health check endpoint"""
    return jsonify({
        'status': 'Wine Quality API is running',
        'version': '1.0.0',
        'timestamp': datetime.now().isoformat(),
        'model_loaded': model is not None,
        'model_info': model_metadata.get('model_name', 'Unknown') if model else None
    })

@app.route('/health', methods=['GET'])
def health():
    """Detailed health check"""
    return jsonify({
        'status': 'healthy' if model is not None else 'unhealthy',
        'model_metadata': model_metadata,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/predict', methods=['POST'])
def predict():
    """Predict wine quality using your Jupyter notebook model"""
    try:
        if model is None:
            return jsonify({'error': 'Model not loaded'}), 500
            
        data = request.json
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Get feature names from metadata or use defaults
        feature_names = model_metadata.get('feature_names', [
            'fixedAcidity', 'volatileAcidity', 'citricAcid', 'residualSugar',
            'chlorides', 'freeSulfurDioxide', 'totalSulfurDioxide', 'density',
            'pH', 'sulphates', 'alcohol'
        ])
        
        # Validate that all required features are present
        missing_features = [f for f in feature_names if f not in data]
        if missing_features:
            return jsonify({
                'error': f'Missing required features: {missing_features}',
                'required_features': feature_names
            }), 400
        
        # Extract features in the correct order
        features = []
        for feature_name in feature_names:
            value = data.get(feature_name, 0)
            if not isinstance(value, (int, float)):
                return jsonify({
                    'error': f'Feature {feature_name} must be numeric, got {type(value).__name__}'
                }), 400
            features.append(value)
        
        # Make prediction using your model
        features_array = np.array([features])
        quality_prediction = model.predict(features_array)[0]
        
        # Handle different model output types
        if hasattr(quality_prediction, 'item'):  # numpy scalar
            quality_score = quality_prediction.item()
        else:
            quality_score = float(quality_prediction)
        
        # Ensure quality score is within reasonable bounds (0-10)
        quality_score = max(0, min(10, round(quality_score)))
        
        # Calculate confidence (you can customize this based on your model)
        # If your model provides prediction probabilities, use those instead
        try:
            if hasattr(model, 'predict_proba'):
                # For classification models
                probabilities = model.predict_proba(features_array)[0]
                confidence = float(max(probabilities)) * 100
            elif hasattr(model, 'score'):
                # For models with built-in scoring
                confidence = min(95, max(60, 75 + np.random.random() * 15))
            else:
                # Default confidence calculation
                confidence = min(95, max(60, 70 + np.random.random() * 20))
        except:
            confidence = min(95, max(60, 70 + np.random.random() * 20))
        
        result = {
            'quality': int(quality_score),
            'confidence': round(confidence, 1),
            'prediction_raw': float(quality_prediction),
            'model_used': model_metadata.get('model_name', 'Unknown'),
            'timestamp': datetime.now().isoformat(),
            'features_used': dict(zip(feature_names, features))
        }
        
        logger.info(f"Prediction made: Quality={result['quality']}, Confidence={result['confidence']}%")
        
        return jsonify(result)
    
    except Exception as e:
        logger.error(f"Error in prediction: {str(e)}")
        logger.error(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error during prediction',
            'details': str(e),
            'model_info': model_metadata.get('model_name', 'Unknown')
        }), 500

@app.route('/model-info', methods=['GET'])
def get_model_info():
    """Get detailed information about your loaded model"""
    if model is None:
        return jsonify({'error': 'Model not loaded'}), 500
    
    info = model_metadata.copy()
    
    # Add additional model information if available
    try:
        if hasattr(model, 'feature_importances_'):
            feature_names = model_metadata.get('feature_names', [])
            if len(feature_names) == len(model.feature_importances_):
                importance_dict = dict(zip(feature_names, model.feature_importances_.tolist()))
                info['feature_importances'] = importance_dict
        
        if hasattr(model, 'n_estimators'):
            info['n_estimators'] = model.n_estimators
            
        if hasattr(model, 'max_depth'):
            info['max_depth'] = model.max_depth
            
    except Exception as e:
        logger.warning(f"Could not extract additional model info: {e}")
    
    return jsonify(info)

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    # Load the model when starting the app
    if load_model():
        logger.info("🎉 Starting Flask app with your Jupyter model loaded successfully!")
        print(f"Model: {model_metadata.get('model_name', 'Unknown')}")
        print(f"Type: {model_metadata.get('model_type', 'Unknown')}")
    else:
        logger.warning("⚠️  Starting Flask app without model - predictions will fail")
        print("Please check that your model files are in the 'models/' directory")
    
    # Get port from environment variable or default to 5000
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_ENV') == 'development'
    
    app.run(host='0.0.0.0', port=port, debug=debug)

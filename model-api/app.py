from flask import Flask, request, jsonify
import pickle
import numpy as np
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Load model
model_path = os.path.join(os.path.dirname(__file__), 'wine-quality-model.pkl')
# model_path = 'wine-quality-model.pkl'
try:
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
    print(f"Model {model_path} succesfully loaded.")
except FileNotFoundError:
    print(f"Error: The model file '{model_path}' was not found.")
except Exception as e:
    print(f"Error Loading Model: {e}")

# Load scaler
scaler_path = os.path.join(os.path.dirname(__file__), 'scaler.pkl')
try:
    with open(scaler_path, 'rb') as f:
        scaler = pickle.load(f)
    print(f"Scaler {scaler_path} successfully loaded.")
except FileNotFoundError:
    print(f"Error: The scaler file '{scaler_path}' was not found. Predictions will likely be inaccurate.")
    scaler = None 
except Exception as e:
    print(f"Error Loading Scaler: {e}")
    scaler = None 

# @app.route('/', methods=['GET']) 
# def home():                     
#     return "Flask app is running" 

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        features = [
            data.get('fixedAcidity', 0),
            data.get('volatileAcidity', 0),
            data.get('citricAcid', 0),
            data.get('residualSugar', 0),
            data.get('chlorides', 0),
            data.get('freeSulfurDioxide', 0),
            data.get('totalSulfurDioxide', 0),
            data.get('density', 0),
            data.get('pH', 0),
            data.get('sulphates', 0),
            data.get('alcohol', 0)
        ]
        print("Features: ")
        for f in features:
            print(f)

        features_array = np.array([features])

        print("Feature array: ")
        for f in features_array:
            print(f)

        # scale data
        try:
            scaled_features_array = scaler.transform(features_array)
            print(f"Raw features: {features_array}")
            print(f"Scaled features: {scaled_features_array}")
        except Exception as e:
            print(f"Error during scaling: {e}")
            return jsonify({'error': f'Error transforming features with scaler: {str(e)}'}), 500
        

        # Make prediction
        quality_prediction = model.predict(scaled_features_array)
        final_quality_score = int(round(float(quality_prediction)))
        
        print("q pred: ", final_quality_score)
        
        
        confidence_value = 0.0
        if hasattr(model, 'predict_proba'):
            all_class_probabilities = model.predict_proba(scaled_features_array)[0]
            
            confidence_value = float(np.max(all_class_probabilities)) 
        
        confidence = confidence_value * 100
        


        return jsonify({
            'quality': final_quality_score,
            'confidence': confidence
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    
# @app.errorhandler(404)
# def invalid_route(o):
#     # return 'Invalid Route!'
#     return jsonify({'errorcode' : 404, 'message' : 'Route not found'})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=int(os.environ.get('PORT', 5001)))
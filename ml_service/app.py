from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import atexit

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join(os.path.dirname(__file__),'model.pkl')
model = None

# Load model once at import time if available (compatible across Flask versions)
def load_model():
    global model
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
        print('Model loaded from', MODEL_PATH)
    else:
        print('No model found at', MODEL_PATH)

# Try to load model at import time (tests can call train_and_save before using the app)
load_model()

@app.route('/health')
def health():
    return jsonify({'status':'ok'})

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json() or {}
    features = data.get('features')
    if features is None:
        return jsonify({'error':'missing_features'}), 400
    if model is None:
        return jsonify({'error':'model_not_trained'}), 500
    try:
        pred = model.predict([features])
        # If classifier with predict_proba exists, include probability
        proba = None
        if hasattr(model, 'predict_proba'):
            proba = model.predict_proba([features]).max(axis=1)[0]
        return jsonify({'prediction': float(pred[0]), 'probability': float(proba) if proba is not None else None})
    except Exception as e:
        return jsonify({'error':'prediction_failed','detail':str(e)}), 500

if __name__=='__main__':
    load_model()
    app.run(host='0.0.0.0', port=5001)

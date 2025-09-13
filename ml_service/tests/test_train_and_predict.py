import os
import tempfile
import joblib
from train import train_and_save, MODEL_OUT
from app import app
import os
import joblib
from train import train_and_save, MODEL_OUT
from app import app
import json


def test_train_creates_model(tmp_path):
    # train and ensure model file exists
    clf = train_and_save(n=500)
    assert os.path.exists(MODEL_OUT)
    m = joblib.load(MODEL_OUT)
    assert hasattr(m, 'predict')


def test_predict_endpoint():
    # ensure Flask test client works and /predict returns a response
    client = app.test_client()
    # load or train model if not present
    if not os.path.exists(MODEL_OUT):
        train_and_save(n=300)
    data = {"features":[0.1]*10}
    resp = client.post('/predict', data=json.dumps(data), content_type='application/json')
    assert resp.status_code == 200
    js = resp.get_json()
    assert 'prediction' in js
# Fintech Demo (Frontend + Backend + ML)

This workspace contains a small full-stack demo inspired by an Apple-themed fintech design. It includes:

- frontend/ - Vite + React app
- backend/ - Express proxy server (talks to ML service)
- ml_service/ - Flask microservice with a toy ML model

Goals
- Modern, vibrant UI inspired by the Apple theme store.
- ML microservice that can be trained locally and queried via the backend.

Quick setup (Windows PowerShell)

1. Frontend

```powershell
cd c:\Users\Dhruv\OneDrive\Desktop\triall\frontend
npm install
npm run dev
```

2. Backend

```powershell
cd ..\backend
npm install
node index.js
```

3. ML service

- Create a Python virtual env and install deps

```powershell
cd ..\ml_service
python -m venv venv; .\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python train.py
python app.py
```

The frontend is configured to call the backend at `/api` which proxies to the ML service. By default the backend expects the ML service at http://127.0.0.1:5001

ML Implementation notes
- The `ml_service/train.py` creates a toy RandomForestRegressor and saves it to `model.pkl`.
- The Flask app exposes `/predict` which expects JSON: {"features": [f1,f2,...]} and returns {"prediction": <number>}.

Next steps and ideas
- Replace toy model with real fintech-specific models: fraud detection (classification), credit scoring (classification/regression), transaction clustering (unsupervised).
- Add authentication, rate-limiting, and secure model serving (torchserve, MLflow, or containerized endpoints).
- Add tests and CI, Dockerfiles, and Kubernetes manifests for production.

Docker (local)
----------------
You can run the whole stack with Docker and docker-compose (recommended for consistent local testing).

From the repo root:

```powershell
docker compose build
docker compose up
```

This will build and run:
- ML service on http://localhost:5001
- Backend on http://localhost:4000
- Frontend on http://localhost:3000 (served by nginx)

Deployment notes
- For production, build optimized images and deploy behind a load-balancer. Use an image registry for the built images.
- Run the ML service with a process manager (Gunicorn + Uvicorn for FastAPI, or a WSGI server) and ensure models are loaded once at startup. Store models in a shared store or use a model registry.
- Add HTTPS (TLS termination), authentication, logging, monitoring, and autoscaling.


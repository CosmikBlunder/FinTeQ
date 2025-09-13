# Convenience script to run all services (PowerShell)

Write-Host "Starting ML training (in current shell). Activate your venv if needed." -ForegroundColor Cyan

Write-Host "1) Start ML training and service (in separate terminal):" -ForegroundColor Green
Write-Host "cd ml_service; python -m venv venv; .\\venv\\Scripts\\Activate.ps1; pip install -r requirements.txt; python train.py; python app.py"

Write-Host "2) Start backend:" -ForegroundColor Green
Write-Host "cd backend; npm install; node index.js"

Write-Host "3) Start frontend:" -ForegroundColor Green
Write-Host "cd frontend; npm install; npm run dev"

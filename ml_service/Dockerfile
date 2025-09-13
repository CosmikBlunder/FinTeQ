FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# Ensure model exists; build step can run training if desired
RUN python train.py || echo 'train step failed'
EXPOSE 5001
CMD ["python","app.py"]

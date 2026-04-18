FROM python:3.12-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

COPY ml/requirements.txt /tmp/requirements.txt
RUN pip install --no-cache-dir -r /tmp/requirements.txt

COPY ml /app/ml
COPY data /app/data

WORKDIR /app/ml

CMD ["sh", "-c", "if [ -f /app/ml/artifacts/sales_status_model.joblib ]; then echo 'Model artifact already exists. Skipping training.'; else python train_model.py; fi"]

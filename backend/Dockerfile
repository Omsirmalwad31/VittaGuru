FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
 && rm -rf /var/lib/apt/lists/*

COPY backend/requirements.txt ./requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ ./

ENV PYTHONUNBUFFERED=1
EXPOSE 8000

# Expect a Flask app exposed as `app` in run.py (adjust if different)
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:8000", "run:app"]

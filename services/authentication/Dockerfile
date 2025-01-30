FROM python:3.13.0-slim-bullseye

WORKDIR /app


COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
RUN apt-get update && apt-get install -y netcat && rm -rf /var/lib/apt/lists/*

COPY . .

EXPOSE 5001

ENV FLASK_APP=run.py
ENV FLASK_ENV=production

ENTRYPOINT ["/app/entrypoint.sh"]

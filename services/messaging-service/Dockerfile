FROM python:3.13.0-slim-bullseye

WORKDIR /app

COPY requirements.txt .
COPY ./app .
RUN pip install --no-cache-dir -r requirements.txt
CMD ["exec" "flask" "run" ]

FROM python:3.13.0-slim-bullseye

WORKDIR /app

COPY app /app/

RUN pip install --no-cache-dir -r /app/requirements.txt

EXPOSE 8083

ENV FLASK_APP=auth.py

CMD ["flask", "--debug", "run", "-h", "0.0.0.0"]

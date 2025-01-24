# App configuration (e.g., database URL, secrets)

import datetime

class Config:
    SECRET_KEY = "your-secret-key"
    JWT_SECRET_KEY = "rmaRZkZZ7wlhqeu-suyQcg"
    JWT_ACCESS_TOKEN_EXPIRES = datetime.timedelta(hours=2)
    JWT_TOKEN_LOCATION = ["headers", "cookies"]
    SQLALCHEMY_DATABASE_URI = "sqlite:///database.db"  # Example DB (To be changed with Postgres)
    SQLALCHEMY_TRACK_MODIFICATIONS = False

import os
import datetime

class Config:
    """Application configuration."""
    SECRET_KEY = os.getenv('SECRET_KEY', 'your-secret-key')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'rmaRZkZZ7wlhqeu-suyQcg')
    JWT_ACCESS_TOKEN_EXPIRES = datetime.timedelta(hours=2)
    JWT_TOKEN_LOCATION = ["headers", "cookies"]

    # Database configuration
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URI', 'postgresql://postgres:password@localhost:5434/auth_management')
    SQLALCHEMY_TRACK_MODIFICATIONS = False

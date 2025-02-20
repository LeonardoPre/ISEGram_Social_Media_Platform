import os
import datetime

class Config:
    """Application configuration."""
    SECRET_KEY = os.getenv('SECRET_KEY', 'fallback-secret')
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'fallback-jwt-secret')
    JWT_ACCESS_TOKEN_EXPIRES = datetime.timedelta(hours=2)
    JWT_TOKEN_LOCATION = ["headers", "cookies"]
    SECURITY_PASSWORD_SALT = os.getenv("SECURITY_PASSWORD_SALT", default="au719a12dadjß0aaaaaaaa")

    # Database configuration
    SQLALCHEMY_DATABASE_URI = os.getenv('AUTH_SERVICE_DATABASE_URI', "postgresql://postgres:password@localhost:5434/auth_management")
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Mail Logic
    # TODO: probybly not so safe to store the password here
    MAIL_DEFAULT_SENDER = "noreply@isegram.com"
    MAIL_SERVER = "smtp.gmail.com"
    MAIL_PORT = 465
    MAIL_USE_TLS = False
    MAIL_USE_SSL = True
    MAIL_DEBUG = False
    MAIL_USERNAME = os.getenv('MAIL_USERNAME', 'isegram2025@gmail.com')
    # Stored purposefully not here:
    MAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")

class DevelopmentConfig(Config):
    DEBUG = True

class ProductionConfig(Config):
    DEBUG = False

config = {
    "development": DevelopmentConfig,
    "production": ProductionConfig
}
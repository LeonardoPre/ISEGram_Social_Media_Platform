import os
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_mail import Mail
from config import config

db = SQLAlchemy()
jwt = JWTManager()
migrate = Migrate()
cors = CORS()
mail = Mail()

def create_app():
    """
    Flask application factory for the Auth service.
    """
    app = Flask(__name__)

    # Load configuration based on FLASK_ENV
    env = os.getenv("FLASK_ENV", "production")
    app.config.from_object(config[env])

    # Initialize extensions
    Mail(app)
    CORS(app)
    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)

    # Import and register blueprints
    from .auth.routes import auth_bp
    app.register_blueprint(auth_bp, url_prefix='/user')

    return app

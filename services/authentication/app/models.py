from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash
from . import db

class User(db.Model):
    """
    User model for storing credentials in the Auth Service.
    """
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    username = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.Text, nullable=False)
    is_confirmed = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.now())

    def set_password(self, password):
        """Hash and set the password."""
        self.password_hash = generate_password_hash(password)
        print(self.password_hash)

    def check_password(self, password):
        """Verify the hashed password."""
        return check_password_hash(self.password_hash, password)

from datetime import datetime, timezone
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import ForeignKey

from .db import db

class UserStatus(db.Model):
    __tablename__ = 'user_status'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, ForeignKey('users.id'), nullable=False)
    is_online = db.Column(db.Boolean, default=False, nullable=False)
    last_seen = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    session_id = db.Column(db.String(255), nullable=True)

    def __init__(self, user_id, is_online=False, session_id=None):
        self.user_id = user_id
        self.is_online = is_online
        self.session_id = session_id

    def __dict__(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'is_online': self.is_online,
            'last_seen': self.last_seen,
            'session_id': self.session_id
        }
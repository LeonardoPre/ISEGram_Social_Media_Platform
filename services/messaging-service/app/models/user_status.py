from datetime import datetime, timezone, timedelta
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import ForeignKey

from .db import db
from .current_time import get_current_time

class UserStatus(db.Model):
    __tablename__ = 'user_status'

    user_id = db.Column(db.String(255), nullable=False, primary_key=True)
    is_online = db.Column(db.Boolean, default=False, nullable=False)
    last_seen = db.Column(db.DateTime, default=lambda: get_current_time(), nullable=False)
    session_id = db.Column(db.String(255), nullable=True)

    def __init__(self, user_id, is_online=False, session_id=None):
        self.user_id = user_id
        self.is_online = is_online
        self.session_id = session_id

    @property
    def as_dict(self):
        return {
            'user_id': self.user_id,
            'is_online': self.is_online,
            'last_seen': self.last_seen,
            'session_id': self.session_id
        }
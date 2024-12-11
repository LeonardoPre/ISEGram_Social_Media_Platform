from datetime import datetime, timezone
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from .db import db
class Message(db.Model):
    __tablename__ = 'messages'

    id = db.Column(db.Integer, primary_key=True)
    from_uid = db.Column(db.Integer, ForeignKey('users.id'), nullable=False)
    to_uid = db.Column(db.Integer, ForeignKey('users.id'), nullable=False)
    message_text = db.Column(db.Text, nullable=False)
    sent_dt = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    read_status = db.Column(db.String(10), nullable=False, default='Unread')

    def __init__(self, from_uid, to_uid, message_text, read_status='Unread'):
        self.from_uid = from_uid
        self.to_uid = to_uid
        self.message_text = message_text
        self.read_status = read_status

    def __dict__(self):
        return {
            'id': self.id,
            'from_uid': self.from_uid,
            'to_uid': self.to_uid,
            'message_text': self.message_text,
            'sent_dt': self.sent_dt,
            'read_status': self.read_status
        }
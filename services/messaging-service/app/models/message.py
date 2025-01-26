from datetime import datetime, timezone, timedelta
import pytz
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import ForeignKey

from .current_time import get_current_time




from .db import db
class Message(db.Model):
    __tablename__ = 'messages'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    from_uid = db.Column(db.String(255), nullable=False)
    to_uid = db.Column(db.String(255), nullable=False)
    message_text = db.Column(db.Text, nullable=False)
    sent_dt = db.Column(db.DateTime,default=lambda: get_current_time(),nullable=False)
    read_status = db.Column(db.String(10), nullable=False, default='Unread')

    def __init__(self, from_uid, to_uid, message_text, read_status='Unread'):
        self.from_uid = from_uid
        self.to_uid = to_uid
        self.message_text = message_text
        self.read_status = read_status
    @property
    def as_dict(self):
        return {
            'id': self.id,
            'from_uid': self.from_uid,
            'to_uid': self.to_uid,
            'message_text': self.message_text,
            'sent_dt': self.sent_dt,
            'read_status': self.read_status
        }
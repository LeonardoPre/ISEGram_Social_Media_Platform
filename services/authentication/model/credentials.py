import datetime as dt

from marshmallow import Schema, fields
from dataclasses import dataclass

@dataclass 
class Credentials:
    username: str
    password_hash: str
    salt: str
    created_at: dt.datetime


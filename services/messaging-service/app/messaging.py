import json
import requests
from datetime import datetime, timezone

from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from sqlalchemy import or_
from sqlalchemy.orm import relationship

from models.message import db, Message  # Import the db and Message model

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = ""  # Update with your actual database URI
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)  # Initialize the db with the app
migrate = Migrate(app, db)

@app.route('/message/all', methods=['GET'])
def get_messages():
    """
    Get all messages between two users. this endpoint should be called with the query parameters user_1 and user_2
    """
    user_1 = request.args.get('user_1')
    user_2 = request.args.get('user_2')
    if not user_1 or not user_2:
        return 'Please provide both user_1 and user_2 as query parameters', 400
    messages = Message.query.filter(
        or_(
            (Message.from_uid == user_1) & (Message.to_uid == user_2),
            (Message.from_uid == user_2) & (Message.to_uid == user_1)
        )
    ).all()
    return jsonify([message.__dict__() for message in messages])

@app.route('/message/unread', methods=['GET'])
def get_unread_messages():
    """
    Get all unread messages for a user from another user. This endpoint should be called with the query parameters
    user_1 and user_2
    """
    user_1 = request.args.get('user_1')
    user_2 = request.args.get('user_2')
    if not user_1 or not user_2:
        return 'Please provide both user_1 and user_2 as query parameters', 400
    messages = Message.query.filter(
        (Message.from_uid == user_2) & (Message.to_uid == user_1) & (Message.read_status == 'Unread')
    ).all()
    return jsonify([message.__repr__() for message in messages])


@app.route('/message/send', methods=['POST'])
def send_message():
    """
    Send a message from one user to another. This endpoint should be called with a JSON body that includes the
    from_uid, to_uid, and message_text.
    """
    data = request.get_json()
    if not data:
        return 'Please provide a JSON body with from_uid, to_uid, and message_text', 400
    from_uid = data.get('from_uid')
    to_uid = data.get('to_uid')
    message_text = data.get('message_text')
    if not all([from_uid, to_uid, message_text]):
        return 'Please provide from_uid, to_uid, and message_text in the JSON body', 400
    message = Message(from_uid=from_uid, to_uid=to_uid, message_text=message_text)
    db.session.add(message)
    db.session.commit()
    return 'Message sent successfully'




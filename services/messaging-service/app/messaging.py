import os

from flask import Flask, jsonify, request
from flask_migrate import Migrate
from sqlalchemy import or_
from flask_socketio import SocketIO, emit
from flask_cors import CORS

from models.db import db  # Import the db instance
from models.message import Message  # Import the Message model
from models.user_status import UserStatus  # Import the UserStatus model
from models.current_time import get_current_time

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ['DATABASE_URL']  # Update with actual database URI
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'secret!'

db.init_app(app)  # Initialize the db with the app
migrate = Migrate(app, db)

# CORS configuration
CORS(app, resources={r"/*": {"origins": "*"}})

# SocketIO configuration
socketio = SocketIO(app, cors_allowed_origins="*")

# In-memory dictionary to track connected users and their session IDs
users = {}


#Restful


@app.route('/messages', methods=['GET'])
def get_messages():
    """
    Get all messages between two users. This endpoint should be called with the query parameters user_1 and user_2
    """
    user_1 = request.args.get('user_1')
    user_2 = request.args.get('user_2')
    messages = Message.query.filter(
        or_(
            (Message.from_uid == user_1) & (Message.to_uid == user_2),
            (Message.from_uid == user_2) & (Message.to_uid == user_1)
        )
    ).all()
    print([type(message.as_dict) for message in messages])
    print("\n\n\n")
    return jsonify([message.as_dict for message in messages])

@app.route('/messages/user', methods=['GET'])
def get_all_messages_user():
    """Get all messages of the database for a specific user"""
    #for debugging
    user = request.args.get('user')
    print(user)
    messages = Message.query.filter(
        (Message.from_uid == user) | (Message.to_uid == user)
    ).all()
    print([message.as_dict for message in messages])
    return jsonify([message.as_dict for message in messages])

@app.route('/messages/all', methods=['GET'])
def get_all_messages():
    """Get all messages of the database"""
    #for debugging
    messages = Message.query.all()
    return jsonify([message.as_dict for message in messages])

@app.route('/messages/user', methods=['GET'])
def get_all_messages_user():
    """Get all messages of the database for a specific user"""
    #for debugging
    user = request.args.get('user')
    messages = Message.query.filter(
        (Message.from_uid == user) | (Message.to_uid == user)
    )
    return jsonify([message.as_dict for message in messages])

@app.route('/messages/all', methods=['GET'])
def get_all_messages():
    """Get all messages of the database"""
    #for debugging
    messages = Message.query.all()
    return jsonify([message.as_dict for message in messages])

@app.route('/userstatus/all', methods=['GET'])
def get_all_user_status():
    """Get all user status of the database"""
    user_status = UserStatus.query.all()
    return jsonify([status.as_dict for status in user_status])

@app.route('/messages', methods=['POST'])
def send_message():
    data = request.get_json()
    from_uid = data.get('from_uid')
    to_uid = data.get('to_uid')
    message_text = data.get('message_text')
    if not from_uid or not to_uid or not message_text:
        return 'Please provide from_uid, to_uid, and message_text in the request body', 400
    print("\n", from_uid, to_uid, message_text, "\n")
    new_message = Message(from_uid=from_uid, to_uid=to_uid, message_text=message_text)
    print(new_message.as_dict)
    db.session.add(new_message)
    db.session.commit()
    return jsonify(new_message.as_dict)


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
    return jsonify([message.as_dict for message in messages])

################# SOCKET IO #################

@socketio.on("connect")
def connect():
    """
    Handle the connection event when a user connects to the socket
    Parameters:
    - email: user's email address
    """
    username = request.args.get('email')
    print(f"User {username} connected")
    if username:
        users[username] = request.sid
        user_status = UserStatus.query.filter_by(user_id=username).first()
        if user_status:
            user_status.is_online = True
            user_status.last_seen = get_current_time()
            user_status.session_id = request.sid
        else:
            new_status = UserStatus(user_id=username, is_online=True, session_id=request.sid)
            db.session.add(new_status)
        db.session.commit()
    else:
        raise ValueError('Username is required')

@socketio.on('disconnect')
def disconnect():
    try: 
        username = request.args.get('email')
        print(f"User {username} disconnected") 
        if username:
            if username in users:
                del users[username]
            user_status = UserStatus.query.filter_by(user_id=username).first()
            if user_status:
                user_status.is_online = False
                print("User is offline")
                user_status.last_seen = get_current_time()
                print(user_status.as_dict)
                db.session.commit()
                print("User status updated")
        else:
            raise ValueError('Username is required')
    except Exception as e:
        print(f"Error during disconnect: {e}")


@socketio.on('private_message')
def handle_private_message(data):
    print("new private message")
    recipient = data.get('recipient')
    message = data.get('message')
    sender = data.get('username')
    
    if recipient and message and sender:
        print("users: ", users.keys())
        print("recipient: ", recipient)
        if recipient in users.keys():
            emit('private_message', {'message': message, 'from': sender}, to=users[recipient])
            store_message_in_db(sender, recipient, message, read_status='Read')
        else:
            print("Recipient not connected")
            # Store the message in the database
            store_message_in_db(sender, recipient, message, read_status='Unread')
    else:
        raise ValueError('Recipient, message, and sender are required')

def store_message_in_db(sender, recipient, message, read_status='Unread'):
    new_message = Message(from_uid=sender, to_uid=recipient, message_text=message, read_status=read_status)
    db.session.add(new_message)
    db.session.commit()

if __name__ == '__main__':
    socketio.run(app, debug=True, port=5005)
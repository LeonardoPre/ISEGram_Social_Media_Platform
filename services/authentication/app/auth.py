import datetime
import re

from flask import Flask, jsonify, request
from flask_cors import CORS
from utils.db_handler import CredentialsDB
from utils.pw_hash import get_password_hash, verify_password
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from flask_sqlalchemy import SQLAlchemy

#TODO: database with postgres and sqlalchemy

app = Flask(__name__)

app.config['JWT_SECRET_KEY'] = "rmaRZkZZ7wlhqeu-suyQcg"
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = datetime.timedelta(hours=2)
app.config["JWT_TOKEN_LOCATION"] = ["headers", "cookies"]

#NOTE: NOT SAFE TODO: change this later to only allow requests from the frontend
app.config['CORS_HEADERS'] = 'Content-Type'
CORS(app)

db = CredentialsDB()
jwt = JWTManager(app)

@app.route('/health', methods=['GET'])
def health_check():
    """
    Check if the app is live.

    Returns:
        Response: JSON response with a success message indicating the app is live.
    """
    return jsonify({'message': 'The app is live!'}), 200


@app.route('/user/login', methods=['POST'])
def login():
    """
    Handle user login.

    Expects JSON payload with 'email' and 'password'.
    
    Returns:
        Response: JSON response with a success message if credentials are valid, otherwise an error message.
    """
    email = request.json.get('email')
    password = request.json.get('password')
    user = db.get(email)
    if user is None:
        return jsonify({'error': 'Unauthorized'}), 401
    
    if not verify_password(password, user['password']):
        return jsonify({'error': 'Unauthorized'}), 401
    
    # Create a new access token
    access_token = create_access_token(identity=email, expires_delta=datetime.timedelta(days=1))
    return jsonify(access_token=access_token)


@app.route('/user/register', methods=['POST'])
def register():
    """
    Handle user registration.

    Expects JSON payload with 'email' and 'password'.
    
    Returns:
        Response: JSON response with a success message if the account is created, otherwise an error message.
    """
    email = request.json.get('email')
    password = request.json.get('password')

    if email is None or password is None:
        return jsonify({'error': 'email and password are required'}), 400

    if re.match(r"[^@]+@[^@]+\.[^@]+", email) is None:
        return jsonify({'error': 'invalid email'}), 400
    
    if db.get(email) is not None:
        return jsonify({'error': 'email already exists'}), 400
    
    created_at = datetime.datetime.now().strftime('%m/%d/%Y')
    password_hash = get_password_hash(password)
    db.add(email, password_hash, created_at)
    return jsonify({'message': 'Account Created'}), 201


@app.route('/user/verify', methods=['GET'])
@jwt_required()
def verify():
    """
    Verify JWT token.

    Returns:
        Response: JSON response with a success message if the token is valid, otherwise an error message.
    """
    current_user = get_jwt_identity()
    return jsonify({'message': 'Token is valid', 'user': current_user}), 200


@app.route('/password/reset', methods=['POST'])
def reset_password():
    """
    Handle password reset.

    Currently not implemented.
    
    Returns:
        Response: JSON response indicating that the feature is not implemented.
    """
    return jsonify({'message': 'Not implemented'}), 501


@app.route('/password/change', methods=['POST'])
def change_password():
    """
    Handle password change.

    Expects JSON payload with 'email', 'password', and 'newPassword'.
    
    Returns:
        Response: JSON response with a success message if the password is changed, otherwise an error message.
    """
    email = request.json.get('email')
    password = request.json.get('password')
    new_password = request.json.get('newPassword')
    user = db.get(email)
    
    if user is None:
        return jsonify({'error': 'Unauthorized'}), 401
    
    if not verify_password(password, user['password']):
        return jsonify({'error': 'Unauthorized'}), 401
    
    new_password_hash = get_password_hash(new_password)
    db.delete(email)
    db.add(email, new_password_hash, user['created_at'])
    return jsonify({'message': 'Password changed successfully'}), 200


if __name__ == '__main__':
    app.run(port=5001)
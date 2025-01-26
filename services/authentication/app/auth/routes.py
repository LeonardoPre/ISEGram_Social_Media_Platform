from flask import jsonify, request
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import re
from . import auth_bp
from .utils import get_password_hash, verify_password
from ..models import CredentialsDB

db = CredentialsDB()

@auth_bp.route('/health', methods=['GET'])
def health_check():
    """
    Check if the app is live.

    Returns:
        Response: JSON response with a success message indicating the app is live.
    """
    return jsonify({'message': 'The app is live!'}), 200


@auth_bp.route('/register', methods=['POST'])
def register():
    email = request.json.get('email')
    password = request.json.get('password')

    if not email or not password:
        return jsonify({'error': 'email and password are required'}), 400

    if not re.match(r"[^@]+@[^@]+\.[^@]+", email):
        return jsonify({'error': 'invalid email'}), 400

    if db.get(email):
        return jsonify({'error': 'email already exists'}), 400

    created_at = datetime.now().strftime('%m/%d/%Y')
    password_hash = get_password_hash(password)
    db.add(email, password_hash, created_at)
    return jsonify({'message': 'Account Created'}), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    email = request.json.get('email')
    password = request.json.get('password')
    user = db.get(email)
    if user is None or not verify_password(password, user['password']):
        return jsonify({'error': 'Unauthorized'}), 401

    access_token = create_access_token(identity=email, expires_delta=timedelta(days=1))
    return jsonify(access_token=access_token)


@auth_bp.route('/verify', methods=['GET'])
@jwt_required()
def verify():
    current_user = get_jwt_identity()
    return jsonify({'message': 'Token is valid', 'user': current_user}), 200


@auth_bp.route('/password/reset', methods=['POST'])
def reset_password():
    return jsonify({'message': 'Not implemented'}), 501


@auth_bp.route('/password/change', methods=['POST'])
def change_password():
    email = request.json.get('email')
    password = request.json.get('password')
    new_password = request.json.get('newPassword')

    user = db.get(email)
    if user is None or not verify_password(password, user['password']):
        return jsonify({'error': 'Unauthorized'}), 401

    new_password_hash = get_password_hash(new_password)
    db.delete(email)
    db.add(email, new_password_hash, user['created_at'])
    return jsonify({'message': 'Password changed successfully'}), 200

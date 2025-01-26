import requests
from flask import Blueprint, jsonify, request, current_app
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import re
from ..models import User
from .. import db

auth_bp = Blueprint('auth', __name__)

USER_MANAGEMENT_SERVICE_URL = "http://localhost:8081/accounts"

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
    username = request.json.get('username')

    if not email or not password or not username:
        return jsonify({'error': 'An email, a password, and a username are required'}), 400

    if not re.match(r"[^@]+@[^@]+\.[^@]+", email):
        return jsonify({'error': 'Invalid email'}), 400

    user = User.query.filter_by(email=email).first()
    if user:
        return jsonify({'error': 'Email already exists'}), 400

    user = User(email=email)
    user.set_password(password)

    try:
        db.session.add(user)
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Database error', 'details': str(e)}), 500

    # Call the user management service to create the account
    account_payload = {
        "username": username,
        "email": email,
    }

    try:
        response = requests.post(USER_MANAGEMENT_SERVICE_URL, json=account_payload)
        response.raise_for_status()
        created_account = response.json()
    except requests.exceptions.RequestException as e:
        db.session.delete(user)
        db.session.commit()
        return jsonify({'error': 'Failed to create account in User Management Service', 'details': str(e)}), 500

    return jsonify({'message': 'Account Created', 'account': created_account}), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    email = request.json.get('email')
    password = request.json.get('password')

    user = User.query.filter_by(email=email).first()
    if user is None or not user.check_password(password):
        return jsonify({'error': 'Unauthorized'}), 401

    access_token = create_access_token(identity=email, expires_delta=timedelta(days=1))
    return jsonify(access_token=access_token), 200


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

    user = User.query.filter_by(email=email).first()
    if user is None or not user.check_password(password):
        return jsonify({'error': 'Unauthorized'}), 401

    user.set_password(new_password)

    try:
        db = current_app.extensions['sqlalchemy'].db  # Access db from current app context
        db.session.commit()
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': 'Database error', 'details': str(e)}), 500

    return jsonify({'message': 'Password changed successfully'}), 200

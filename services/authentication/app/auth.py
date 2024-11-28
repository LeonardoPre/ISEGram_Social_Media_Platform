import datetime

from flask import Flask, jsonify, request
from utils.db_handler import CredentialsDB
from utils.pw_hash import get_password_hash, verify_password



app = Flask(__name__)
db = CredentialsDB()

@app.route('/user/login', methods=['POST'])
def login():
    """
    Handle user login.

    Expects JSON payload with 'username' and 'password'.
    
    Returns:
        Response: JSON response with a success message if credentials are valid, otherwise an error message.
    """
    username = request.json.get('username')
    password = request.json.get('password')
    user = db.get(username)
    if user is None:
        return jsonify({'error': 'Unauthorized'}), 401
    
    if not verify_password(password, user['password']):
        return jsonify({'error': 'Unauthorized'}), 401
    
    return jsonify({'message': 'Login successful'}), 200
    

@app.route('/user/register', methods=['POST'])
def register():
    """
    Handle user registration.

    Expects JSON payload with 'username' and 'password'.
    
    Returns:
        Response: JSON response with a success message if the account is created, otherwise an error message.
    """
    username = request.json.get('username')
    password = request.json.get('password')
    
    if db.get(username) is not None:
        return jsonify({'error': 'Username already exists'}), 400
    
    created_at = datetime.datetime.now().strftime('%m/%d/%Y')
    password_hash = get_password_hash(password)
    db.add(username, password_hash, created_at)
    return jsonify({'message': 'Account Created'}), 201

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

    Expects JSON payload with 'username', 'password', and 'newPassword'.
    
    Returns:
        Response: JSON response with a success message if the password is changed, otherwise an error message.
    """
    username = request.json.get('username')
    password = request.json.get('password')
    new_password = request.json.get('newPassword')
    user = db.get(username)
    
    if user is None:
        return jsonify({'error': 'Unauthorized'}), 401
    
    if not verify_password(password, user['password']):
        return jsonify({'error': 'Unauthorized'}), 401
    
    new_password_hash = get_password_hash(new_password)
    db.delete(username)
    db.add(username, new_password_hash, user['created_at'])
    return jsonify({'message': 'Password changed successfully'}), 200


if __name__ == '__main__':
    app.run(debug=True)
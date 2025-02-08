import os
import requests
from flask import Blueprint, jsonify, abort

activitypub_bp = Blueprint('activitypub', __name__)

# Hardcoded endpoints for account and profile services.
USER_MANAGEMENT_ACCOUNT_URL = "http://user-service:8081/accounts"
USER_MANAGEMENT_PROFILE_URL = "http://user-service:8081/profiles"

def get_account_by_username(username):
    """
    Fetch account data from the user management service.
    Endpoint: GET /accounts/by-username/{username}
    """
    url = f"{USER_MANAGEMENT_ACCOUNT_URL}/username/{username}"
    try:
        response = requests.get(url)
        response.raise_for_status()
    except requests.exceptions.RequestException as e:
        abort(500, description=f"Error fetching account data for '{username}': {e}")
    return response.json()

def get_profile_by_account_id(account_id):
    """
    Fetch profile data using the account's id.
    Endpoint: GET /profiles/{id}
    """
    url = f"{USER_MANAGEMENT_PROFILE_URL}/{account_id}"
    try:
        response = requests.get(url)
        response.raise_for_status()
    except requests.exceptions.RequestException as e:
        abort(500, description=f"Error fetching profile data for account id '{account_id}': {e}")
    return response.json()

@activitypub_bp.route('/users/<username>', methods=['GET'])
def actor(username):
    """
    Build and return the ActivityPub actor object by combining data
    from the account and profile endpoints.
    """
    # Fetch account data using the username.
    account_data = get_account_by_username(username)
    # Use the account's id to fetch the corresponding profile.
    account_id = account_data.get("id")
    profile_data = get_profile_by_account_id(account_id)
    
    # Extract username from the account data.
    username_value = account_data.get("username", username)
    
    # Combine the data into the ActivityPub actor object.
    actor_object = {
        "@context": "https://www.w3.org/ns/activitystreams",
        "id": f"https://example.com/users/{username_value}",
        "type": "Person",
        "preferredUsername": username_value,
        "name": f"{profile_data.get('firstName', '')} {profile_data.get('lastName', '')}".strip(),
        "summary": profile_data.get("bio", ""),
        "icon": [{
            "type": "Image",
            "mediaType": "image/jpeg",
            "url": profile_data.get("avatarUrl", "")
        }],
        "inbox": f"https://example.com/users/{username_value}/inbox",
        "outbox": f"https://example.com/users/{username_value}/outbox",
        "followers": f"https://example.com/users/{username_value}/followers",
        "following": f"https://example.com/users/{username_value}/following"
    }
    
    return jsonify(actor_object)


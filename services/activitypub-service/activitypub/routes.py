import os
import requests
from flask import Blueprint, jsonify, abort

activitypub_bp = Blueprint('activitypub', __name__)

# Hardcoded endpoints for account and profile services.
USER_MANAGEMENT_ACCOUNT_URL = "http://user-service:8081/accounts"
USER_MANAGEMENT_PROFILE_URL = "http://user-service:8081/profiles"

# def get_account_by_username(username):
#     """
#     Fetch account data from the user management service.
#     Endpoint: GET /accounts/username/{username}
#     """
#     url = f"{USER_MANAGEMENT_ACCOUNT_URL}/username/{username}"
#     print(f"Fetching account data from {url}")  # Debugging output
#     try:
#         response = requests.get(url)
#         response.raise_for_status()
#         print(f"Response from account service: {response.json()}")  # Debugging outpu
#     except requests.exceptions.RequestException as e:
#         abort(500, description=f"Error fetching account data for '{username}': {e}")
#     return response.json()

# def get_profile_by_account_id(account_id):
#     """
#     Fetch profile data using the account's id.
#     Endpoint: GET /account/{id}
#     """
#     url = f"{USER_MANAGEMENT_PROFILE_URL}/account/{account_id}"
#     print(f"Fetching profile data from {url}")  # Debugging output
#     try:
#         response = requests.get(url)
#         response.raise_for_status()
#         print(f"Response from profile service: {response.json()}")  # Debugging output
#     except requests.exceptions.RequestException as e:
#         print(f"Error fetching profile data: {e}")  # Debugging output
#         abort(500, description=f"Error fetching profile data for account id '{account_id}': {e}")
#     return response.json()

# @activitypub_bp.route('/users/<username>', methods=['GET'])
# def actor(username):
#     """
#     Build and return the ActivityPub actor object by combining data
#     from the account and profile endpoints.
#     """
#     # Fetch the account data (includes account id and username)
#     account_data = get_account_by_username(username)
#     account_id = account_data.get("id")
#     if not account_id:
#         abort(500, description="Account id missing in account data.")
    
#     # Fetch the profile data using the account id
#     profile_data = get_profile_by_account_id(account_id)
    
#     # Use the username from account data (fallback to the URL parameter if missing)
#     username_value = account_data.get("username", username)
    
#     BASE_URL = "http://localhost:8080"
#     # Combine the data into the ActivityPub actor object.
#     actor_object = {
#         "@context": "https://www.w3.org/ns/activitystreams",
#         "id": f"{BASE_URL}/users/{username_value}",
#         "type": "Person",
#         "preferredUsername": username_value,
#         "name": f"{profile_data.get('firstName', '')} {profile_data.get('lastName', '')}".strip(),
#         "summary": profile_data.get("bio", ""),
#         "icon": {
#             "type": "Image",
#             "mediaType": "image/jpeg",
#             "url": profile_data.get("avatarUrl", "")
#         },
#         "inbox": f"{BASE_URL}/users/{username_value}/inbox",
#         "outbox": f"{BASE_URL}/users/{username_value}/outbox",
#         "followers": f"{BASE_URL}/users/{username_value}/followers",
#         "following": f"{BASE_URL}/users/{username_value}/following"
# }
#     return jsonify(actor_object)

USER_MANAGEMENT_PROFILE_URL = "http://user-service:8081/profiles"
BASE_URL = "http://localhost:8080"

import os
import requests
from flask import Blueprint, jsonify, abort

activitypub_bp = Blueprint('activitypub', __name__)

# Use an environment variable for BASE_URL (fallback to localhost)
BASE_URL = os.getenv("ACTIVITYPUB_BASE_URL", "http://localhost:8080")

# User Management API for fetching profiles
USER_MANAGEMENT_PROFILE_URL = "http://user-service:8081/profiles"

def get_profile_by_username(username):
    """
    Fetch profile data directly using the username.
    Endpoint: GET /profiles/username/{username}
    """
    url = f"{USER_MANAGEMENT_PROFILE_URL}/username/{username}"
    print(f"Fetching profile data from {url}")  # Debugging output
    try:
        response = requests.get(url)
        response.raise_for_status()
        print(f"Response from profile service: {response.json()}")  # Debugging output
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching profile data: {e}")  # Debugging output
        abort(500, description=f"Error fetching profile data for username '{username}': {e}")

def build_actor_object(profile_data):
    """
    Construct the ActivityPub actor object from profile data.
    """
    username = profile_data.get('username', "unknown")
    
    return {
        "@context": "https://www.w3.org/ns/activitystreams",
        "id": f"{BASE_URL}/users/{username}",
        "type": "Person",
        "preferredUsername": username,
        "name": f"{profile_data.get('firstName', '')} {profile_data.get('lastName', '')}".strip(),
        "summary": profile_data.get("bio", ""),
        "icon": {
            "type": "Image",
            "mediaType": "image/jpeg",
            "url": profile_data.get("avatarUrl", "")
        },
        "inbox": f"{BASE_URL}/users/{username}/inbox",
        "outbox": f"{BASE_URL}/users/{username}/outbox",
        "followers": f"{BASE_URL}/users/{username}/followers",
        "following": f"{BASE_URL}/users/{username}/following"
    }

@activitypub_bp.route('/users/<username>', methods=['GET'])
def actor(username):
    """
    Build and return the ActivityPub actor object using only the profile data.
    """
    profile_data = get_profile_by_username(username)

    # Ensure required fields are available
    if not profile_data:
        abort(404, description="Profile not found")

    return jsonify(build_actor_object(profile_data))




import os
import requests
from flask import Blueprint, jsonify, abort, Response

activitypub_bp = Blueprint('activitypub', __name__)

# endpoints for account and profile services.
USER_MANAGEMENT_PROFILE_URL = "http://user-service:8081/profiles"
# BASE_URL = "http://localhost:8080"
BASE_URL = "https://7589-149-233-58-110.ngrok-free.app"

def get_profile_by_username(username):
    """
    Fetch profile data directly using the username.
    Endpoint: GET /profiles/username/{username}
    """
    url = f"{USER_MANAGEMENT_PROFILE_URL}/username/{username}"
    try:
        response = requests.get(url)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.RequestException as e:
        print(f"Error fetching profile data: {e}")  
        return None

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

    actor_object = build_actor_object(profile_data)

    return Response(
        response=jsonify(actor_object).get_data(),
        status=200,
        mimetype="application/activity+json" 
    )




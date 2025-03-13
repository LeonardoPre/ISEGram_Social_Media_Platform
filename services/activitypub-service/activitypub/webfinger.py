import os
import requests
from flask import Blueprint, request, jsonify, abort
from activitypub.routes import get_profile_by_username , BASE_URL

webfinger_bp = Blueprint('webfinger', __name__)

# DOMAIN from environment variables (default to localhost), later change to the actual domain
# DOMAIN = os.getenv("DOMAIN", "localhost:8080")
DOMAIN = os.getenv("DOMAIN", "7589-149-233-58-110.ngrok-free.app") 

@webfinger_bp.route('/.well-known/webfinger', methods=['GET'])
def webfinger():
    """
    WebFinger endpoint to allow other ActivityPub servers to discover users.
    Example request:
    GET /.well-known/webfinger?resource=acct:Burq@isegram.com
    """
    resource = request.args.get("resource")
    if not resource or not resource.startswith("acct:"):
        abort(400, description="Invalid resource format. Expected 'acct:username@domain'.")

    # Extract username and domain
    try:
        _, user_part = resource.split("acct:")
        username, domain = user_part.split("@")
    except ValueError:
        abort(400, description="Invalid resource format. Expected 'acct:username@domain'.")

    # Check if the requested domain matches our service domain
    if domain != DOMAIN:
        abort(404, description="Domain does not match.")

    # Fetch profile data using the username and make sure it exists
    profile_data = get_profile_by_username(username)
    if not profile_data:
        abort(404, description="User not found.")

    # Build the WebFinger response
    webfinger_response = {
        "subject": resource,
        "aliases": [f"{BASE_URL}/users/{username}"],
        "links": [
            {
                "rel": "self",
                "type": "application/activity+json",
                "href": f"{BASE_URL}/users/{username}"
            },
            {
                "rel": "http://webfinger.net/rel/profile-page",
                "type": "text/html",
                "href": f"{BASE_URL}/users/{username}"
            }
        ]
    }

    return jsonify(webfinger_response)

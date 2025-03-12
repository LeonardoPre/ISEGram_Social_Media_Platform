from flask import Flask
from activitypub import activitypub_bp
from activitypub.webfinger import webfinger_bp
import os

app = Flask(__name__)

# Register the blueprint with a URL prefix (optional)
app.register_blueprint(activitypub_bp)
app.register_blueprint(webfinger_bp)

@app.route('/')
def index():
    return "ActivityPub Service is up and runnnig!"

if __name__ == '__main__':
    port = int(os.getenv("FLASK_RUN_PORT", 5002))  
    app.run(debug=True, host="0.0.0.0", port=port)

    
with app.test_request_context():
    print(app.url_map)
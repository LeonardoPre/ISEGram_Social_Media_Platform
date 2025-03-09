from flask import Flask
from activitypub import activitypub_bp

app = Flask(__name__)

# Register the blueprint with a URL prefix (optional)
app.register_blueprint(activitypub_bp)

@app.route('/')
def index():
    return "ActivityPub Service is up and runnnig!"

if __name__ == '__main__':
    app.run(debug=True, host="0.0.0.0", port=5002)

    
with app.test_request_context():
    print(app.url_map)
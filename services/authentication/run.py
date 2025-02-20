import os
from app import create_app

app = create_app()

if __name__ == '__main__':
    port = int(os.getenv("AUTH_SERVICE_PORT", 5001))
    debug_mode = os.getenv('FLASK_ENV', 'production') == 'development'

    app.run(port=port, debug=debug_mode)

from flask import Flask, jsonify, request


app = Flask(__name__)

@app.route('/user/login', methods=['POST'])
def login():
    username = request.json.get('username')
    password = request.json.get('password')

@app.route('/user/logout', methods=['POST'])
def logout():
    pass

@app.route('/user/register', methods=['POST'])
def register():
    pass

@app.route('/password/reset', methods=['POST'])
def reset_password():
    pass

@app.route('/password/change', methods=['POST'])
def change_password():
    pass

if __name__ == '__main__':
    app.run(debug=True)
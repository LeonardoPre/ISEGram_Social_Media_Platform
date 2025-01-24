from . import db

class CredentialsDB:
    def __init__(self):
        self.users = {}

    def add(self, email, password_hash, created_at):
        self.users[email] = {'password': password_hash, 'created_at': created_at}

    def get(self, email):
        return self.users.get(email)

    def delete(self, email):
        if email in self.users:
            del self.users[email]

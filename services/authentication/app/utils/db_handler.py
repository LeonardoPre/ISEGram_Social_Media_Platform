import sqlite3


class CredentialsDB:
    def __init__(self):
        self.database = 'credentials.db'
        with sqlite3.connect('credentials.db') as conn:
            cursor = conn.cursor()
            cursor.execute('''
                CREATE TABLE IF NOT EXISTS credentials (
                    username TEXT UNIQUE, 
                    password TEXT,
                    created_at TEXT
                )
            ''')
            conn.commit()
    
    def add(self, username, password, created_at):
        with sqlite3.connect(self.database) as conn:
            cursor = conn.cursor()
            cursor.execute('INSERT INTO credentials VALUES (?, ?, ?)', (username, password, created_at))
            conn.commit()
    
    def get(self, username):
        with sqlite3.connect(self.database) as conn:
            conn.row_factory = sqlite3.Row
            cursor = conn.cursor()
            cursor.execute('SELECT * FROM credentials WHERE username = ?', (username,))
            return cursor.fetchone()
    
    def delete(self, username):
        with sqlite3.connect(self.database) as conn:
            cursor = conn.cursor()
            cursor.execute('DELETE FROM credentials WHERE username = ?', (username,))
            conn.commit()
    
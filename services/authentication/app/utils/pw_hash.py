import bcrypt

def get_password_hash(password):
    """
    Hash a password using bcrypt.
    Args:
        password (str): The password to be hashed.
    Returns:
        str: The hashed password as a string.
    """
    
    pwd_bytes = password.encode('utf-8')
    salt = bcrypt.gensalt()
    hashed_password = bcrypt.hashpw(password=pwd_bytes, salt=salt)
    string_password = hashed_password.decode('utf8')
    return string_password

def verify_password(plain_password, hashed_password):
    """
    Verify if a plain password matches a hashed password.
    Args:
        plain_password (str): The plain text password to verify.
        hashed_password (str): The hashed password to compare against.
    Returns:
        bool: True if the plain password matches the hashed password, False otherwise.
    """
    password_byte_enc = plain_password.encode('utf-8')
    hashed_password = hashed_password.encode('utf-8')
    return bcrypt.checkpw(password_byte_enc, hashed_password)

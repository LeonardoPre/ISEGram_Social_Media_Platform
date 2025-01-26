--add if not exists later on

CREATE TABLE messages (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    from_uid VARCHAR(255),
    to_uid VARCHAR(255),
    message_text VARCHAR(255),
    sent_dt TIMESTAMP,
    read_status VARCHAR(255) CHECK (read_status IN ('Read', 'Unread'))
);

CREATE TABLE user_status (
    user_id VARCHAR(255) PRIMARY KEY NOT NULL,
    is_online BOOLEAN DEFAULT FALSE NOT NULL,
    last_seen TIMESTAMP,
    session_id VARCHAR(255)
);
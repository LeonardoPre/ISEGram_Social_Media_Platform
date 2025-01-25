CREATE TABLE IF NOT EXISTS messages (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    from_uid BIGINT,
    to_uid BIGINT,
    message_text VARCHAR(255),
    sent_dt TIMESTAMP,
    read_status VARCHAR(255)
);
create table if not exists messages (
id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
from_uid bigint,
to_uid bigint,
message_text varchar(255),
sent_dt timestamp,
read_status varchar(255)
);


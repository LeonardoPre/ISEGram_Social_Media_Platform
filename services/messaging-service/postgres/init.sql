create table if not exists messages (
id bigint,
from_uid bigint,
to_uid bigint,
message_text varchar(255),
sent_dt timestamp,
read_status varchar(255));
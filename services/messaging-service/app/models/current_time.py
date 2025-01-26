from datetime import datetime, timezone

def get_current_time():
    utc_dt = datetime.now(timezone.utc) # UTC time
    return utc_dt.astimezone() # local time
    
from datetime import datetime

from database.mongodb_connection import (
    attendance_session_collection
)


def start_attendance_session():

    attendance_session_collection.delete_many({})

    attendance_session_collection.insert_one({

        "started_at":
        datetime.now(),

        "status":
        "active"

    })


def get_active_session():

    return attendance_session_collection.find_one({

        "status":
        "active"

    })
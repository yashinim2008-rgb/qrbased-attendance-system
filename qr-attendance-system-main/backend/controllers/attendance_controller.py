from flask import request, jsonify
from datetime import datetime

from database.mongodb_connection import (
    students_collection,
    attendance_collection
)

from services.attendance_service import (
    mark_absent_students
)
from services.session_service import (
    start_attendance_session,
    get_active_session
)

def scan_attendance():

    data = request.json

    student_id = data["qr_data"]

    student = students_collection.find_one(
        {"student_id": student_id}
    )

    if not student:

        return jsonify({
            "message": "Student Not Found"
        }), 404

    today = datetime.now().strftime(
        "%Y-%m-%d"
    )

    already_marked = attendance_collection.find_one({

        "student_id": student_id,

        "date": today

    })

    if already_marked:

        return jsonify({
            "message":
            "Attendance Already Marked"
        })

    attendance_collection.insert_one({

        "student_id":
        student["student_id"],

        "student_name":
        student["name"],

        "date":
        today,

        "time":
        datetime.now().strftime(
            "%H:%M:%S"
        ),

        "status":
        "Present"

    })

    return jsonify({
        "message":
        "Attendance Marked"
    })


def get_attendance():

    records = []

    for record in attendance_collection.find():

        record["_id"] = str(
            record["_id"])

        records.append(record)

    return jsonify(records)


def auto_absent():

    mark_absent_students()

    return jsonify({
        "message": "Absent Students Marked Successfully"
    })


def start_session():

    start_attendance_session()

    return jsonify({

        "message":
        "Attendance Session Started"

    })
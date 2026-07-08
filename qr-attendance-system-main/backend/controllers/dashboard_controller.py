from flask import jsonify
from datetime import datetime

from database.mongodb_connection import (
    students_collection,
    attendance_collection
)

def get_dashboard_stats():

    total_students = students_collection.count_documents({})

    today = datetime.now().strftime("%Y-%m-%d")

    present_students = attendance_collection.count_documents({
        "date": today,
        "status": "Present"
    })

    absent_students = attendance_collection.count_documents({
        "date": today,
        "status": "Absent"
    })

    return jsonify({
        "total_students": total_students,
        "present_students": present_students,
        "absent_students": absent_students
    })
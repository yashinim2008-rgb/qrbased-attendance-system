from datetime import datetime

from database.mongodb_connection import (
    students_collection,
    attendance_collection
)

def mark_absent_students():

    today = datetime.now().strftime("%Y-%m-%d")

    students = list(
        students_collection.find()
    )

    for student in students:

        attendance = attendance_collection.find_one({

            "student_id":
            student["student_id"],

            "date":
            today

        })

        if not attendance:

            attendance_collection.insert_one({

                "student_id":
                student["student_id"],

                "student_name":
                student["name"],

                "date":
                today,

                "time":
                "-",

                "status":
                "Absent"

            })
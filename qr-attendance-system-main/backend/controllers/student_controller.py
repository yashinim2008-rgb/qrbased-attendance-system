from flask import request, jsonify

from database.mongodb_connection import (
    students_collection
)

from services.qr_generator_service import (
    generate_student_qr
)

from utils.validators import (
    validate_student
)


def add_student():

    data = request.json

    if not validate_student(data):

        return jsonify({
            "message": "Invalid Data"
        }), 400

    existing = students_collection.find_one(
        {
            "student_id":
            data["student_id"]
        }
    )

    if existing:

        return jsonify({
            "message":
            "Student Already Exists"
        }), 400

    qr_path = generate_student_qr(
        data["student_id"]
    )

    student = {

        "student_id":
        data["student_id"],

        "name":
        data["name"],

        "department":
        data["department"],

        "year":
        data["year"],

        "parent_name":
        data["parent_name"],

        "parent_mobile":
        data["parent_mobile"],

        "qr_code":
        qr_path
    }

    students_collection.insert_one(
        student
    )

    return jsonify({
        "message":
        "Student Added Successfully"
    })


def get_students():

    students = []

    for student in students_collection.find():

        student["_id"] = str(
            student["_id"]
        )

        students.append(student)

    return jsonify(students)
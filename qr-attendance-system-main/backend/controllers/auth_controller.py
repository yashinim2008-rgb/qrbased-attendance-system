from flask import request, jsonify

from database.mongodb_connection import teachers_collection

from utils.password_security import (
    hash_password,
    verify_password
)


def signup():

    data = request.json

    existing_teacher = teachers_collection.find_one(
        {"email": data["email"]}
    )

    if existing_teacher:

        return jsonify({
            "message": "Email already exists"
        }), 400

    teacher = {

        "name": data["name"],

        "email": data["email"],

        "password": hash_password(
            data["password"]
        )

    }

    teachers_collection.insert_one(
        teacher
    )

    return jsonify({
        "message": "Teacher Registered Successfully"
    })


def login():

    data = request.json

    teacher = teachers_collection.find_one(
        {"email": data["email"]}
    )

    if not teacher:

        return jsonify({
            "message": "Teacher Not Found"
        }), 404

    if verify_password(
        data["password"],
        teacher["password"]
    ):

        return jsonify({
            "message": "Login Successful"
        })

    return jsonify({
        "message": "Invalid Password"
    }), 401
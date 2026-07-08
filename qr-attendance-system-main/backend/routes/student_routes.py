from flask import Blueprint

from controllers.student_controller import (
    add_student,
    get_students
)

student_bp = Blueprint(
    "student",
    __name__
)

student_bp.route(
    "/students",
    methods=["POST"]
)(add_student)

student_bp.route(
    "/students",
    methods=["GET"]
)(get_students)
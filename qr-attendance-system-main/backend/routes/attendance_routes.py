from flask import Blueprint

from controllers.attendance_controller import (
    scan_attendance,
    get_attendance,
    auto_absent
)
from controllers.attendance_controller import (
    scan_attendance,
    get_attendance,
    auto_absent,
    start_session
)
attendance_bp = Blueprint(
    "attendance",
    __name__
)

attendance_bp.route(
    "/attendance/scan",
    methods=["POST"]
)(scan_attendance)

attendance_bp.route(
    "/attendance",
    methods=["GET"]
)(get_attendance)

attendance_bp.route(
    "/attendance/auto-absent",
    methods=["POST"]
)(auto_absent)

attendance_bp.route(
    "/attendance/start",
    methods=["POST"]
)(start_session)
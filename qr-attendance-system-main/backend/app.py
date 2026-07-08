from flask import Flask
from flask_cors import CORS

from routes.auth_routes import auth_bp
from routes.student_routes import student_bp
from routes.attendance_routes import attendance_bp
from routes.qr_routes import qr_bp
from routes.dashboard_routes import dashboard_bp

app = Flask(__name__)

CORS(app)

app.register_blueprint(auth_bp)

app.register_blueprint(student_bp)

app.register_blueprint(attendance_bp)

app.register_blueprint(qr_bp)

app.register_blueprint(dashboard_bp)


@app.route("/")
def home():

    return {
        "message": "Smart QR Attendance Backend Running"
    }


if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )
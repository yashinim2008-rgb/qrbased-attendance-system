from datetime import datetime


def create_teacher(data):
    teacher = {
        "name": data["name"],
        "email": data["email"],
        "password": data["password"],
        "created_at": datetime.now()
    }

    return teacher
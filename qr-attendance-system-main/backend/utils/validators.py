def validate_student(data):

    required_fields = [

        "student_id",
        "name",
        "department",
        "year",
        "parent_name",
        "parent_mobile"

    ]

    for field in required_fields:

        if field not in data:

            return False

    return True
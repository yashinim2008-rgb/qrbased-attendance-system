class Student:

    def __init__(
        self,
        student_id,
        name,
        department,
        year,
        parent_name,
        parent_mobile,
        qr_code
    ):

        self.student_id = student_id

        self.name = name

        self.department = department

        self.year = year

        self.parent_name = parent_name

        self.parent_mobile = parent_mobile

        self.qr_code = qr_code

    def to_dict(self):

        return {

            "student_id": self.student_id,

            "name": self.name,

            "department": self.department,

            "year": self.year,

            "parent_name": self.parent_name,

            "parent_mobile": self.parent_mobile,

            "qr_code": self.qr_code

        }
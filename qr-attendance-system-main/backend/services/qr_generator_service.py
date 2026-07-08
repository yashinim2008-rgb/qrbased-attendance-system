import qrcode
import os

QR_FOLDER = "generated_qr/student_qr_images"

os.makedirs(QR_FOLDER, exist_ok=True)

def generate_student_qr(student_id):

    qr = qrcode.make(student_id)

    file_path = os.path.join(
        QR_FOLDER,
        f"{student_id}.png"
    )

    qr.save(file_path)

    return file_path
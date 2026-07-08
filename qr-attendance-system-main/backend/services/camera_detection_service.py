import cv2


def scan_qr_from_camera():

    camera = cv2.VideoCapture(0)

    detector = cv2.QRCodeDetector()

    while True:

        ret, frame = camera.read()

        if not ret:
            break


        data, points, _ = detector.detectAndDecode(frame)


        if data:

            camera.release()
            cv2.destroyAllWindows()

            return data


        cv2.imshow(
            "QR Attendance Camera",
            frame
        )


        if cv2.waitKey(1) == ord('q'):
            break


    camera.release()
    cv2.destroyAllWindows()

    return None
import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";
import API from "../services/api";

function CameraAttendance() {

  useEffect(() => {

    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: 250
      },
      false
    );

    scanner.render(
      async (decodedText) => {

        try {

          await API.post("/attendance/scan", {
            qr_data: decodedText
          });

          alert("Attendance Marked");

        } catch (err) {

          alert("Scan Failed");

        }
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => {});
    };

  }, []);

  return (
    <div id="reader"></div>
  );
}

export default CameraAttendance;
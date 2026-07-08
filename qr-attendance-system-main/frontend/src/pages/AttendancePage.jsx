import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import CameraAttendance from "../components/CameraAttendance";
import AttendanceTable from "../components/AttendanceTable";

import API from "../services/api";
import attendanceBanner from "../assets/attendance-banner.jpg";
import "../styles/Attendance.css";

function AttendancePage() {

  const [attendance, setAttendance] = useState([]);

  const [sessionStarted, setSessionStarted] = useState(false);

  const loadAttendance = async () => {

    try {

      const res = await API.get("/attendance");

      setAttendance(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  const startAttendance = async () => {

    try {

      await API.post("/attendance/start");

      setSessionStarted(true);

      alert("Attendance Session Started");

      setTimeout(async () => {

        try {

          await API.post("/attendance/auto-absent");

          alert(
            "Attendance Closed. Absent Students Marked."
          );

          loadAttendance();

          setSessionStarted(false);

        } catch (err) {

          console.log(err);

        }

      }, 10000); // TEST = 10 seconds

      // Final Project:
      // change 10000 to 600000

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    loadAttendance();

  }, []);

  return (
    <>
      <Navbar />

      <div className="attendance-container">

        <h1>Attendance Scanner</h1>
        <img
          src={attendanceBanner}
          alt="Attendance Banner"
         className="attendance-banner"
        />
        <button
          onClick={startAttendance}
          disabled={sessionStarted}
        >
          {
            sessionStarted
              ? "Attendance Running..."
              : "Start Attendance"
          }
        </button>

        <br />
        <br />

        <CameraAttendance />

        <br />

        <AttendanceTable
          records={attendance}
        />

      </div>
    </>
  );
}

export default AttendancePage;
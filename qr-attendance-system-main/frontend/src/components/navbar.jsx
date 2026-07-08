import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
function Navbar() {
  return (
    <nav className="logo-section">

      <h2>QR Attendance</h2>

      <div>

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/students">
          Students
        </Link>

        <Link to="/attendance">
          Attendance
        </Link>

        <Link to="/reports">
          Reports
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;
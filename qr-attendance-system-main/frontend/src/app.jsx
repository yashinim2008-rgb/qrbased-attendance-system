import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import StudentManagement from "./pages/StudentManagement";
import AttendancePage from "./pages/AttendancePage";
import ReportsPage from "./pages/ReportsPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route
          path="/students"
          element={<StudentManagement />}
        />

        <Route
          path="/attendance"
          element={<AttendancePage />}
        />

        <Route
          path="/reports"
          element={<ReportsPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
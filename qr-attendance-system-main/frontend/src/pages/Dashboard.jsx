import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

import "../styles/Dashboard.css";
import dashboardBanner from "../assets/dashboard-banner.jpg";
function Dashboard() {

  const [stats, setStats] = useState({
    total_students: 0,
    present_students: 0,
    absent_students: 0
  });

  useEffect(() => {

    const loadStats = async () => {

      try {

        const res = await API.get(
          "/dashboard"
        );

        setStats(res.data);

      } catch (err) {

        console.log(err);

      }

    };

    loadStats();

  }, []);

  return (
    <>
    <h1>Dashboard</h1>

<img
  src={dashboardBanner}
  alt="Dashboard"
  className="dashboard-banner"
/>
      <Navbar />

      <div className="dashboard-container">

        <h1>Dashboard</h1>

        <div className="card-grid">

          <div className="card">
            <h3>Total Students</h3>
            <p>{stats.total_students}</p>
          </div>

          <div className="card">
            <h3>Present Today</h3>
            <p>{stats.present_students}</p>
          </div>

          <div className="card">
            <h3>Absent Today</h3>
            <p>{stats.absent_students}</p>
          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;
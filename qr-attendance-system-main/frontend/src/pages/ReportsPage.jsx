import Navbar from "../components/Navbar";

function ReportsPage() {

  const downloadReport = () => {

    window.open(
      "http://localhost:5000/report"
    );
  };

  return (
    <>
      <Navbar />

      <div className="container">

        <h1>Reports</h1>

        <button
          onClick={downloadReport}
        >
          Download Attendance Report
        </button>

      </div>
    </>
  );
}

export default ReportsPage;
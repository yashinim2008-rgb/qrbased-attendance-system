function AttendanceTable({ records }) {

  return (
    <table>

      <thead>

        <tr>
          <th>Student ID</th>
          <th>Name</th>
          <th>Date</th>
          <th>Time</th>
          <th>Status</th>
        </tr>

      </thead>

      <tbody>

        {records.map((record, index) => (

          <tr key={index}>
            <td>{record.student_id}</td>
            <td>{record.student_name}</td>
            <td>{record.date}</td>
            <td>{record.time}</td>
            <td>{record.status}</td>
          </tr>

        ))}

      </tbody>

    </table>
  );
}

export default AttendanceTable;
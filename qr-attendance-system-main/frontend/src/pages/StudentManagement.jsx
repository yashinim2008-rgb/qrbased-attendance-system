import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import StudentForm from "../components/StudentForm";
import API from "../services/api";
import "../styles/Student.css";

function StudentManagement() {

  const [students, setStudents] = useState([]);

  const loadStudents = async () => {

    try {

      const res = await API.get("/students");

      setStudents(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const addStudent = async (student) => {

    try {

      await API.post("/students", student);

      alert("Student Added");

      loadStudents();

    } catch (err) {

      alert("Error");

    }
  };

  return (
    <>
      <Navbar />

      <div className="student-container">

        <h1>Student Management</h1>

        <StudentForm onSubmit={addStudent} />

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
            </tr>

          </thead>

          <tbody>

            {students.map((student, index) => (

              <tr key={index}>

                <td>{student.student_id}</td>

                <td>{student.name}</td>

                <td>{student.department}</td>

                <td>{student.year}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default StudentManagement;
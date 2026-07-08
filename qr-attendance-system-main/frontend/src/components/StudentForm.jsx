import { useState } from "react";

function StudentForm({ onSubmit }) {

  const [student, setStudent] = useState({
    student_id: "",
    name: "",
    department: "",
    year: "",
    parent_name: "",
    parent_mobile: ""
  });

  const handleSubmit = (e) => {

    e.preventDefault();

    onSubmit(student);

    setStudent({
      student_id: "",
      name: "",
      department: "",
      year: "",
      parent_name: "",
      parent_mobile: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        placeholder="Student ID"
        value={student.student_id}
        onChange={(e) =>
          setStudent({
            ...student,
            student_id: e.target.value
          })
        }
      />

      <input
        placeholder="Student Name"
        value={student.name}
        onChange={(e) =>
          setStudent({
            ...student,
            name: e.target.value
          })
        }
      />

      <input
        placeholder="Department"
        value={student.department}
        onChange={(e) =>
          setStudent({
            ...student,
            department: e.target.value
          })
        }
      />

      <input
        placeholder="Year"
        value={student.year}
        onChange={(e) =>
          setStudent({
            ...student,
            year: e.target.value
          })
        }
      />

      <input
        placeholder="Parent Name"
        value={student.parent_name}
        onChange={(e) =>
          setStudent({
            ...student,
            parent_name: e.target.value
          })
        }
      />

      <input
        placeholder="Parent Mobile"
        value={student.parent_mobile}
        onChange={(e) =>
          setStudent({
            ...student,
            parent_mobile: e.target.value
          })
        }
      />

      <button type="submit">
        Add Student
      </button>

    </form>
  );
}

export default StudentForm;
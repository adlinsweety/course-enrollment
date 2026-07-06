import React, { useEffect, useState } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);
  const [studentId, setStudentId] = useState(null);
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios
      .get("http://localhost:5288/api/Student")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  };

  const clearForm = () => {
    setStudentId(null);
    setStudentName("");
    setEmail("");
    setDepartment("");
    setIsEditing(false);
  };

  const addStudent = () => {
    if (!studentName || !email || !department) {
      alert("Please fill all fields");
      return;
    }

    axios
      .post("http://localhost:5288/api/Student", {
        studentName,
        email,
        department,
      })
      .then(() => {
        alert("Student Added");
        fetchStudents();
        clearForm();
      })
      .catch((err) => {
        console.log(err);
        alert("Failed to add student");
      });
  };

  const updateStudent = () => {
    axios
      .put("http://localhost:5288/api/Student", {
        studentId,
        studentName,
        email,
        department,
      })
      .then(() => {
        alert("Student Updated");
        fetchStudents();
        clearForm();
      })
      .catch((err) => {
        console.log(err);
        alert("Update Failed");
      });
  };

  const deleteStudent = (id) => {
    if (!window.confirm("Delete this student?")) return;

    axios
      .delete(`http://localhost:5288/api/Student/${id}`)
      .then(() => {
        alert("Student Deleted");
        fetchStudents();
      })
      .catch((err) => {
        console.log(err);
        alert("Delete Failed");
      });
  };

  const editStudent = (student) => {
    setStudentId(student.studentId);
    setStudentName(student.studentName);
    setEmail(student.email);
    setDepartment(student.department);
    setIsEditing(true);
  };

  return (
    <div className="page-card">
      <h2 className="page-title">Students</h2>

      <div className="form-group">
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        {isEditing ? (
          <button className="main-btn" onClick={updateStudent}>
            Update
          </button>
        ) : (
          <button className="main-btn" onClick={addStudent}>
            Add
          </button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.studentId}>
              <td>{s.studentId}</td>
              <td>{s.studentName}</td>
              <td>{s.email}</td>
              <td>{s.department}</td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => editStudent(s)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteStudent(s.studentId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
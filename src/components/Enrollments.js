import React, { useEffect, useState } from "react";
import axios from "axios";

function Enrollments() {
  const role = localStorage.getItem("role");
  const [enrollments, setEnrollments] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [courseId, setCourseId] = useState("");

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = () => {
    axios
      .get("http://localhost:5288/api/Enrollment")
      .then((res) => setEnrollments(res.data))
      .catch((err) => console.log(err));
  };

  const addEnrollment = async () => {
    if (!studentId || !courseId) {
      alert("Please enter Student ID and Course ID");
      return;
    }

    if (parseInt(studentId) <= 0 || parseInt(courseId) <= 0) {
      alert("Student ID and Course ID must be greater than 0");
      return;
    }

    try {
      await axios.post("http://localhost:5288/api/Enrollment", {
        studentId: parseInt(studentId),
        courseId: parseInt(courseId),
      });

      alert("Enrollment Successful");
      fetchEnrollments();
      setStudentId("");
      setCourseId("");
    } catch (error) {
      if (error.response) {
        alert(error.response.data);
      } else {
        alert("Something went wrong");
      }
    }
  };

  const deleteEnrollment = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this enrollment?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5288/api/UserEnrollment/${id}`
      );

      alert("Enrollment Deleted Successfully");
      fetchEnrollments();
    } catch (error) {
      console.log(error);
      alert(error.response?.data || "Delete Failed");
    }
  };

  return (
    <div className="page-card">
      <h1 className="page-title">Enrollments</h1>

      {role === "user" && (
        <div className="form-group">
          <input
            type="number"
            min="1"
            placeholder="Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <input
            type="number"
            min="1"
            placeholder="Course ID"
            value={courseId}
            onChange={(e) => setCourseId(e.target.value)}
          />

          <button onClick={addEnrollment}>Enroll</button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>Enrollment ID</th>
            <th>Student Name</th>
            <th>Course Name</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {enrollments.map((e) => (
            <tr key={e.enrollmentId}>
              <td>{e.enrollmentId}</td>
              <td>{e.studentName}</td>
              <td>{e.courseName}</td>
              <td>{new Date(e.enrollmentDate).toLocaleDateString()}</td>

              <td>
                <button
  style={{
    backgroundColor: "#000",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s"
  }}
  onClick={() => deleteEnrollment(e.enrollmentId)}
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

export default Enrollments;
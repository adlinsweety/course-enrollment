import React, { useEffect, useState } from "react";
import axios from "axios";

function UserEnrollments() {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = () => {
    const userId = localStorage.getItem("userId");

    axios
      .get(`http://localhost:5288/api/UserEnrollment/${userId}`)
      .then((res) => {
        setEnrollments(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("Failed to fetch enrollments");
      });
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
      <h2>My Enrollments</h2>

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
          {enrollments.length > 0 ? (
            enrollments.map((e) => (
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
            ))
          ) : (
            <tr>
              <td colSpan="5">No enrollments found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserEnrollments;
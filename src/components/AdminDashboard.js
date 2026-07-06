import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState({
    totalStudents: 0,
    totalCourses: 0,
    totalEnrollments: 0,
  });

  useEffect(() => {
    axios
      .get("http://localhost:5288/api/Dashboard")
      .then((res) => {
        setDashboard(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="dashboard-page">

      {/* Header */}
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>
          Welcome back, Administrator. Monitor the platform and manage the
          course enrollment system efficiently.
        </p>
      </div>

      {/* Statistics */}
      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>Total Students</h3>
          <p>{dashboard.totalStudents}</p>
          <span>Registered students</span>
        </div>

        <div className="dashboard-card">
          <h3>Total Courses</h3>
          <p>{dashboard.totalCourses}</p>
          <span>Courses available</span>
        </div>

        <div className="dashboard-card">
          <h3>Total Enrollments</h3>
          <p>{dashboard.totalEnrollments}</p>
          <span>Completed enrollments</span>
        </div>

      </div>

      {/* Lower Section */}
      <div className="dashboard-bottom">

        <div className="info-card">
          <h2>System Overview</h2>

          <p>
            The Course Enrollment Portal allows administrators to create,
            update and manage courses while monitoring student enrollments.
          </p>

          <ul>
            <li>✔ Manage Courses</li>
            <li>✔ Manage Students</li>
            <li>✔ View Enrollments</li>
            <li>✔ Maintain Academic Records</li>
          </ul>
        </div>

        <div className="info-card">
          <h2>Quick Summary</h2>

          <div className="summary-row">
            <span>Students</span>
            <strong>{dashboard.totalStudents}</strong>
          </div>

          <div className="summary-row">
            <span>Courses</span>
            <strong>{dashboard.totalCourses}</strong>
          </div>

          <div className="summary-row">
            <span>Enrollments</span>
            <strong>{dashboard.totalEnrollments}</strong>
          </div>

          <hr />

          <p className="summary-note">
            Keep course information updated to ensure smooth enrollment for all
            students.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;
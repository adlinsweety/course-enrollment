import React, { useState } from "react";
import AvailableCourses from "./AvailableCourses";
import UserEnrollments from "./UserEnrollments";

function UserDashboard() {
  const [page, setPage] = useState("home");

  const username = localStorage.getItem("username");

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>User Panel</h2>

        <a href="#" onClick={(e) => { e.preventDefault(); setPage("home"); }}>
          Dashboard
        </a>

        <a href="#" onClick={(e) => { e.preventDefault(); setPage("courses"); }}>
          Available Courses
        </a>

        <a href="#" onClick={(e) => { e.preventDefault(); setPage("enrollments"); }}>
          My Enrollments
        </a>

        <button onClick={logout}>Logout</button>
      </div>

      {/* Main Content */}
      <div className="main-content">

        {page === "home" && (

          <div className="user-dashboard">

            <div className="dashboard-header">
              <h1>Welcome, {username}</h1>
              <p>
                Continue your learning journey by exploring courses and
                managing your enrollments.
              </p>
            </div>

            {/* Cards */}

            <div className="dashboard-cards">

              <div className="dashboard-card">
                <h3>Available Courses</h3>
                <p>📚</p>
                <span>Browse all available courses</span>
              </div>

              <div className="dashboard-card">
                <h3>My Enrollments</h3>
                <p>📝</p>
                <span>View your enrolled courses</span>
              </div>

              <div className="dashboard-card">
                <h3>Learning</h3>
                <p>🎓</p>
                <span>Track your academic progress</span>
              </div>

            </div>

            {/* Bottom Section */}

            <div className="dashboard-bottom">

              <div className="info-card">

                <h2>Student Information</h2>

                <p>
                  Use this portal to browse courses, enroll in new subjects,
                  and review your enrolled courses anytime.
                </p>

                <ul>
                  <li>✔ View available courses</li>
                  <li>✔ Enroll in courses</li>
                  <li>✔ View enrollment history</li>
                  <li>✔ Manage your learning</li>
                </ul>

              </div>

              <div className="info-card">

                <h2>Quick Tips</h2>

                <div className="summary-row">
                  <span>Profile</span>
                  <strong>Active</strong>
                </div>

                <div className="summary-row">
                  <span>Status</span>
                  <strong>Student</strong>
                </div>

                <div className="summary-row">
                  <span>Portal</span>
                  <strong>Online</strong>
                </div>

                <hr />

                <p className="summary-note">
                  Stay updated by checking your enrollments regularly and
                  exploring newly added courses.
                </p>

              </div>

            </div>

          </div>

        )}

        {page === "courses" && <AvailableCourses />}
        {page === "enrollments" && <UserEnrollments />}

      </div>
    </div>
  );
}

export default UserDashboard;
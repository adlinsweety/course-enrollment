import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [screen, setScreen] = useState("home");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (role) => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      let url =
        role === "admin"
          ? "http://localhost:5288/api/Auth/admin-login"
          : "http://localhost:5288/api/Auth/user-login";

      const res = await axios.post(url, {
        username,
        password,
      });

      alert("Login Successful");

      localStorage.setItem("role", role);

      if (role === "user") {
        localStorage.setItem("userId", res.data.userId);
        localStorage.setItem("username", res.data.username);
      }

      navigate(role === "admin" ? "/admin/dashboard" : "/user");
    } catch (error) {
      alert(error.response?.data || "Login Failed");
    }
  };

  return (
    <div className="login-page">
      <div className="overlay">

        <div className="login-card">

          <div className="portal-logo">
            🎓
          </div>

          <h1>Course Enrollment Portal</h1>

          <p className="portal-text">
            Secure Online Course Management System
          </p>

          {screen === "home" && (
            <>
              <div className="button-group">

                <button
                  className="admin-btn"
                  onClick={() => setScreen("admin")}
                >
                  Admin Login
                </button>

                <button
                  className="user-btn"
                  onClick={() => setScreen("user")}
                >
                  Student Login
                </button>

                <button
                  className="register-btn"
                  onClick={() => navigate("/register")}
                >
                  Create New Account
                </button>

              </div>
            </>
          )}

          {screen === "admin" && (
            <>
              <h2>Administrator Login</h2>

              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="button-row">

                <button
                  className="admin-btn"
                  onClick={() => handleLogin("admin")}
                >
                  Login
                </button>

                <button
                  className="back-btn"
                  onClick={() => setScreen("home")}
                >
                  Back
                </button>

              </div>
            </>
          )}

          {screen === "user" && (
            <>
              <h2>Student Login</h2>

              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <div className="button-row">

                <button
                  className="user-btn"
                  onClick={() => handleLogin("user")}
                >
                  Login
                </button>

                <button
                  className="back-btn"
                  onClick={() => setScreen("home")}
                >
                  Back
                </button>

              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default Login;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import API_URL from "../api";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post(
        `${API_URL}/api/auth/login`,
        { email, password }
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      alert(err.response?.data?.message || "Invalid Credentials");
    }
  };

  return (
    <div className="login-page">

      <div className="login-left">
        <div className="brand">
          <div className="brand-icon">📚</div>
          <span>Smart Study Planner</span>
        </div>

        <div className="welcome-content">
          <h1>
            Plan smarter.
            <br />
            <span>Study better.</span>
          </h1>

          <p>
            Organize your study tasks, manage deadlines,
            track your progress and stay focused on your goals.
          </p>

          <div className="feature-list">
            <div className="feature">
              <span>✓</span> Organize your study tasks
            </div>
            <div className="feature">
              <span>✓</span> Track your progress
            </div>
            <div className="feature">
              <span>✓</span> Never miss a deadline
            </div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">

          <div className="mobile-brand">
            📚 Smart Study Planner
          </div>

          <div className="login-header">
            <h2>Welcome back 👋</h2>
            <p>Login to continue your study journey</p>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") loginUser();
              }}
            />
          </div>

          <button className="login-button" onClick={loginUser}>
            Login <span>→</span>
          </button>

          <p className="login-footer">
            Start organizing your studies and achieve your goals.
          </p>

          <p className="register-link">
            Don't have an account?{" "}
            <Link to="/register">Create Account</Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;

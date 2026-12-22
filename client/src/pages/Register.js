
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../api";
import "./Login.css";
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const registerUser = async () => {
    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    try {
      const res = await axios.post(
        `${API_URL}/api/auth/register`,
        {
          name,
          email,
          password
        }
      );

      alert(res.data.message || "Registration successful!");
      navigate("/");
    } catch (err) {
      console.error("Registration error:", err);
      alert(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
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
            Start your
            <br />
            <span>study journey.</span>
          </h1>

          <p>
            Create your account, organize your learning
            and make every study session productive.
          </p>

          <div className="feature-list">
            <div className="feature">
              <span>✓</span> Plan your daily studies
            </div>
            <div className="feature">
              <span>✓</span> Manage your deadlines
            </div>
            <div className="feature">
              <span>✓</span> Track your achievements
            </div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card register-card">

          <div className="mobile-brand">
            📚 Smart Study Planner
          </div>

          <div className="login-header">
            <h2>Create Account ✨</h2>
            <p>Register to start planning your studies</p>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") registerUser();
              }}
            />
          </div>

          <button
            className="login-button"
            onClick={registerUser}
          >
            Register <span>→</span>
          </button>

          <p className="register-link">
            Already have an account?{" "}
            <Link to="/">Login here</Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Register;


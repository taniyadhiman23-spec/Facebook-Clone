// src/pages/Login.js
import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Fetch registered users from localStorage
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check if user exists and password matches
    const user = storedUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      alert("Login successful!");
      navigate("/mainArea");
    } else {
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="login">
      <h1 className="logo">facebook</h1>
      <div className="login__container">
        <h3>Login to Facebook</h3>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login__btn">
            Log In
          </button>

          <div className="sideinfo">
            <h5 className="forgot">Forgotten password?</h5>
            <span className="dot">•</span>
            <Link to="/register" style={{ textDecoration: "none" }}>
              <h5 className="signup">Sign Up for Facebook</h5>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;

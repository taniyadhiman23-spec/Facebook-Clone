// src/pages/Register.js
import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birthday, setBirthday] = useState("");
  const [gender, setGender] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      firstName,
      lastName,
      email,
      password,
      birthday,
      gender,
    };

    // Get existing users
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const userExists = storedUsers.some((u) => u.email === email);
    if (userExists) {
      alert("Email already registered. Please login instead.");
      navigate("/login");
      return;
    }

    // Save new user
    storedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(storedUsers));

    alert("Account created successfully!");
    navigate("/login");
  };

  return (
    <div className="register">
      <h1 className="logo">facebook</h1>
      <div className="register__container">
        <h1>Sign Up</h1>
        <p>It's quick and easy.</p>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="register__date">
            <h5>Date of Birth</h5>
            <input
              type="date"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              required
            />
          </div>

          <h5 className="register__gender">Gender</h5>
          <div className="register__radiocontainer">
            {["Male", "Female", "Other"].map((g) => (
              <label key={g} className="wrapper">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={gender === g}
                  onChange={(e) => setGender(e.target.value)}
                  required
                />
                {g}
              </label>
            ))}
          </div>

          <p className="register__policy">
            By clicking Sign Up, you agree to our{" "}
            <span>Terms, Data Policy</span> and <span>Cookie Policy</span>.
          </p>

          <button type="submit" className="register__btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;

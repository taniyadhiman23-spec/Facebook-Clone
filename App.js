import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import HeaderArea from "./HeaderArea";
import Settings from "./Settings";

function App() {
  // Check if user is logged in
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  return (
    <Router>
      <Routes>
        {/* Default route → Login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Login & Register */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main Area (only when logged in) */}
        <Route
          path="/mainArea"
          element={
            loggedInUser ? <HeaderArea /> : <Navigate to="/login" />
          }
        />

        {/* Settings page */}
        <Route
          path="/settings"
          element={
            loggedInUser ? <Settings user={loggedInUser} /> : <Navigate to="/login" />
          }
        />

        {/* Optional: catch-all route */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;

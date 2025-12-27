import React, { useState } from "react";
import "./Settings.css";

function Settings({ user }) {
  const userName = user ? `${user.firstName} ${user.lastName}` : "Guest User";

  const [modalContent, setModalContent] = useState(null);
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [language, setLanguage] = useState("English");

  const settingsCategories = [
    {
      title: "Account",
      options: [
        { name: "Change Password", action: () => setModalContent("password") },
        { name: "Email Settings", action: () => setModalContent("email") },
        { name: "Language", action: () => setModalContent("language") },
        { name: "Deactivate Account", action: () => setModalContent("deactivate") },
      ],
    },
    {
      title: "Privacy",
      options: ["Profile Visibility", "Blocked Users", "Timeline Settings", "Tagging Settings"],
    },
    {
      title: "Notifications",
      options: ["Push Notifications", "Email Notifications", "SMS Notifications"],
    },
    {
      title: "Security",
      options: ["Two-Factor Authentication", "Login Alerts", "Where You're Logged In"],
    },
    {
      title: "General",
      options: ["Accessibility", "Ads Preferences", "Payments", "Support Inbox"],
    },
  ];

  const handleModalClose = () => setModalContent(null);

  const handlePasswordChange = () => {
    alert(`Password changed to: ${password}`);
    setPassword("");
    handleModalClose();
  };

  const handleEmailChange = () => {
    alert(`Email changed to: ${email}`);
    handleModalClose();
  };

  const handleLanguageChange = () => {
    alert(`Language changed to: ${language}`);
    handleModalClose();
  };

  const handleDeactivate = () => {
    const confirm = window.confirm("Are you sure you want to deactivate your account?");
    if (confirm) {
      alert("Account deactivated");
      handleModalClose();
    }
  };

  return (
    <div className="settingsContainer">
      <h2>Settings</h2>
      <div className="profileHeader">
        <img src="https://i.pravatar.cc/80" alt="Profile" />
        <div>
          <h3>{userName}</h3>
          <span>Manage your account settings</span>
        </div>
      </div>

      <div className="settingsSections">
        {settingsCategories.map((category, idx) => (
          <div key={idx} className="settingsCategory">
            <h4>{category.title}</h4>
            <ul>
              {category.options.map((option, i) => (
                <li
                  key={i}
                  className="settingOption"
                  onClick={() => option.action ? option.action() : null}
                  style={{ cursor: option.action ? "pointer" : "default" }}
                >
                  {option.name || option}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalContent && (
        <div className="modalOverlay">
          <div className="modalContent">
            <button className="closeButton" onClick={handleModalClose}>
              &times;
            </button>

            {modalContent === "password" && (
              <>
                <h3>Change Password</h3>
                <input
                  type="password"
                  placeholder="New Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={handlePasswordChange}>Save</button>
              </>
            )}

            {modalContent === "email" && (
              <>
                <h3>Email Settings</h3>
                <input
                  type="email"
                  placeholder="New Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button onClick={handleEmailChange}>Save</button>
              </>
            )}

            {modalContent === "language" && (
              <>
                <h3>Change Language</h3>
                <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
                <button onClick={handleLanguageChange}>Save</button>
              </>
            )}

            {modalContent === "deactivate" && (
              <>
                <h3>Deactivate Account</h3>
                <p>This action cannot be undone.</p>
                <button onClick={handleDeactivate}>Deactivate</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Settings;

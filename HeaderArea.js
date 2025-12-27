import React, { useState } from "react";
import "./HeaderArea.css";
import {
  AiOutlineSearch,
  AiOutlineWallet,
  AiFillHome
} from "react-icons/ai";
import { MdOndemandVideo } from "react-icons/md";
import {
  FaRegFlag,
  FaUsers,
  FaPlusCircle,
  FaFacebookMessenger,
  FaBell
} from "react-icons/fa";

import MainArea from "./MainArea";
import { useNavigate } from "react-router-dom";

function HeaderArea() {
  const navigate = useNavigate();
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const [activeTab, setActiveTab] = useState("home");
  const [searchText, setSearchText] = useState("");

  // 🔔 Notifications
  const [notifications, setNotifications] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const handleTabClick = (tab) => setActiveTab(tab);

  const handleSearch = (e) => setSearchText(e.target.value);

  const addNotification = (text) => {
    setNotifications(prev => [{ id: Date.now(), text }, ...prev]);
  };

  // Actions
  const handleCreatePost = () => {
    alert("Post created!");
    addNotification("You uploaded a new post!");
  };

  const handleMessenger = () => {
    alert("Message sent!");
    addNotification("You sent a message!");
  };

  const handleShowNotifications = () => {
    if (notifications.length === 0) {
      alert("No notifications yet!");
    } else {
      alert(notifications.map(n => n.text).join("\n"));
    }
  };

  return (
    <div className="HomePage">
      <div className="header">
        <div className="first-header">
          <div className="logo"><h6>facebook logo</h6></div>

          <div className="Search">
            <AiOutlineSearch className="searchIcon" />
            <input
              placeholder="Search Facebook"
              type="search"
              value={searchText}
              onChange={handleSearch}
            />
          </div>
        </div>

        <div className="middle-header">
          <div className={`Icon ${activeTab === "home" ? "active" : ""}`} onClick={() => handleTabClick("home")}>
            <AiFillHome fontSize="2rem" />
          </div>
          <div className={`Icon ${activeTab === "pages" ? "active" : ""}`} onClick={() => handleTabClick("pages")}>
            <FaRegFlag fontSize="2rem" />
          </div>
          <div className={`Icon ${activeTab === "videos" ? "active" : ""}`} onClick={() => handleTabClick("videos")}>
            <MdOndemandVideo fontSize="2rem" />
          </div>
          <div className={`Icon ${activeTab === "groups" ? "active" : ""}`} onClick={() => handleTabClick("groups")}>
            <FaUsers fontSize="2rem" />
          </div>
          <div className={`Icon ${activeTab === "marketplace" ? "active" : ""}`} onClick={() => handleTabClick("marketplace")}>
            <AiOutlineWallet fontSize="2rem" />
          </div>
        </div>

        <div className="third-header">
          <div className="userInfo">
            <img src="/images/user.jpg" alt="User" className="userAvatar" />
            <span className="userName">{loggedInUser ? loggedInUser.firstName : "Guest"}</span>
          </div>

          <div className="headerIcons">
            <FaPlusCircle className="actionIcon" onClick={handleCreatePost} />
            <FaFacebookMessenger className="actionIcon" onClick={handleMessenger} />
            <FaBell className="actionIcon" onClick={handleShowNotifications} />
          </div>

          <button className="logoutBtn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* Pass notification handlers to MainArea */}
      <MainArea
        user={loggedInUser}
        activeTab={activeTab}
        searchText={searchText}
        addNotification={addNotification} // ✅ pass it down
      />
    </div>
  );
}

export default HeaderArea;

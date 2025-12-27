import React, { useState } from "react";
import "./MainArea.css";
import Stories from "./Stories";
import PostFeed from "./PostFeed";
import Chat from "./Chat";
import Settings from "./Settings";

function MainArea({ user }) {
  const [activeTab, setActiveTab] = useState("home");
  const userName = user ? `${user.firstName} ${user.lastName}` : "Guest User";

  const profileImg = user
    ? user.gender === "male"
      ? "https://i.pravatar.cc/80?img=12"
      : "https://i.pravatar.cc/80?img=47"
    : "https://i.pravatar.cc/80";

  const homeIcon = "https://img.icons8.com/fluency/48/000000/home.png";
  const friendsIcon = "https://img.icons8.com/color/48/000000/conference-call.png";
  const settingsIcon = "https://img.icons8.com/ios-filled/50/000000/settings.png";
  const chatIcon = "https://img.icons8.com/color/48/000000/chat.png";

  const [friendsList, setFriendsList] = useState([
    { id: 1, name: "Anu", img: "https://i.pravatar.cc/40?img=1", added: true },
    { id: 2, name: "Max", img: "https://i.pravatar.cc/40?img=2", added: true },
    { id: 3, name: "John", img: "https://i.pravatar.cc/40?img=3", added: true },
    { id: 4, name: "Jerry", img: "https://i.pravatar.cc/40?img=4", added: true },
  ]);

  const handleAddFriend = (id) => {
    setFriendsList((prev) =>
      prev.map((friend) =>
        friend.id === id ? { ...friend, added: !friend.added } : friend
      )
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <>
            <Stories />
            <PostFeed />
          </>
        );
      case "friends":
        return (
          <div className="friendsSection">
            <h2>Friends</h2>
            <ul>
              {friendsList.map((friend) => (
                <li key={friend.id}>
                  <img src={friend.img} alt={friend.name} />
                  <span>{friend.name}</span>
                  <button
                    className={friend.added ? "added" : ""}
                    onClick={() => handleAddFriend(friend.id)}
                  >
                    {friend.added ? "Friend Added" : "Add Friend"}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        );
      case "settings":
        return <Settings user={user} />;
      case "chat":
        return (
          <div className="chatSection">
            <h2>Chat</h2>
            <Chat friends={friendsList.filter(f => f.added)} />
          </div>
        );
      default:
        return <Stories />;
    }
  };

  return (
    <div className="mainContainer">
      {/* LEFT SIDEBAR */}
      <div className="leftSidebar">
        <div className="profileCard">
          <img src={profileImg} alt="profile" />
          <span>{userName}</span>
        </div>

        <div className="sidebarItem" onClick={() => setActiveTab("home")}>
          <img src={homeIcon} alt="home" />
          <span>Home</span>
        </div>

        <div className="sidebarItem" onClick={() => setActiveTab("friends")}>
          <img src={friendsIcon} alt="friends" />
          <span>Friends</span>
        </div>

        <div className="sidebarItem" onClick={() => setActiveTab("settings")}>
          <img src={settingsIcon} alt="settings" />
          <span>Settings</span>
        </div>

        <div className="sidebarItem" onClick={() => setActiveTab("chat")}>
          <img src={chatIcon} alt="chat" />
          <span>Chat</span>
        </div>
      </div>

      {/* MAIN FEED AREA */}
      <div className="feedArea">{renderContent()}</div>

      {/* RIGHT SIDEBAR */}
      {activeTab !== "chat" && (
        <div className="rightSidebar">
          <h4>Contacts</h4>
          <Chat friends={friendsList.filter(f => f.added)} />
        </div>
      )}
    </div>
  );
}

export default MainArea;

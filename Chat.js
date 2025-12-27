import React, { useState, useEffect } from "react";
import "./Chat.css";

function Chat({ friends }) {
  const [activeChat, setActiveChat] = useState(null);
  const [message, setMessage] = useState("");
  const [allMessages, setAllMessages] = useState({});

  // Load saved messages
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("messages")) || {};
    setAllMessages(saved);
  }, []);

  // Save messages whenever updated
  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(allMessages));
  }, [allMessages]);

  // Send message
  const sendMessage = () => {
    if (!message.trim() || !activeChat) return;

    const updated = {
      ...allMessages,
      [activeChat.id]: [
        ...(allMessages[activeChat.id] || []),
        { text: message, sender: "you", time: new Date().toLocaleTimeString() }
      ]
    };

    setAllMessages(updated);
    setMessage("");
  };

  return (
    <div className="chatContainer">

      {/* Friend List */}
      <div className="friendsList">
        <h3>Chats</h3>
        {friends.map((friend) => (
          <div
            key={friend.id}
            className={`friendItem ${activeChat?.id === friend.id ? "active" : ""}`}
            onClick={() => setActiveChat(friend)}
          >
            <img src={friend.img} alt={friend.name} />
            <span>{friend.name}</span>
          </div>
        ))}
      </div>

      {/* Chat Window */}
      <div className="chatWindow">
        {activeChat ? (
          <>
            <div className="chatHeader">
              <img src={activeChat.img} alt="" />
              <h4>{activeChat.name}</h4>
            </div>

            <div className="messagesArea">
              {(allMessages[activeChat.id] || []).map((msg, i) => (
                <p key={i} className={msg.sender === "you" ? "myMessage" : "theirMessage"}>
                  {msg.text}
                  <span className="time">{msg.time}</span>
                </p>
              ))}
            </div>

            <div className="messageInput">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />

              <button onClick={sendMessage}>Send</button>
            </div>
          </>
        ) : (
          <p className="noChat">Select a friend to start chatting</p>
        )}
      </div>
    </div>
  );
}

export default Chat;

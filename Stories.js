// src/components/Stories.js
import React, { useState } from "react";
import "./Stories.css";
import { FaTrash, FaPlus } from "react-icons/fa";

function Stories() {
  const [stories, setStories] = useState([
   
  ]);

  const [newStory, setNewStory] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newS = { id: Date.now(), name: "You", image: url };
      setStories([newS, ...stories]);
      setNewStory(null);
    }
  };

  const deleteStory = (id) => {
    setStories(stories.filter((s) => s.id !== id));
  };

  return (
    <div className="storiesContainer">
      <div className="addStory">
        <label htmlFor="uploadStory" className="addStoryBtn">
          <FaPlus /> Add Story
        </label>
        <input
          type="file"
          id="uploadStory"
          style={{ display: "none" }}
          accept="image/*"
          onChange={handleUpload}
        />
      </div>

      <div className="storyList">
        {stories.map((story) => (
          <div className="storyItem" key={story.id}>
            <img src={story.image} alt={story.name} />
            <div className="storyName">{story.name}</div>
            <FaTrash
              className="deleteStory"
              onClick={() => deleteStory(story.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stories;

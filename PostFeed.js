import React, { useState, useEffect } from "react";
import "./PostFeed.css";
import { FaRegThumbsUp, FaCommentAlt, FaTrash } from "react-icons/fa";

function PostFeed() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [comments, setComments] = useState({});

  // NEW: image state
  const [image, setImage] = useState(null);

  // Load saved posts & comments on page load
  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem("posts")) || [];
    const storedComments = JSON.parse(localStorage.getItem("comments")) || {};

    setPosts(storedPosts);
    setComments(storedComments);
  }, []);

  // Save posts to localStorage whenever posts change
  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  // Save comments to localStorage whenever comments change
  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);

  // 🔥 Convert uploaded image to Base64 string
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result); // Base64 image
    };
    reader.readAsDataURL(file);
  };

  const addPost = () => {
    if (!newPost.trim() && !image) return;

    const newP = { 
      id: Date.now(), 
      text: newPost, 
      likes: 0,
      image: image || null  // store image
    };

    const updatedPosts = [newP, ...posts];
    setPosts(updatedPosts);

    setNewPost("");
    setImage(null); // reset image
  };

  const deletePost = (id) => {
    const updatedPosts = posts.filter((p) => p.id !== id);
    setPosts(updatedPosts);

    const updatedComments = { ...comments };
    delete updatedComments[id];
    setComments(updatedComments);
  };

  const toggleLike = (id) => {
    const updatedPosts = posts.map((p) =>
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    );
    setPosts(updatedPosts);
  };

  const addComment = (id, text) => {
    if (!text.trim()) return;

    const updatedComments = {
      ...comments,
      [id]: [...(comments[id] || []), text],
    };

    setComments(updatedComments);
  };

  return (
    <div className="postFeed">
      
      {/* CREATE POST */}
      <div className="createPost">
        <input
          type="text"
          placeholder="What's on your mind?"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />

        {/* NEW: Image Picker */}
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImageUpload}
        />

        {/* NEW: Image Preview */}
        {image && (
          <div className="previewImage">
            <img src={image} alt="preview" />
          </div>
        )}

        <button onClick={addPost}>Post</button>
      </div>

      {/* POSTS LIST */}
      {posts.map((post) => (
        <div className="postCard" key={post.id}>
          
          <p>{post.text}</p>

          {/* NEW: Show Image If Exists */}
          {post.image && (
            <div className="postImage">
              <img src={post.image} alt="posted" />
            </div>
          )}

          <div className="postActions">
            <span onClick={() => toggleLike(post.id)}>
              <FaRegThumbsUp /> {post.likes} Likes
            </span>

            <span>
              <FaCommentAlt /> {comments[post.id]?.length || 0} Comments
            </span>

            <FaTrash className="deletePost" onClick={() => deletePost(post.id)} />
          </div>

          <div className="commentSection">
            <input
              type="text"
              placeholder="Write a comment..."
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addComment(post.id, e.target.value);
                  e.target.value = "";
                }
              }}
            />

            <div className="commentList">
              {(comments[post.id] || []).map((c, i) => (
                <p key={i} className="comment">💬 {c}</p>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PostFeed;

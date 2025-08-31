
import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/authcontext";

export default function PostPage() {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const fetchPosts = async () => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5002/api/posts", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!user || user.category !== "Five Star Michelin") {
      alert("Only Michelin Star chefs can post!");
      return;
    }

    const res = await fetch("http://localhost:5002/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    const data = await res.json();
    if (res.ok) {
      setTitle("");
      setContent("");
      fetchPosts(); // refresh posts
    } else {
      alert(data.message);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h2>Posts</h2>

      {user && user.category === "Five Star Michelin" && (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            required
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Content"
            required
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />
          <button type="submit" style={{ padding: "10px 20px" }}>
            Post
          </button>
        </form>
      )}

      <div>
        {posts.map((p) => (
          <div key={p._id} style={{ border: "1px solid #ccc", marginBottom: "10px", padding: "10px" }}>
            <h4>{p.title}</h4>
            <p>{p.content}</p>
            <small>By: {p.createdBy.name} ({p.createdBy.category})</small>
          </div>
        ))}
      </div>
    </div>
  );
}

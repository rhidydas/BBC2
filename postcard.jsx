import React from "react";

export default function PostCard({ post }) {
  return (
    <div style={{ border: "1px solid #aaa", padding: "10px", margin: "10px" }}>
      <h3>{post.title}</h3>
      <p>By: {post.authorName}</p>
      <p>{post.content}</p>
    </div>
  );
}

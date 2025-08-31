import React, { useState } from "react";

export default function FeedbackForm({ onSubmit }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(message);
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "20px 0" }}>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Your feedback..."
        rows="4"
        style={{ width: "100%", padding: "10px" }}
      ></textarea>
      <button type="submit" style={{ marginTop: "10px", padding: "5px 10px" }}>Submit Feedback</button>
    </form>
  );
}

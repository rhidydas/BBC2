import React from "react";
import FeedbackForm from "../components/feedbackform";

export default function FeedbackPage() {
  const handleSubmit = async (message) => {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5002/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ message }),
    });
    const data = await res.json();
    if (res.ok) alert("Feedback submitted!");
    else alert(data.message);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Feedback</h2>
      <FeedbackForm onSubmit={handleSubmit} />
    </div>
  );
}

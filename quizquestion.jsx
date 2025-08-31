// src/components/QuizQuestion.jsx
import React from "react";

export default function QuizQuestion({ question, index, selected, onSelect }) {
  if (!question) return null;

  return (
    <div
      style={{
        margin: "15px 0",
        padding: "10px",
        border: "1px solid #ccc",
        borderRadius: "5px",
      }}
    >
      <p style={{ fontWeight: "bold" }}>
        {index + 1}. {question.question}
      </p>
      {question.options.map((opt, i) => (
        <label key={i} style={{ display: "block", margin: "5px 0" }}>
          <input
            type="radio"
            name={`q${index}`}
            value={opt}
            checked={selected === i}
            onChange={() => onSelect(index, i)}
            style={{ marginRight: "8px" }}
          />
          {opt}
        </label>
      ))}
    </div>
  );
}

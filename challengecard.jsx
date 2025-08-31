import React from "react";

export default function ChallengeCard({ challenge, onComplete }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{challenge.title}</h3>
      <p>{challenge.description}</p>
      <p>Coins: {challenge.coins}</p>
      <button onClick={() => onComplete(challenge.id)}>Complete Challenge</button>
    </div>
  );
}

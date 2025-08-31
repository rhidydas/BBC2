import React, { useEffect, useState } from "react";
import ChallengeCard from "../components/challengecard";

export default function ChallengePage() {
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    const fetchChallenges = async () => {
      const res = await fetch("http://localhost:5002/api/challenges");
      const data = await res.json();
      setChallenges(data);
    };
    fetchChallenges();
  }, []);

  const handleComplete = async (id) => {
    const token = localStorage.getItem("token");
    const res = await fetch(`http://localhost:5002/api/challenges/complete/${id}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) alert("Challenge completed! Coins added.");
    else alert("Error completing challenge");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Daily Challenges</h2>
      {challenges.map((c) => (
        <ChallengeCard key={c._id} challenge={c} onComplete={handleComplete} />
      ))}
    </div>
  );
}

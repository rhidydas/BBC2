
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import QuizQuestion from "../components/quizquestion";

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();


  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5002/api/quiz", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data.length === 0) {
          alert("No quiz found");
          return;
        }

        // Extract the questions array from first quiz document
        const quizQuestions = data[0].questions;

        setQuestions(quizQuestions);
        setAnswers(new Array(quizQuestions.length).fill(null));
        setLoading(false);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch quiz");
      }
    };

    fetchQuiz();
  }, []);

  const handleSelect = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5002/api/quiz/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ answers }),
      });
      const data = await res.json();

      if (res.ok) {
        alert(`Quiz submitted! Your category: ${data.category}`);
        navigate("/dashboard");
      } else {
        alert(data.message || "Error submitting quiz");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to submit quiz");
    }
  };

  if (loading) return <p>Loading quiz...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto" }}>
      <h2>BBC Quiz</h2>
      {questions.map((q, i) => (
        <QuizQuestion
          key={i}
          question={q}
          index={i}
          selected={answers[i]}
          onSelect={handleSelect}
        />
      ))}
      <button
        onClick={handleSubmit}
        style={{ marginTop: "20px", padding: "10px 20px" }}
      >
        Submit Quiz
      </button>
    </div>
  );
}

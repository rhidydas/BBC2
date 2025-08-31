
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

import LoginPage from "./pages/login";
import SignupPage from "./pages/signup";
import Dashboard from "./pages/dashboard";
import QuizPage from "./pages/quizpage";
import RecipePage from "./pages/recipepage";
import PostPage from "./pages/post";
import FeedbackPage from "./pages/feedback";
import ChallengePage from "./pages/chalengepage";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/recipes" element={<RecipePage />} />
        <Route path="/posts" element={<PostPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/challenges" element={<ChallengePage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/authcontext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: "10px", background: "#f2f2f2" }}>
      <Link to="/" style={{ margin: "0 10px" }}>Home</Link>

      {!user && (
        <>
          <Link to="/login" style={{ margin: "0 10px" }}>Login</Link>
          <Link to="/signup" style={{ margin: "0 10px" }}>Signup</Link>
        </>
      )}

      {user && (
        <>
          <Link to="/dashboard" style={{ margin: "0 10px" }}>Dashboard</Link>
          <Link to="/quiz" style={{ margin: "0 10px" }}>Quiz</Link>
          <Link to="/recipes" style={{ margin: "0 10px" }}>Recipes</Link>
          <Link to="/posts" style={{ margin: "0 10px" }}>Posts</Link>
          <Link to="/challenges" style={{ margin: "0 10px" }}>Challenges</Link>
          <Link to="/feedback" style={{ margin: "0 10px" }}>Feedback</Link>
          <button onClick={logout} style={{ marginLeft: "10px" }}>Logout</button>
        </>
      )}
    </nav>
  );
}

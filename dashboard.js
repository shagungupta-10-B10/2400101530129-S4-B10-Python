import React from "react";
import "./login.css";

function Dashboard({ setPage }) {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Dashboard</h2>

        <button onClick={() => setPage("toggle")}>Toggle</button>
        <button onClick={() => setPage("counter")}>Counter</button>
        <button onClick={() => setPage("palindrome")}>Palindrome</button>
        <button onClick={() => setPage("prime")}>Prime</button>
        <button onClick={() => setPage("armstrong")}>Armstrong</button>
      <button onClick={() => setPage("stopwatch")}>
  Stopwatch
</button>
        <button onClick={() => setPage("login")}>Logout</button>
        
      </div>
    </div>
  );
}

export default Dashboard;
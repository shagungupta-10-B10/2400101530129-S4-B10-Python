import React, { useState } from "react";
import "./login.css";

function Counter({ setPage }) {
  const [count, setCount] = useState(0);

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{count}</h2>

        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(count - 1)}>-</button>

        <button onClick={() => setPage("dashboard")}>Back</button>
      </div>
    </div>
  );
}

export default Counter;
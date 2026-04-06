import React, { useState } from "react";
import "./login.css";

function Toggle({ setPage }) {
  const [on, setOn] = useState(false);

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{on ? "ON" : "OFF"}</h2>

        <button onClick={() => setOn(!on)}>Toggle</button>
        <button onClick={() => setPage("dashboard")}>Back</button>
      </div>
    </div>
  );
}

export default Toggle;
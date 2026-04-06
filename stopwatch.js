import React, { useState, useRef } from "react";
import "./login.css";

function Stopwatch({ setPage }) {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  // ▶️ Start
  const start = () => {
    if (!isRunning) {
      setIsRunning(true);
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
  };

  // ⏸ Stop
  const stop = () => {
    setIsRunning(false);
    clearInterval(timerRef.current);
  };

  // 🔄 Reset
  const reset = () => {
    setIsRunning(false);
    clearInterval(timerRef.current);
    setTime(0);
  };

  // ⏱ Format Time
  const formatTime = () => {
    const hrs = String(Math.floor(time / 3600)).padStart(2, "0");
    const mins = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
    const secs = String(time % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Stopwatch ⏱</h2>

        <h1>{formatTime()}</h1>

        <button onClick={start}>Start</button>
        <button onClick={stop}>Stop</button>
        <button onClick={reset}>Reset</button>

        {/* 🔙 Back Button */}
        <button
          style={{ marginTop: "10px", background: "#871959" }}
          onClick={() => setPage("dashboard")}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default Stopwatch;
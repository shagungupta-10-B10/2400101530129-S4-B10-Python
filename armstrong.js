import React, { useState } from "react";
import "./login.css";

function Armstrong({ setPage }) {
  const [num, setNum] = useState("");
  const [res, setRes] = useState("");

  const check = () => {
    let n = num;
    let sum = 0;
    let len = n.length;

    for (let d of n) {
      sum += Math.pow(Number(d), len);
    }

    setRes(sum == num ? "Armstrong" : "Not Armstrong");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <input type="number" onChange={(e)=>setNum(e.target.value)} />
        <button onClick={check}>Check</button>
        <p>{res}</p>

        <button onClick={()=>setPage("dashboard")}>Back</button>
      </div>
    </div>
  );
}

export default Armstrong;
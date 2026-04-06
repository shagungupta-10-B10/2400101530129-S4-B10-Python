import React, { useState } from "react";
import "./login.css";

function Prime({ setPage }) {
  const [num, setNum] = useState("");
  const [res, setRes] = useState("");

  const check = () => {
    let n = Number(num);
    if (n < 2) return setRes("Not Prime");

    for (let i = 2; i < n; i++) {
      if (n % i === 0) return setRes("Not Prime");
    }

    setRes("Prime");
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

export default Prime;
import React, { useState } from "react";
import "./login.css";

function Palindrome({ setPage }) {
  const [text, setText] = useState("");
  const [res, setRes] = useState("");

  const check = () => {
    const rev = text.split("").reverse().join("");
    setRes(text === rev ? "Palindrome" : "Not Palindrome");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <input onChange={(e)=>setText(e.target.value)} />
        <button onClick={check}>Check</button>
        <p>{res}</p>

        <button onClick={()=>setPage("dashboard")}>Back</button>
      </div>
    </div>
  );
}

export default Palindrome;
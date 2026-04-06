import React, { useState } from "react";
import "./login.css";

function Registration({ setPage }) {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data.name || !data.email || !data.password || !data.confirm) {
      setError("All fields required");
      return;
    }

    if (data.password !== data.confirm) {
      setError("Passwords not match");
      return;
    }

    alert("Registered!");
    setPage("login");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Register</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
          <input placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
          <input type="password" placeholder="Password" onChange={(e)=>setData({...data,password:e.target.value})}/>
          <input type="password" placeholder="Confirm" onChange={(e)=>setData({...data,confirm:e.target.value})}/>

          <button type="submit">Register</button>
        </form>

        <p onClick={()=>setPage("login")} style={{cursor:"pointer"}}>
          Back to Login
        </p>
      </div>
    </div>
  );
}

export default Registration;
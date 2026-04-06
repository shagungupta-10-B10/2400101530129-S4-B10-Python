import React, { useState } from "react";
import Login from "./login";
import Registration from "./registration";
import Dashboard from "./dashboard";
import Toggle from "./toggle";
import Counter from "./counter";
import Palindrome from "./palindrome";
import Prime from "./prime";
import Armstrong from "./armstrong";
import Stopwatch from "./stopwatch"; // ✅ added
import "./login.css";

function App() {
  const [page, setPage] = useState("login");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : "light"}>

      {/* 🌙 THEME BUTTON */}
      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>

      {/* 🔥 PAGE ROUTING */}
      {page === "login" && <Login setPage={setPage} />}
      {page === "register" && <Registration setPage={setPage} />}
      {page === "dashboard" && <Dashboard setPage={setPage} />}
      {page === "toggle" && <Toggle setPage={setPage} />}
      {page === "counter" && <Counter setPage={setPage} />}
      {page === "palindrome" && <Palindrome setPage={setPage} />}
      {page === "prime" && <Prime setPage={setPage} />}
      {page === "armstrong" && <Armstrong setPage={setPage} />}
      
      {/* ✅ NEW ADDITION */}
      {page === "stopwatch" && <Stopwatch setPage={setPage} />}

    </div>
  );
}

export default App;
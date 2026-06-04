import React from "react";

export default function Navbar() {
  const handleLogout = () => {
    // simple logout demo: clear token storage
    localStorage.removeItem("authToken");
    alert("Logged out");
  };

  return (
    <header style={{ background: "#0b2545", color: "#fff", padding: 12 }}>
      <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <div style={{ fontWeight: 700 }}>StayHealthy</div>
        <a href="#home" style={{ color: "#fff" }}>
          Home
        </a>
        <a href="#appointments" style={{ color: "#fff" }}>
          Appointments
        </a>
        <a href="#signup" style={{ color: "#fff" }}>
          Sign Up
        </a>
        <a href="#login" style={{ color: "#fff" }}>
          Login
        </a>
        <div style={{ marginLeft: "auto" }}>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>
    </header>
  );
}

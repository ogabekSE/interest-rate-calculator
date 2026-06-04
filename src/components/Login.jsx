import React, { useState } from "react";

export default function Login({ onNotify }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (json.token) localStorage.setItem("authToken", json.token);
      onNotify && onNotify("Login attempted");
      console.log("login", json);
    } catch (err) {
      console.error(err);
      onNotify && onNotify("Login failed");
    }
  };

  return (
    <section className="card" id="login">
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        <label>Password</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
        <button type="submit">Login</button>
      </form>
    </section>
  );
}

import React, { useState } from "react";

export default function SignUp({ onNotify }) {
  const [form, setForm] = useState({
    role: "patient",
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      onNotify && onNotify("Registration submitted");
      console.log("register", json);
    } catch (err) {
      console.error(err);
      onNotify && onNotify("Registration failed");
    }
  };

  return (
    <section className="card" id="signup">
      <h3>Sign Up</h3>
      <form onSubmit={handleSubmit}>
        <label>Role</label>
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />
        <label>Password</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
        <button type="submit">Register</button>
      </form>
    </section>
  );
}

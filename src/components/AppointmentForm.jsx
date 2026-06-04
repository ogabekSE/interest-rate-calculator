import React, { useState } from "react";

export default function AppointmentForm() {
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "" });
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment: " + JSON.stringify(form));
  };

  return (
    <section className="card">
      <h3>Book Appointment</h3>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />
        <label>Date</label>
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
        />
        <label>Time</label>
        <input
          name="time"
          type="time"
          value={form.time}
          onChange={handleChange}
        />
        <button type="submit">Book</button>
      </form>
    </section>
  );
}

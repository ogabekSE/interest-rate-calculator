import React, { useState } from "react";

export default function AppointmentFormIC() {
  const [form, setForm] = useState({ name: "", phone: "" });
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("IC appointment submitted: " + JSON.stringify(form));
  };

  return (
    <section className="card">
      <h3>Instant Contact Appointment</h3>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

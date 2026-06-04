import React, { useState } from "react";

export default function GiveReviews() {
  const [form, setForm] = useState({ rating: 5, comment: "" });
  const [disabled, setDisabled] = useState(false);
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    // pretend post
    setDisabled(true);
  };

  return (
    <section className="card">
      <h3>Give Reviews</h3>
      <form onSubmit={handleSubmit}>
        <label>Rating</label>
        <select
          name="rating"
          value={form.rating}
          onChange={handleChange}
          disabled={disabled}
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <label>Comment</label>
        <textarea
          name="comment"
          value={form.comment}
          onChange={handleChange}
          disabled={disabled}
        />
        <button type="submit" disabled={disabled}>
          {disabled ? "Submitted" : "Submit Review"}
        </button>
      </form>
    </section>
  );
}

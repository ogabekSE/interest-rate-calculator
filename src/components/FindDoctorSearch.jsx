import React, { useState } from "react";

export default function FindDoctorSearch() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const handleSearch = async (e) => {
    e.preventDefault();
    // demo: pretend to call search API
    setResults([{ id: 1, name: "Dr. A", specialty: "General" }]);
  };

  return (
    <section className="card" id="appointments">
      <h3>Find Doctor</h3>
      <form onSubmit={handleSearch}>
        <input
          placeholder="Search doctors by name or specialty"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
      <ul>
        {results.map((r) => (
          <li key={r.id}>
            {r.name} — {r.specialty}
          </li>
        ))}
      </ul>
    </section>
  );
}

import React, { useState } from "react";

export default function DoctorCard() {
  const [appointments, setAppointments] = useState([
    { id: 1, patient: "Sam", time: "2026-06-05 10:00" },
  ]);
  const cancel = (id) => {
    // cancel appointment logic
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <section className="card">
      <h3>Doctor Card</h3>
      <div>Dr. Example — Card</div>
      <h4>Appointments</h4>
      <ul>
        {appointments.map((a) => (
          <li key={a.id}>
            {a.patient} — {a.time}{" "}
            <button onClick={() => cancel(a.id)}>Cancel</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

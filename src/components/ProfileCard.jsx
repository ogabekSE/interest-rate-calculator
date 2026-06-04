import React, { useState } from "react";

export default function ProfileCard() {
  const [profile, setProfile] = useState({
    name: "Jane Doe",
    email: "jane@example.com",
    phone: "",
  });
  const [editing, setEditing] = useState(false);
  const handleChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });
  const save = (e) => {
    e.preventDefault();
    setEditing(false);
  };

  return (
    <section className="card">
      <h3>Profile</h3>
      {!editing ? (
        <div>
          <div>
            <strong>{profile.name}</strong>
          </div>
          <div>{profile.email}</div>
          <div>{profile.phone}</div>
          <button onClick={() => setEditing(true)}>Edit</button>
        </div>
      ) : (
        <form onSubmit={save}>
          <label>Name</label>
          <input name="name" value={profile.name} onChange={handleChange} />
          <label>Email</label>
          <input name="email" value={profile.email} onChange={handleChange} />
          <label>Phone</label>
          <input name="phone" value={profile.phone} onChange={handleChange} />
          <button type="submit">Save</button>
        </form>
      )}
    </section>
  );
}

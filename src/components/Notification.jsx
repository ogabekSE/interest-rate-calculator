import React from "react";

export default function Notification({ message, onClose }) {
  if (!message) return null;
  return (
    <div
      style={{
        position: "fixed",
        right: 20,
        top: 20,
        background: "#0b2545",
        color: "#fff",
        padding: 12,
        borderRadius: 6,
      }}
    >
      <div>{message}</div>
      <button onClick={onClose} style={{ marginTop: 8 }}>
        Close
      </button>
    </div>
  );
}

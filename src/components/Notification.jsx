
import React from "react";

function Notification({ message, type = "success", onClose }) {
  if (!message) return null;

  return (
    <div className={`notification ${type}`} role="alert">
      <span>{message}</span>
      <button onClick={onClose} aria-label="Close notification">
        ×
      </button>
    </div>
  );
}

export default Notification;

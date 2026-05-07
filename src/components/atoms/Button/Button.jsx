import React from "react";

export default function Button({ label, onClick, disabled, variant = "default" }) {
  const colors = {
    default: "#6c757d",   // gray
    primary: "#007bff",   // blue
    secondary: "#6c757d", // darker gray
    warning: "#ffc107",   // yellow
    danger: "#dc3545",    // red
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "8px 16px",
        backgroundColor: disabled ? "#ccc" : colors[variant],
        color: "#fff",
        border: "none",
        borderRadius: "4px",
        cursor: disabled ? "not-allowed" : "pointer",
      }}
    >
      {label}
    </button>
  );
}

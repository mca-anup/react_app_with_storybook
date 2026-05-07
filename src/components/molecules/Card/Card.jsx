import React from "react";

export default function Card({ title, description, image, highlight }) {
  return (
    <div
      style={{
        border: highlight ? "2px solid blue" : "1px solid gray",
        borderRadius: "8px",
        padding: "16px",
        maxWidth: "250px",
      }}
    >
      {image && <img src={image} alt={title} style={{ width: "100%" }} />}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

import React from "react";
import Button from "../../atoms/Button/Button"; // adjust path as needed

export default function Header({ logo, title, links = [], onLogin }) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 24px",
        backgroundColor: "#f8f9fa",
        borderBottom: "1px solid #ddd",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        {logo && (
          <img
            src={logo}
            alt="Logo"
            style={{ height: "40px", marginRight: "12px" }}
          />
        )}
        <h2 style={{ margin: 0 }}>{title}</h2>
      </div>
      <nav style={{ display: "flex", alignItems: "center" }}>
        <ul
          style={{
            display: "flex",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {links.map((link, index) => (
            <li key={index} style={{ marginLeft: "16px" }}>
              <a
                href={link.href}
                style={{
                  textDecoration: "none",
                  color: "#007bff",
                  fontWeight: "500",
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div style={{ marginLeft: "24px" }}>
          <Button label="Login" onClick={onLogin} />
        </div>
      </nav>
    </header>
  );
}

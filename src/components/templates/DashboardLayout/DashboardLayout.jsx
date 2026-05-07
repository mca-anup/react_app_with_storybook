import React from "react";
import Header from "../../organisms/Header/Header";

export default function DashboardLayout({ children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header
        logo="https://via.placeholder.com/80x40"
        title="Dashboard"
        links={[
          { label: "Home", href: "#" },
          { label: "Profile", href: "#" },
          { label: "Settings", href: "#" },
        ]}
        onLogin={() => alert("Login clicked")}
      />

      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        <aside
          style={{
            width: "200px",
            backgroundColor: "#f1f3f5",
            borderRight: "1px solid #ddd",
            padding: "16px",
          }}
        >
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li><a href="#">Overview</a></li>
            <li><a href="#">Reports</a></li>
            <li><a href="#">Analytics</a></li>
          </ul>
        </aside>

        {/* Main content area */}
        <main style={{ flex: 1, padding: "24px" }}>
          {children}
        </main>
      </div>
    </div>
  );
}

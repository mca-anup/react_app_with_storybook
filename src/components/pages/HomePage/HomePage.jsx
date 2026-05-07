import React from "react";
import Header from "../../organisms/Header/Header";
import Card from "../../molecules/Card/Card";

export default function HomePage() {
  return (
    <div>
      <Header
        logo="https://via.placeholder.com/80x40"
        title="My App"
        links={[
          { label: "Home", href: "#" },
          { label: "About", href: "#" },
          { label: "Contact", href: "#" },
        ]}
        onLogin={() => alert("Login clicked")}
      />

      <main style={{ padding: "24px", display: "flex", gap: "16px" }}>
        <Card
          title="Welcome"
          description="This is the homepage of your app."
          image="https://via.placeholder.com/250x150"
        />
        <Card
          title="Features"
          description="Explore the features of your application."
          image="https://via.placeholder.com/250x150"
          highlight
        />
        <Card
          title="Get Started"
          description="Click here to begin your journey."
          image="https://via.placeholder.com/250x150"
        />
      </main>
    </div>
  );
}

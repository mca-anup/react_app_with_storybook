import React, { useState } from "react";
import Header from "../organisms/Header/Header";
import Input from "../atoms/Input/Input";
import Button from "../atoms/Button/Button";

export default function RegistrationPage({
  initialValues = { name: "", email: "", password: "" },
  showErrors = false,
  submitted = false,
}) {
  const [form, setForm] = useState(initialValues);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered: ${form.name}, ${form.email}`);
  };

  return (
    <div>
      <Header title="Register" links={[{ label: "Home", href: "#" }]} />
      <main style={{ padding: "24px", maxWidth: "400px", margin: "0 auto" }}>
        {submitted ? (
          <p style={{ color: "green" }}>Registration successful!</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <Input
              placeholder="Name"
              value={form.name}
              onChange={handleChange("name")}
            />
            {showErrors && !form.name && (
              <p style={{ color: "red" }}>Name is required</p>
            )}
            <br />
            <Input
              placeholder="Email"
              value={form.email}
              onChange={handleChange("email")}
            />
            {showErrors && !form.email && (
              <p style={{ color: "red" }}>Email is required</p>
            )}
            <br />
            <Input
              placeholder="Password"
              value={form.password}
              onChange={handleChange("password")}
            />
            {showErrors && !form.password && (
              <p style={{ color: "red" }}>Password is required</p>
            )}
            <br />
            <Button label="Register" variant="primary" />
          </form>
        )}
      </main>
    </div>
  );
}

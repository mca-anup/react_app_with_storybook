import React from "react";

// Functional Component
function Hello() {
  return (
    <div>
      <h2>Hello Functional Component</h2>
      <p>This is a simple message inside a paragraph.</p>
      <h3>This is a subtitle</h3>
      <button>Click Me</button>

      {/* Render another component inside Hello */}
      <AnotherComponent />
    </div>
  );
}

// Another Component
function AnotherComponent() {
  return <p>I am rendered inside Hello Component!</p>;
}

export default Hello;

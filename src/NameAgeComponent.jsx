import React, { useState, useEffect } from "react";

function NameAgeComponent() {
  const [name, setMyName] = useState("Alice");
  const [age, setMyAge] = useState(25);

  useEffect(() => {
    console.log("Name changed:", name);
  }, [name]); // runs only when 'name' changes

  return (
    <div>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <button onClick={() => setMyName("Bob")}>Change Name</button>
      <button onClick={() => setMyAge(age + 1)}>Increase Age</button>
    </div>
  );
}

export default NameAgeComponent;

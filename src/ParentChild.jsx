import React from "react";
import Child from "./Child";

function Parent() {
  const name = "Alice";
  const age = 25;

  return (
    <div>
      <h2>Parent Component</h2>
      <Child name={name} age={age} />
    </div>
  );
}

export default Parent;

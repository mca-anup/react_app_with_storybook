import React, { useState } from "react";

function Counter() {
  // Declare state variable 'count' with initial value 0
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Counter Example</h2>
      <p>Count: {count}</p>

      {/* Increment button */}
      <button onClick={() => setCount(count + 1)}>+</button>

      {/* Decrement button */}
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}

export default Counter;

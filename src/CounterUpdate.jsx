import React, { useState, useEffect } from "react";

function CounterUpdate() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Counter updated:", count);
  }); // no dependency array → runs on every update

  return (
    <div>
      <p>Count: {count}</p>
      <button className="btn btn-sm btn-danger" onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export default CounterUpdate;

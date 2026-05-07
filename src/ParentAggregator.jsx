import React, { useState } from "react";
import ChildA from "./ChildA";
import ChildB from "./ChildB";

function ParentAggregator() {
  const [messages, setANUMessages] = useState({ a: "", b: "" });

  // Callback to receive messages from children
  const handleMessage = (child, msg) => {
    setANUMessages((prev) => ({ ...prev, [child]: msg }));
  };

  return (
    <div>
      <h2>Parent Aggregator</h2>
      
      <ChildA sendMessage={(msg) => handleMessage("a", msg)} />
      <ChildB sendMessage={(msg) => handleMessage("b", msg)} />

      <div style={{ marginTop: "10px" }}>
        <p>Message from ChildA: {messages.a}</p>
        <p>Message from ChildB: {messages.b}</p>
      </div>
    </div>
  );
}

export default ParentAggregator;

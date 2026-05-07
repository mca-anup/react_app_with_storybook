import React from "react";

function ChildA({ sendMessage }) {
  return (
    <div>
      <button className="btn btn-sm btn-info" onClick={() => sendMessage("Hello from ChildA!")}>
        Send from ChildA
      </button>
    </div>
  );
}

export default ChildA;

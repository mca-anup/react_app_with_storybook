import React from "react";

function ChildB({ sendMessage }) {
  return (
    <div>
      <button className="btn btn-sm btn-info" onClick={() => sendMessage("Hi from ChildB!")}>
        Send from ChildB
      </button>
    </div>
  );
}

export default ChildB;

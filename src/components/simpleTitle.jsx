import React, { useState } from "react";

// A component that uses props
function SimpleTitle({ showTitle, title }) {
    return (
        <div>
            {showTitle && <h1>{title}</h1>}
        </div>
    );
}

// A stateful component
function StatefulExample() {
    const [count, setCount] = useState(0); // state holds changeable data

    return (
        <div>
            <p>Current count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    );
}

export { SimpleTitle, StatefulExample };

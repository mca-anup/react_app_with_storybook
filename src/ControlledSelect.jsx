import React, { useState } from "react";

function ControlledSelect() {
    // State to hold the selected value
    const [framework, setFramework] = useState("React");

    // Handle change event
    const handleChange = (event) => {
        setFramework(event.target.value);
    };

    return (
        <div>
            <h2>Controlled Select Dropdown</h2>

            {/* Controlled select element */}
            <select value={framework} onChange={handleChange}>
                <option value="React">React</option>
                <option value="Vue">Vue</option>
                <option value="Angular">Angular</option>
            </select>

            {/* Display selected value */}
            <p>Selected Framework: {framework}</p>
        </div>
    );
}

export default ControlledSelect;

import React, { useState } from "react";

function AcceptTerms() {
    const [accepted, setAccepted] = useState(false);

    const handleSubmit = () => {
        if (accepted) {
            alert("Terms accepted!");
        } else {
            alert("You must accept the terms first.");
        }
    };

    return (
        <div>
            <h2>Terms & Conditions</h2>
            <label>
                <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(e) => setAccepted(e.target.checked)}
                />
                Accept Terms
            </label>
            <br />
            <button className="btn btn-sm btn-secondary" onClick={handleSubmit}>Submit</button>
        </div>
    );
}

export default AcceptTerms;

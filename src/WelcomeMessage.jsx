import React, { useEffect, useState } from "react";

function WelcomeMessage() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMessage("Welcome to the app!");
    }, 5000);
  }, []); // empty dependency array → runs only once

  return <h2>{message}</h2>;
}

export default WelcomeMessage;

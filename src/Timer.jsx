import React, { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup when component unmounts
    return () => {
      clearInterval(interval);
      console.log("Timer stopped");
    };
  }, []);

  return <p>Timer: {seconds} seconds</p>;
}

export default Timer;

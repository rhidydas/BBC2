import React, { useState, useEffect } from "react";

export default function BbcTimer({ minutes = 0, seconds = 0 }) {
  const [time, setTime] = useState(minutes * 60 + seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running && time > 0) {
      interval = setInterval(() => setTime((t) => t - 1), 1000);
    } else if (time === 0) {
      setRunning(false);
      alert("Timer finished!");
    }
    return () => clearInterval(interval);
  }, [running, time]);

  const displayMinutes = Math.floor(time / 60);
  const displaySeconds = time % 60;

  return (
    <div>
      <span>{displayMinutes}:{displaySeconds < 10 ? "0" : ""}{displaySeconds}</span>
      <button onClick={() => setRunning(!running)} style={{ marginLeft: "10px" }}>
        {running ? "Pause" : "Start"}
      </button>
      <button onClick={() => setTime(minutes * 60 + seconds)} style={{ marginLeft: "5px" }}>
        Reset
      </button>
    </div>
  );
}

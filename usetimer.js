
import { useState, useEffect } from "react";

export const useTimer = (initialSeconds = 0) => {
  const [time, setTime] = useState(initialSeconds);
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

  const start = () => setRunning(true);
  const pause = () => setRunning(false);
  const reset = (seconds = initialSeconds) => {
    setTime(seconds);
    setRunning(false);
  };

  return { time, running, start, pause, reset };
};

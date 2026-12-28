import { useEffect } from "react";
import { useState, useRef } from "react";
import "./CountdownStopwatch.css";

export default function CountdownStopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [lamp, setLamp] = useState([]);

  const timeRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeRef.current) {
        clearInterval(timeRef.current);
      }
    };
  }, []);

  function startTimer() {
    if (timeRef.current !== null) return;
    if (isRunning) return;
    timeRef.current = setInterval(() => {
      console.log("timer is running");
      setTime((prev) => prev + 1);
    }, 1000);
    setIsRunning(true);
  }

  function pauseTimer() {
    clearInterval(timeRef.current);
    timeRef.current = null;
    setIsRunning(false);
  }

  function resetTimer() {
    clearInterval(timeRef.current);
    timeRef.current = null;
    setTime(0);
    setIsRunning(false);
  }

  function stopTimer() {
    pauseTimer();
  }

  function laps(time) {
    setLamp((prev) => [...prev, time + "lamp"]);
  }
  console.log(lamp);

  return (
    <div className="cs-wrapper">
      <div className="cs-container">
        {/* Tab Toggle */}
        <div className="cs-tabs">
          <button className="cs-tab active">Countdown</button>
        </div>

        {/* Time Display */}
        <div className="cs-display">
          <div className="cs-time running">{time}</div>
        </div>

        {/* Controls */}
        <div className="cs-controls">
          <button className="cs-btn start" onClick={() => startTimer()}>
            Start
          </button>
          <button className="cs-btn pause" onClick={() => pauseTimer()}>
            Pause
          </button>
          <button
            className="cs-btn resume"
            onClick={() => {
              if (time == 0) {
                return;
              } else {
                startTimer();
              }
            }}
          >
            Resume
          </button>
          <button
            className="cs-btn reset"
            onClick={() => {
              resetTimer();
            }}
          >
            Reset
          </button>
          <button className="cs-btn stop" onClick={() => stopTimer()}>
            Stop
          </button>
          <button className="cs-btn stop" onClick={() => laps(time)}>
            Lapm
          </button>
        </div>
        <div>
          {lamp.map((item, index) => {
            return <li key={index}>{item}</li>;
          })}
        </div>
      </div>
    </div>
  );
}

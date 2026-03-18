import { useEffect, useState, useRef } from "react";
import "./timer.css";

export function Timer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState("Get Started !");
  const intervalRef = useRef(null);

  const timerMinutes = minutes < 10 ? `0${minutes}` : minutes;
  const timerSeconds = seconds < 10 ? `0${seconds}` : seconds;

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSeconds((prevSeconds) => {
        if (prevSeconds === 0) {
          setMinutes((prevMinutes) => {
            if (prevMinutes !== 0) {
              return prevMinutes - 1;
            } else {
              setIsRunning(false);
              setMessage("Time's Up !");
              return 0;
            }
          });
          return prevSeconds === 0 && minutes !== 0 ? 59 : 0;
        }
        return prevSeconds - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, minutes]);

  function startTime() {
    setMinutes(24);
    setSeconds(59);
    setIsRunning(true);
    setMessage("There you go !");
  }

  function resetTime() {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setMinutes(25);
    setSeconds(0);
    setMessage("Get Started !");
  }

  return (
    <div className="timer-container">
      <div className="message">{message}</div>
      <div className="timer">
        <span>{timerMinutes}</span>
        <span>:</span>
        <span>{timerSeconds}</span>
      </div>
      <div className="button-container">
        <button className="start-btn" onClick={startTime}>Start</button>
        <button className="reset-btn" onClick={resetTime}>Reset</button>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import "./NotificationSystem.css";

export default function NotificationSystem() {
  const [count, setCount] = useState(0);
  const [state, setState] = useState(false);

  useEffect(() => {
    if (!state) return;
    const timerId = setTimeout(() => {
      setState(false);
    }, 8000);

    return () => clearTimeout(timerId);
  }, [state]);

  return (
    <>
      <div className="notif-wrapper">
        {state ? (
          <>
            <div className="notif-card">
              <span className="notif-card-icon">🔔</span>
              <div className="notif-card-body">
                <h1>Notification</h1>
                <p>You have {count} new message</p>
              </div>
            </div>
          </>
        ) : (
          ""
        )}
        <button
          className="notif-toggle-btn"
          onClick={() => {
            if (state) {
              setState(false);
            } else {
              setState(true);
              setCount((prev) => prev + 1);
            }
          }}
        >
          {state ? "Dismiss" : "Show Notification"}
        </button>
      </div>
    </>
  );
}

import { useState } from "react";
import NotificationSystem from "./projects/NotificationSystem";
import CountdownStopwatch from "./projects/CountdownStopwatch";
import ProductionSearch from "./projects/ProductionSearch";
import KeyboardShortcuts from "./projects/KeyboardShortcuts";
import AutoSaveEditor from "./projects/AutoSaveEditor";
import "./App.css";

const projects = [
  {
    id: 1,
    title: "Notification System",
    tags: "setTimeout · cleanup · useEffect · lifecycle",
    component: NotificationSystem,
  },
  {
    id: 2,
    title: "Countdown & Stopwatch",
    tags: "setInterval · state updates · functional updates",
    component: CountdownStopwatch,
  },
  {
    id: 3,
    title: "Production Search",
    tags: "Debounce · API · cancellation · stale values · race conditions",
    component: ProductionSearch,
  },
  {
    id: 4,
    title: "Keyboard Shortcuts",
    tags: "Event listeners · cleanup · refs · stale closures",
    component: KeyboardShortcuts,
  },
  {
    id: 5,
    title: "Auto-save Editor",
    tags: "Debouncing · async requests · race conditions · error handling",
    component: AutoSaveEditor,
  },
];

export default function App() {
  const [active, setActive] = useState(1);
  const current = projects.find((p) => p.id === active);
  const ActiveComponent = current.component;

  return (
    <div className="lab-layout">
      <aside className="sidebar">
        <div className="lab-title">
          <span className="lab-icon">⚗️</span>
          <div>
            <p className="lab-label">React Practical</p>
            <p className="lab-label bold">Engineering Lab</p>
          </div>
        </div>
        <nav>
          {projects.map((p) => (
            <button
              key={p.id}
              className={`nav-item ${active === p.id ? "active" : ""}`}
              onClick={() => setActive(p.id)}
            >
              <span className="nav-num">Project {p.id}</span>
              <span className="nav-title">{p.title}</span>
              <span className="nav-tags">{p.tags}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="lab-main">
        <div className="project-header">
          <span className="project-badge">Project {current.id}</span>
          <h1>{current.title}</h1>
          <p className="project-tags">{current.tags}</p>
        </div>
        <div className="project-body">
          <ActiveComponent />
        </div>
      </main>
    </div>
  );
}

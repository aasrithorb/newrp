import { MotionStudy, storyStudies } from "./MotionStudy.jsx";
import { useEffect, useRef, useState } from "react";
import { Hooks } from "./Hooks.jsx";

const stories = {
  enterprise: ["Workspace", "Training", "Deployment"],
  about: ["Examples", "Fine-tuning", "Evaluation"],
  cases: ["Example input", "Target output", "Holdout check"],
  pricing: ["GPU count", "Elapsed hours", "Cost estimate"],
  contact: ["Describe your task", "Share an example", "Talk through the fit"],
  events: ["Pick a date", "Bring a question", "Meet the team"],
  booking: ["Choose a slot", "Add your details", "Join the call"],
  guides: ["Prepare your data", "Review the package", "Compare results"],
  studio: ["Choose a model", "Validate output", "Inspect the trace"],
  deployment: ["Register a version", "Review the evidence", "Test the endpoint"],
  evaluation: ["Hold out examples", "Run both models", "Review differences"],
};

const glyphs = ["tiles", "wave", "target"];

export function MotionPanel({ story, label, steps = stories[story], className = "", study = storyStudies[story] }) {
  const panel = useRef(null);
  const inView = Hooks.useInView(panel, { once: false, threshold: 0.25, rootMargin: "0px" });
  const reduced = Hooks.useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = inView && !reduced && !paused;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(step => (step + 1) % steps.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  return <figure ref={panel} className={`hypr-motion-panel ${className}`} data-story={story} data-playing={playing}>
    <figcaption>
      <span>{label}</span>
      {!reduced && <button type="button" className="hypr-motion-toggle" onClick={() => setPaused(value => !value)}>
        {paused ? "Play animation" : "Pause animation"}
      </button>}
    </figcaption>
    {study && <MotionStudy name={study} />}
    <ol className="hypr-motion-track">
      {steps.map((step, index) => <li key={step}>
        <button type="button" className="hypr-motion-step" aria-pressed={active === index} onClick={() => {
          setActive(index);
          setPaused(true);
        }}>
          <span className={`hypr-motion-glyph is-${glyphs[index % glyphs.length]}`} aria-hidden="true">
            <i /><i /><i />
          </span>
          <span>{step}</span>
        </button>
      </li>)}
    </ol>
  </figure>;
}

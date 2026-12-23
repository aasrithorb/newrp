import { useRef, useState } from "react";
import { Hooks } from "./Hooks.jsx";

const counts = { load: 12, relay: 5, layers: 4, sweep: 15, trace: 7, pulse: 4, compare: 6, buffer: 10 };
const profile = [28, 42, 56, 38, 66, 84, 61, 48, 75, 62, 46, 28, 57, 38, 64];

export const storyStudies = {
  enterprise: "relay",
  about: "layers",
  cases: "compare",
  pricing: "load",
  contact: "pulse",
  events: "trace",
  booking: "sweep",
  guides: "buffer",
  studio: "trace",
  deployment: "relay",
  evaluation: "compare",
};

export function MotionStudy({ name }) {
  return <div className={`hypr-study is-${name}`} aria-hidden="true" data-study={name}>
    {Array.from({ length: counts[name] }, (_, index) => (
      <i key={index} style={{
        "--i": index,
        "--level": profile[index] + "%",
      }} />
    ))}
  </div>;
}

export function StandaloneMotionStudy() {
  const ref = useRef(null);
  const visible = Hooks.useInView(ref, { once: false, threshold: 0.25, rootMargin: "0px" });
  const reduced = Hooks.useReducedMotion();
  const [paused, setPaused] = useState(false);

  return <figure ref={ref} className="hypr-home-study" data-playing={visible && !paused && !reduced}>
    <figcaption>
      <span>From approved examples to a training batch</span>
      {!reduced && <button className="hypr-motion-toggle" type="button" onClick={() => setPaused(value => !value)}>
        {paused ? "Play animation" : "Pause animation"}
      </button>}
    </figcaption>
    <MotionStudy name="buffer" />
  </figure>;
}

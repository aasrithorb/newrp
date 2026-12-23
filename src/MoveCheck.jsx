import * as React from "react";
import { URLs } from "./URLs.jsx";
export let MoveCheck;
var o = {
  default: {
    check: "_4dGroG_check",
    timeline: "_4dGroG_timeline",
  },
};
let s = [
  [
    "Running through Fluid in my cloud",
    "Preview a move",
    "Check for a safe pause point and a compatible destination. Preview offers before moving a running job.",
    "#move",
  ],
  [
    "Suspended in my cloud",
    "Resume the saved job",
    "Check the checkpoint expiry and remaining budget. Select the destination with fluid resume JOB --on 'SPEC'. A successful resume starts paid compute.",
    URLs.X + "/docs/moves/suspend-and-resume",
  ],
  [
    "Prepaid Fluid Compute",
    "Keep the selected chip",
    "Fluid manages placement. You can suspend and resume on the selected chip. To change GPU size, save your model and submit a new job.",
    URLs.X + "/docs/getting-started/fluid-credit",
  ],
  [
    "Started outside Fluid",
    "Move an application checkpoint",
    "Save the model, optimizer and training position in a file you can access on the destination. Start the new process from that file.",
    "/guides/resume-pytorch-training-checkpoint",
  ],
  [
    "Machine already lost",
    "Find the last good checkpoint",
    "Check job events for a successful save. A lost machine cannot supply new state. If no Fluid checkpoint exists, use a durable application checkpoint or rerun the job.",
    URLs.X + "/docs/moves/spot-and-checkpoints",
  ],
];
MoveCheck = {
  MoveCheck: function () {
    let [e, i] = React.useState(0),
      [, a, r, c] = s[e];
    return (
      <section className={o.default.check} aria-label="Choose a migration method">
        <label htmlFor="job-state">{"How is your Python job running?"}</label>
        <select id="job-state" value={e} onChange={(e) => i(Number(e.target.value))}>
          {s.map(([e], n) => (
            <option key={e} value={n}>
              {e}
            </option>
          ))}
        </select>
        <div role="status">
          <strong>{a}</strong>
          <p>{r}</p>
          <a href={c}>{"See the steps"}</a>
        </div>
        <noscript>
          {
            "Prepaid Fluid Compute manages placement for you. For an existing suspended job, resume from a saved checkpoint."
          }
        </noscript>
      </section>
    );
  },
};

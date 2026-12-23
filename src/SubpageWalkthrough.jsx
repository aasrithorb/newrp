import { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";

const tour = (anchor, title, explanation, steps, theme = "process") => ({ anchor, title, explanation, steps, theme });

const pages = {
  "/pricing": tour(".hp-pr-hero", "What are you paying for?", "A GPU is the part of a rented computer that does most of the model training. Start with a small example and see how a longer run or a second run changes the bill.", [
    ["Pick a machine", "How much fits", "More memory makes room for bigger models and examples."],
    ["Estimate the time", "1 GPU × 1 hour", "This is one hour of work on one rented chip."],
    ["Check the price", "1 hour × $0.59 = $0.59", "This example uses the T4 reference rate and excludes other fees."],
  ], "budget"),
  "/enterprise": tour(".hypr-enterprise-intro", "See what your team would approve", "A plant quality team can turn inspection notes into defect records with a review at each step. The project keeps the evidence with the decision.", [
    ["Data", "Inspection logs, version 3", "Check who supplied the examples and which production batches are reserved for testing."],
    ["Training", "Recipe and budget reviewed", "Check the model, the settings, and the proposed spend before a run."],
    ["Release", "Approved model version", "Check missed critical defects against a baseline before connecting the endpoint."],
  ], "evidence"),
  "/cases": tour(".hypr-cases-intro", "Follow a real-world example", "Inspection notes can hide important numbers in free text. The task is to return fields a quality engineer can check against the source.", [
    ["Input", "Part V217 · bore +0.18 mm", "Start with what the inspector actually wrote."],
    ["Output", "Part V217 · defect DIM-07", "Teach the format and preserve the unit. Leave missing fields blank."],
    ["Check", "Test on a different batch", "Measure missing or wrong fields, including critical defects."],
  ], "record"),
  "/about": tour(".hp-split.is-flowtop", "What Hyperparameter helps you do", "Bring one task that your team repeats. Use your own examples to define a good answer, then test whether a smaller model can deliver it consistently.", [
    ["Define", "One repeatable task", "Describe what goes in and what a useful answer looks like."],
    ["Teach", "Reviewed examples", "Use examples your team can stand behind."],
    ["Test", "Compare on new cases", "Keep a set of examples out of training and compare the results."],
  ]),
  "/contact": tour(".hp-meet-who", "What to tell us", "You can start with one example of the work you want to improve. There’s no need to know how much compute it takes.", [
    ["Task", "Read a maintenance report", "Tell us what someone does with that report today."],
    ["Example", "Asset ID · fault · time", "Show what the result should contain. Use a sample you can share."],
    ["Outcome", "Fewer manual checks", "Tell us what you would measure to decide whether it helped."],
  ], "record"),
  "/events": tour(".hp-ev-page", "Get a walkthrough", "Public dates appear on this page. If you want to see how a workflow could work for your team, you can book a separate call.", [
    ["Pick a topic", "Data, training, or deployment", "Choose the part of the workflow you want to understand."],
    ["Bring a question", "One practical example", "Use an example your team is comfortable sharing."],
    ["Meet", "30-minute walkthrough", "The booking link opens the scheduling service."],
  ]),
  "/meet": tour(".hp-meet-who", "What happens on the call?", "We’ll start with your task and look at whether it’s a good candidate for a smaller model.", [
    ["Describe", "What should the model do?", "Bring one example you can share."],
    ["Measure", "What would count as better?", "Discuss quality, time spent reviewing, and budget."],
    ["Plan", "What to try first", "Identify the smallest test that could answer your question."],
  ]),
  "/guides/model-workflows": tour(".hp-guide-intro", "See Studio in action", "Build a workflow around the model your team reviewed. Try an example, check how the answer was produced, and save a revision.", [
    ["Enter an example", "Pump 4 reported fault E17", "Give the workflow an input that represents the work it should do."],
    ["Preview the result", "Equipment: Pump 4 · Fault: E17", "Check the returned fields and validation before connecting an application."],
    ["Inspect the trace", "Input → Model → Validation", "See which step returned the result and where a correction is needed."],
  ], "record"),
};

const guideSteps = {
  "a100-vs-h100-training-cost": ["Estimate time", "Compare the full run", "Set a budget limit"],
  "cloud-gpu-cli": ["Choose a test request", "Check the returned fields", "Handle incomplete answers"],
  "cloud-gpu-price-comparison": ["Choose a matching GPU", "Enter time and price", "Compare the full run"],
  "coding-agent-gpu-jobs": ["Describe the task", "Show a good answer", "Write a test"],
  "cerebellum-cloud": ["Export the reviewed adapter", "Approve the remote endpoint", "Test before changing traffic"],
  "gpu-migration-benchmarks": ["Keep examples aside", "Run both models", "Review disagreements"],
  "l4-vs-l40s-vs-a100": ["Confirm the model fits", "Try a small run", "Compare time and spend"],
  "llm-gpu-memory-calculator": ["Choose the training examples", "Check duplicates and gaps", "Approve the split"],
  "move-python-job-between-clouds": ["Pick an approved version", "Test the endpoint", "Connect your application"],
  "pytorch-cuda-out-of-memory": ["Identify what changed", "Inspect the new version", "Request the right approval"],
  "resume-pytorch-training-checkpoint": ["Verify the run output", "Register the adapter", "Link evaluation to the release"],
  "spot-gpu-cost-calculator": ["Pick the workspace", "Check reviewer access", "Review available credit"],
};
const fallbackGuide = ["Choose a starting point", "Follow a worked example", "Check the result"];

function contentFor(path) {
  if (path === "/") return null;
  if (path === "/chat" || path === "/intro") return pages["/meet"];
  if (path === "/guides/fluid-vs-modal") return pages["/guides/model-workflows"];
  if (pages[path]) return pages[path];
  if (path.startsWith("/legal/")) {
    const policy = path.slice("/legal/".length);
    const labels = {
      privacy: ["What Orb handles", "Who receives data", "How to make a request"],
      terms: ["Using the service", "Your data and outputs", "Notices and disputes"],
      cookies: ["Browser preferences", "Product sign-in", "Changing your choice"],
      "billing-refunds": ["Estimate", "Reserved credit", "Final charge or refund"],
      "acceptable-use": ["What is covered", "What is restricted", "Reporting a concern"],
      "ai-use": ["Understand model limits", "Check important results", "Decide how to use outputs"],
    }[policy];
    if (!labels) return null;
    return tour(".hp-legal > h1", "Find what matters to you", "Use this overview to orient yourself before reading the policy below.", labels.map((label, i) =>
      [`Section ${i + 1}`, label, "Read the policy below for the full details."],
    ), "evidence");
  }
  if (path === "/docs" || path.startsWith("/guides")) {
    const slug = path.split("/").pop();
    const steps = guideSteps[slug === "fluid-vs-runpod" ? "cerebellum-cloud" : slug] || fallbackGuide;
    return tour(".hp-guide-intro, .hp-library-lead", "How to use this guide", "Choose a step to see what to do. The worked examples below give you something concrete to check.", steps.map((step, i) =>
      [`Step ${i + 1}`, step, i === 2 ? "Record the outcome so someone else can verify your decision." : "Use the matching example below as a starting point."],
    ), "process");
  }
  return null;
}

function Walkthrough({ entry }) {
  const [selection, setSelection] = useState({ step: 0, revision: 0 });
  const { step, revision } = selection;
  const [, value, detail] = entry.steps[step];
  return <section className="hp-walkthrough" data-walkthrough={entry.theme} aria-label={entry.title}>
    <div className="hp-walkthrough-copy">
      <h2 className="hp-h2">{entry.title}</h2>
      <p>{entry.explanation}</p>
    </div>
    <div className="hp-walkthrough-visual">
      <div className="hp-walkthrough-controls" role="group" aria-label="Explore steps">
        {entry.steps.map(([label], i) => (
          <button key={label} type="button" aria-pressed={step === i}
            onClick={() => setSelection(current => ({ step: i, revision: current.revision + 1 }))}>
            {label}
          </button>
        ))}
      </div>
      <div className="hp-walkthrough-result" aria-live="polite" style={{ "--step-fill": (step + 1) / entry.steps.length }}>
        <div className="hp-walkthrough-track" aria-hidden="true"><i /></div>
        <div className="hp-walkthrough-reading" key={revision}>
          <strong>{value}</strong>
          <p>{detail}</p>
        </div>
      </div>
    </div>
  </section>;
}

export function SubpageWalkthrough({ path }) {
  const [host, setHost] = useState(null);
  const entry = contentFor(path);
  const anchor = entry?.anchor;

  useLayoutEffect(() => {
    if (!anchor) return;
    const target = document.querySelector(anchor);
    if (!target) return;
    const slot = document.createElement("div");
    slot.className = "hp-walkthrough-slot";
    target.after(slot);
    setHost(slot);
    return () => slot.remove();
  }, [anchor]);

  return entry && host ? createPortal(<Walkthrough entry={entry} />, host) : null;
}

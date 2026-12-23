import { MotionPanel } from "./MotionPanel.jsx";
import { createRoot } from "react-dom/client";
import { useLayoutEffect, useRef } from "react";

import { Home } from "./Home";
import { Pricing } from "./Pricing";
import { About } from "./About";
import { Contact } from "./Contact";
import { Events } from "./Events";
import { Enterprise } from "./Enterprise";
import { Meet } from "./Meet";
import { Cases } from "./Cases";
import { Transition } from "./Transition";
import { Cookies } from "./Cookies";
import { usePathname } from "./router";
import pages from "./pages.json";
import articles from "./articles.js";
import { GuideTool } from "./GuideTool";

function Guide({ slug }) {
  const container = useRef();
  useLayoutEffect(() => {
    const slot = container.current.querySelector("#guide-tool");
    const motion = container.current.querySelector("#guide-motion");
    const toolRoot = slot && createRoot(slot);
    const motionRoot = motion && createRoot(motion);
    toolRoot?.render(<GuideTool slug={slug} />);
    const previews = {
      guides: ["guides", "buffer"],
      "a100-vs-h100-training-cost": ["pricing", "load"],
      "cloud-gpu-cli": ["deployment", "pulse"],
      "cloud-gpu-price-comparison": ["pricing", "compare"],
      "coding-agent-gpu-jobs": ["guides", "trace"],
      "fluid-vs-modal": ["studio", "trace"],
      "fluid-vs-runpod": ["deployment", "relay"],
      "gpu-migration-benchmarks": ["evaluation", "compare"],
      "l4-vs-l40s-vs-a100": ["guides", "load"],
      "llm-gpu-memory-calculator": ["guides", "buffer"],
      "move-python-job-between-clouds": ["deployment", "relay"],
      "pytorch-cuda-out-of-memory": ["guides", "sweep"],
      "resume-pytorch-training-checkpoint": ["deployment", "layers"],
      "spot-gpu-cost-calculator": ["guides", "pulse"],
    };
    const [story, study] = previews[slug] || previews.guides;
    motionRoot?.render(<MotionPanel story={story} study={study} label="Workflow preview" />);
    return () => queueMicrotask(() => {
      toolRoot?.unmount();
      motionRoot?.unmount();
    });
  }, [slug]);
  return (
    <div
      ref={container}
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: articles[slug] }}
    />
  );
}
const routes = {
  "/": Home.default,
  "/about": About.default,
  "/enterprise": Enterprise.default,
  "/pricing": Pricing.default,
  "/studio": () => <Guide slug="fluid-vs-modal" />,
  "/cases": Cases.default,
  "/contact": Contact.default,
  "/events": () => <Events.default builtAt={1797766006920} />,
  "/meet": Meet.default,
  "/chat": () => <Meet.default call="chat" />,
  "/intro": () => <Meet.default call="intro" />,
};
function App() {
  const path = usePathname();
  const Page = routes[path];
  useLayoutEffect(() => {
    document.title = pages[path]?.title || "Hyperparameter";
    if (location.hash)
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
  }, [path]);
  return (
    <>
      {path !== "/" && <div className="hypr-read-progress" aria-hidden="true" />}
      {Page ? (
        <Page key={path} />
      ) : articles[path.split("/").pop()] ? (
        <Guide slug={path.split("/").pop()} key={path} />
      ) : (
        <Home.default />
      )}
      <Transition.PageSwitch />
      <Cookies.default />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);

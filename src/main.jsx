import { ComparisonPage } from "./ComparisonPage.jsx";
import { FeaturePage } from "./FeaturePage.jsx";
import { Studio } from "./Studio.jsx";
import { SubpageWalkthrough } from "./SubpageWalkthrough.jsx";
import { SubpageMotion } from "./SubpageMotion.jsx";
import { LegalPage } from "./LegalPage.jsx";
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
    if (!slot) return;
    const root = createRoot(slot);
    root.render(<GuideTool slug={slug} />);
    return () => queueMicrotask(() => root.unmount());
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
  "/data-hub": () => <FeaturePage feature="data" />,
  "/training": () => <FeaturePage feature="training" />,
  "/deployment": () => <FeaturePage feature="deployment" />,
  "/studio": Studio,
  "/comparison": ComparisonPage,
  "/docs": () => <Guide slug="guides" />,
  "/guides/fluid-vs-modal": () => <Guide slug="model-workflows" />,
  "/guides/fluid-vs-runpod": () => <Guide slug="cerebellum-cloud" />,
  "/cases": Cases.default,
  "/contact": Contact.default,
  "/events": Events.default,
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
      <div key={path} style={{ display: "contents" }} data-hp-route={path}>
        {path.startsWith("/legal/") && pages[path] ? (
          <LegalPage policy={path.split("/").pop()} />
        ) : Page ? (
          <Page key={path} />
        ) : articles[path.split("/").pop()] ? (
          <Guide slug={path.split("/").pop()} key={path} />
        ) : (
          <Home.default />
        )}
      </div>
      <SubpageWalkthrough key={path} path={path} />
      <SubpageMotion path={path} />
      <Transition.PageSwitch />
      <Cookies.default />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);

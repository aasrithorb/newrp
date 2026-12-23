import { useId, useState } from "react";
import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const previews = [
  {
    label: "Source",
    title: "Quarterly filing excerpt",
    lines: [
      ["Operating cash flow", "$42M this quarter · $35M a year earlier"],
      ["Net debt", "$118M at quarter end · $105M at prior year end"],
      ["Management outlook", "Guidance unchanged. Freight costs remain uncertain."],
    ],
  },
  {
    label: "Research brief",
    title: "Changes to review",
    lines: [
      ["Cash generation", "Operating cash flow rose $7M year over year."],
      ["Leverage", "Net debt increased $13M from year end."],
      ["Open question", "Estimate the effect of freight costs before changing the outlook."],
    ],
  },
  {
    label: "Review trace",
    title: "How the brief was checked",
    lines: [
      ["Read the filing", "Used the supplied excerpt as the source."],
      ["Check the fields", "Cash flow, net debt, and an open question are present."],
      ["Send for review", "An analyst verifies the figures and checks the time periods."],
    ],
  },
];

function StudioPreview() {
  const titleId = useId();
  const [selected, setSelected] = useState(1);
  const preview = previews[selected];
  return (
    <section className="hp-studio-preview" aria-labelledby={titleId}>
      <div className="hp-studio-preview-head">
        <h2 id={titleId}>Investment research brief</h2>
        <span>Illustrative example</span>
      </div>
      <div className="hp-studio-controls" role="group" aria-label="Explore the Studio example">
        {previews.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{label}</button>
        ))}
      </div>
      <div className="hp-studio-preview-result" aria-live="polite">
        <div key={selected} className="hp-studio-preview-reading">
          <h3>{preview.title}</h3>
          <dl>{preview.lines.map(([label, text]) => (
            <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
          ))}</dl>
        </div>
      </div>
    </section>
  );
}

export function Studio() {
  return (
    <div className={`hp hp-studio-page ${FontClasses.geist}`}>
      <Layout.Header page="studio" />
      <main id="content" className="hp-main">
        <header className="hp-studio-hero">
          <div>
            <Layout.Label>Hyperparameter Studio</Layout.Label>
            <h1 className="hp-h1">Turn your model into something your team can use.</h1>
            <p>Studio turns a model into a workflow your team can run. Give it a job, define the answer you expect, and preview it on real examples before you roll it out.</p>
            <div className="hp-hero-cta">
              <Layout.Btn href={Content.links.meet}>Book a Studio walkthrough</Layout.Btn>
              <Layout.Btn href="/guides/model-workflows" tone="grey">Read the Studio guide</Layout.Btn>
            </div>
          </div>
          <StudioPreview />
        </header>
        <section className="hp-studio-benefits" aria-labelledby="studio-benefits-title">
          <h2 className="hp-h2" id="studio-benefits-title">What Studio helps you do</h2>
          <div className="hp-studio-grid">
            <article>
              <h3>Turn a repeated task into a workflow</h3>
              <p>Choose a model, write instructions in plain language, and decide what the result should contain. Use a model your team has already reviewed when the task calls for it.</p>
            </article>
            <article>
              <h3>See what happened before you save</h3>
              <p>Preview an example, check whether the answer contains the right fields, and inspect the trace to see where the workflow needs fixing.</p>
            </article>
            <article>
              <h3>Build a browser app around the work</h3>
              <p>Use the code workbench to build and preview a browser interface with HTML, CSS, and JavaScript. Save and export a revision when it’s ready.</p>
            </article>
          </div>
        </section>
        <Layout.Close title="Bring a workflow your team repeats.">
          <Layout.Btn href={Content.links.meet}>Book a call</Layout.Btn>
          <Layout.Btn href="/docs" tone="grey">Browse the docs</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="studio" />
      </main>
    </div>
  );
}

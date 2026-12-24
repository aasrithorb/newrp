import { BenefitSection } from "./Benefits.jsx";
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
    label: "Team review",
    title: "What an analyst checks",
    lines: [
      ["Read the filing", "Used the supplied excerpt as the source."],
      ["Check the brief", "Cash flow, net debt, and an open question are present."],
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
            <h1 className="hp-h1">Give your trained AI an app of its own.</h1>
            <p>Studio turns the model you trained into a tool people can use. Build a small app for one job, like comparing company filings, and give your team a place to do the work.</p>
            <div className="hp-hero-cta">
              <Layout.Btn href={Content.links.meet}>Book a Studio walkthrough</Layout.Btn>
              <Layout.Btn href="/guides/model-workflows" tone="grey">Read the Studio guide</Layout.Btn>
            </div>
          </div>
          <StudioPreview />
        </header>
        <section className="hp-studio-benefits" aria-labelledby="studio-benefits-title">
          <h2 className="hp-h2" id="studio-benefits-title">One app for one job</h2>
          <div className="hp-studio-grid">
            <article>
              <h3>Describe the tool you need</h3>
              <p>Tell Studio what someone will bring, what your model should do with it, and what the person should see back.</p>
            </article>
            <article>
              <h3>Try it with real work</h3>
              <p>Run an example in the preview. If the answer is incomplete, see where the app got stuck and adjust the instructions before saving.</p>
            </article>
            <article>
              <h3>Give it a screen people can use</h3>
              <p>Build a screen with a place to enter information and see the answer. Preview it in Studio, then save or export your work.</p>
            </article>
          </div>
        </section>
        <section className="hp-feature-detail" aria-labelledby="studio-process-title">
          <h2 className="hp-h2" id="studio-process-title">What a Studio app looks like</h2>
          <p>Say your research team reads new filings every week. Give analysts one place to add a filing, get a brief in the team’s format, and see which figures they need to check.</p>
          <ol className="hp-feature-steps">
            <li><h3>Use the model you taught</h3><p>Choose the version you tested in Hyperparameter. The app can use the same model and instructions each time, so colleagues don’t have to write a fresh prompt.</p></li>
            <li><h3>Decide what analysts should see</h3><p>After someone adds a filing, show changes in cash flow and debt, followed by questions to investigate. Use the same layout every time so it’s easy to scan.</p></li>
            <li><h3>Try a filing with a missing figure</h3><p>Preview how the app handles a missing figure or an unusual date. Show the gap clearly so an analyst can look it up before relying on the brief.</p></li>
            <li><h3>Save the version you want to keep</h3><p>Save the steps and instructions so your team can run them again. If you build a custom screen, you can also export the saved app.</p></li>
          </ol>
        </section>
        <section className="hp-feature-detail hp-studio-fit" aria-labelledby="studio-fit-title">
          <h2 className="hp-h2" id="studio-fit-title">What else you could build</h2>
          <p>If you’ve used Replit or Emergent, the idea is familiar. Describe a tool, try it, and improve it. In Studio, you can give that tool the model you already taught your way of working.</p>
          <div className="hp-feature-steps">
            <div><h3>Investment research</h3><p>Compare two filings in a short brief and flag questions the analyst should follow up on.</p></div>
            <div><h3>Manufacturing quality</h3><p>Give quality engineers a checklist that shows which measurements are over the limit and which ones still need checking.</p></div>
            <div><h3>Utility operations</h3><p>Give the next shift a timeline of an outage and mark when two logs disagree about what happened.</p></div>
            <div><h3>What you pay for</h3><p>There’s no separate Studio subscription to build around your trained model. You may still pay to train it, run it when people use the app, or host the app elsewhere.</p><a href="/pricing">See how costs work</a></div>
          </div>
        </section>
        <BenefitSection
          title="Why build here after you train?"
          lead="A model learns how to do the job. The app makes it easy for other people to give it work and see what it did."
          items={[
            ["Keep the model you tested", "Choose the trained version from your project. Your team can run it with the same instructions and see answers in the same format each time."],
            ["Build around the people using it", "An analyst needs a filing upload and a readable summary. A shift lead needs timestamps and a list of items to confirm. Preview the tool with the person who’ll use it before you save it."],
            ["Give important answers a second look", "Check for missing information before a result goes further. The app can show the original text next to its draft so a person can verify numbers, dates, and unusual cases."],
            ["See what you’re paying for", "There’s no separate app-builder subscription for using a trained model in Studio. Plan for training, hosted model requests, and any external hosting you choose.", "/pricing", "See what can cost money"],
          ]}
        />
        <Layout.Close title="Bring a workflow your team repeats.">
          <Layout.Btn href={Content.links.meet}>Book a call</Layout.Btn>
          <Layout.Btn href="/docs" tone="grey">Browse the docs</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="studio" />
      </main>
    </div>
  );
}

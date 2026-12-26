import { useState } from "react";
import { BenefitSection } from "./Benefits.jsx";
import { CaseData } from "./CaseData.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const caseImages = {
  inspection: { src: "/industries/precision-inspection.webp", alt: "Inspection probe poised above a machined steel flange", caption: "Illustrative precision inspection station" },
  outages: { src: "/industries/distribution-substation.webp", alt: "Electrical distribution substation with transformer banks at dusk", caption: "Illustrative utility distribution site" },
};

const filingViews = [
  {
    label: "Filing excerpt",
    rows: [
      ["Operating cash flow", "Quarter ended September 30: $42M. Same quarter last year: $35M."],
      ["Net debt", "September 30: $118M. Prior year-end: $105M."],
      ["Outlook", "Management kept its guidance unchanged. Freight costs remain uncertain."],
    ],
  },
  {
    label: "Analyst brief",
    rows: [
      ["Cash flow", "Up $7M from the same quarter last year."],
      ["Net debt", "Up $13M since the prior year-end."],
      ["Next question", "How much could freight costs affect the outlook? The excerpt gives no estimate."],
    ],
  },
];

function FilingCaseStudy() {
  const [view, setView] = useState(0);
  return (
    <section className="hp-filing-case" id="filing-review" aria-labelledby="filing-review-title">
      <div className="hp-filing-case-copy">
        <Layout.Label>Illustrative case study</Layout.Label>
        <h2 className="hp-h2" id="filing-review-title">Turn an earnings filing into a brief an analyst can check.</h2>
        <p>An investment team reads dozens of filings each quarter. Every brief needs to answer the same questions: what changed, compared with when, and what should we look into?</p>
        <p><strong>Teach one job.</strong> Use past filings and approved briefs to show the model which figures to compare. In Studio, give analysts a screen that puts the draft beside the filing.</p>
        <p><strong>Measure the result.</strong> On new filings, check the figures and dates against the source and time how long it takes to finish a brief.</p>
        <Layout.TextLink href="/studio">See what you can build in Studio</Layout.TextLink>
      </div>
      <div className="hp-filing-case-demo">
        <div className="hp-filing-case-controls" role="group" aria-label="Explore the filing example">
          {filingViews.map(({ label }, index) => (
            <button key={label} type="button" aria-pressed={view === index} onClick={() => setView(index)}>
              {label}
            </button>
          ))}
        </div>
        <div className="hp-filing-case-result" aria-live="polite" aria-atomic="true">
          <dl key={view}>
            {filingViews[view].rows.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export const Cases = {
  default: function CasesPage() {
    const start = Hooks.useBookingLink();
    return <div className={`hp hp-cs hypr-cases ${FontClasses.geist}`}>
      <Layout.Header page="cases" />
      <main className="hp-main" id="content">
        <header className="hypr-cases-intro">
          <div>
          <Layout.Label>Case studies</Layout.Label>
          <h1 className="hp-h1">What would you teach your model?</h1>
          <p>See how a model taught with your examples could help review a factory report, follow a loan agreement, or hand over an outage to the next shift. These are illustrative examples.</p>
          </div>
          <aside className="hypr-case-start">
            <h2>Think of a job you do every week</h2>
            <p>What does your team read? What should it be able to find out more quickly? Click an example below to see what that could look like.</p>
          </aside>
        </header>
        <section className="hypr-case-grid" aria-label="Model workflow examples">
          {CaseData.map(workflow => {
            const image = caseImages[workflow.id];
            return <article className="hypr-case-card" id={workflow.id} key={workflow.id}>
            <p className="hypr-case-task">{workflow.inputLabel} <span aria-hidden="true">→</span> {workflow.outputLabel}</p>
            <h2>{workflow.title}</h2>
            <p>{workflow.description}</p>
            {image && <figure className="hp-case-image">
              <img src={image.src} alt={image.alt} width={960} height={640} loading="lazy" decoding="async" />
              <figcaption>{image.caption}</figcaption>
            </figure>}
            <details open={workflow.id === "inspection" || undefined}>
              <summary>See an example</summary>
              <dl className="hypr-case-example">
                <div><dt>What the model reads</dt><dd>{workflow.input}</dd></div>
                <div><dt>What the team sees</dt><dd className="hp-case-output">{workflow.output}</dd></div>
              </dl>
              <p>{workflow.check}</p>
            </details>
            </article>;
          })}
        </section>
        <FilingCaseStudy />
        <section className="hp-feature-detail" aria-labelledby="cases-pilot-title">
          <h2 className="hp-h2" id="cases-pilot-title">Try an idea from your own work</h2>
          <p>Pick a task where the people doing it can tell you what a useful answer looks like. Write down how long it takes them today.</p>
          <ol className="hp-feature-steps">
            <li><h3>Decide what has to be right</h3><p>For a research brief, check the figures and dates against the filing. For factory inspection, make sure the model flags a measurement that’s over the limit.</p></li>
            <li><h3>Try both on new examples</h3><p>Give the new model and your current process the same work. Check serious mistakes separately from small formatting changes.</p></li>
            <li><h3>Give the team a tool to try</h3><p>Build a simple app in Studio, then see how it fits into someone’s day. Make it easy to tell when the answer still needs a person’s judgment.</p></li>
          </ol>
          <a href="/studio">See the Studio product walkthrough</a>
        </section>
        <BenefitSection title="Which of these ideas is worth trying?" items={[
          ["Start where mistakes can be counted", "In inspection, count missed out-of-limit parts. In a loan agreement, count wrong thresholds and deadlines. Those numbers tell you more than whether the answer reads well."],
          ["Put review time in the comparison", "In a freight damage review, someone still needs to confirm what the evidence shows. Compare how many minutes it takes to reach a usable decision with and without the model.", "/pricing#cost-of-work", "See an example cost comparison"],
        ]} />
        <Layout.Close title="Build your first model.">
          <Layout.Btn href={start.href}>{start.label}</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="cases" />
      </main>
    </div>;
  }
};

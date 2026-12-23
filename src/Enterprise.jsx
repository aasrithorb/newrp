import { estimateGpuCost, gpuReferenceRates } from "./GpuReference.js";
import { useState } from "react";
import { Benchmarks } from "./Markdown.jsx";
import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const sections = [
  { id: "spot", data: Benchmarks.f.spot, check: "Can a reviewer trace the data back to its source?", detail: "Keep the dataset version and measured profile with the project. Check missing fields, duplicate rows, and conflicting labels before approving the split." },
  { id: "sandboxes", data: Benchmarks.f.sandboxes, check: "Does the package match what the team approved?", detail: "Compare the base model revision, scripts, settings, and budget against the current proposal. If an artifact changes, review the new version before authorizing the next step." },
  { id: "cloud", data: Benchmarks.f.cloud, check: "Is this the exact version we want to serve?", detail: "Check the registered adapter and its measured evaluation. Test representative requests in the playground before integrating the project endpoint." },
];

const reasons = [
  ["Keep a review trail", "See which examples, model version, and training package a decision applies to. Reviewers can inspect the same artifacts as the people building the model."],
  ["Approve spend before a paid run", "Inspect the provider and estimate, and check that the workspace has credit for the hold. Billing records the final charge and releases the unused portion of the hold."],
  ["Measure the job you need done", "Compare the base and tuned models on the same held-out examples. Inspect disagreements and check the failures that would matter in production."],
  ["Release a version you can identify", "Register the adapter that passed review, test the eligible deployment with realistic inputs, and use the project endpoint from your application."],
];

function CapacityPlanner() {
  const [gpu, setGpu] = useState(1);
  const [hours, setHours] = useState(12);
  const [rate, setRate] = useState(gpuReferenceRates[0].usdPerHour);
  return <section className="hypr-capacity" aria-labelledby="capacity-title">
    <div>
      <h3 id="capacity-title">Plan a training budget</h3>
      <p>Multiply GPU count by the hours each GPU runs and the hourly rate. For example, two GPUs running six hours each at $0.59 per hour cost an estimated $7.08.</p>
    </div>
    <div className="hypr-capacity-controls">
      <label>GPU count<input type="number" min="0" step="1" value={gpu} onChange={e => setGpu(Math.max(0, Math.trunc(Number(e.target.value))))}/></label>
      <label>Hours per GPU<input type="number" min="0" step="0.25" value={hours} onChange={e => setHours(Math.max(0, Number(e.target.value)))}/></label>
      <label>Rate per hour (USD)<input type="number" min="0" step="0.01" value={rate} onChange={e => setRate(Math.max(0, Number(e.target.value)))}/></label>
      <output aria-live="polite"><strong>{estimateGpuCost(gpu * hours, rate)}</strong><span>Estimated total</span></output>
    </div>
  </section>;
}

const comparisons = [
  { name: "Inspection defect labeling", before: 78, after: 86 },
  { name: "Field extraction", before: 72, after: 84 },
  { name: "Report summaries", before: 81, after: 85 },
];

function EvaluationExample() {
  const [selected, setSelected] = useState(0);
  const values = comparisons[selected];
  return <section id="benchmarks" className="hypr-evaluation" aria-labelledby="evaluation-title">
    <div>
      <h2 className="hp-h2" id="evaluation-title">Read a paired comparison</h2>
      <p>Each fictional example has 100 held-out inputs. The score is the share that pass the same task-specific check. The difference is shown in percentage points.</p>
      <label>Example task <select value={selected} onChange={e => setSelected(Number(e.target.value))}>
        {comparisons.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
      </select></label>
    </div>
    <dl className="hypr-evaluation-scores" aria-live="polite" key={selected}>
      <div><dt>Baseline</dt><dd>{values.before}%</dd><span className="hp-score-meter" aria-hidden="true" style={{ "--score": values.before / 100 }} /></div>
      <div><dt>Fine-tuned</dt><dd>{values.after}%</dd><span className="hp-score-meter" aria-hidden="true" style={{ "--score": values.after / 100 }} /></div>
      <div><dt>Difference</dt><dd>+{values.after - values.before} pts</dd></div>
    </dl>
  </section>;
}

export const Enterprise = {
  default: function EnterprisePage() {
    const { hero, close } = Benchmarks.f;
    return <div className={`hp hypr-enterprise ${FontClasses.geist}`}>
      <Layout.Header page="enterprise" />
      <main className="hp-main" id="content">
        <header className="hypr-enterprise-intro">
          <div>
            <Layout.Label>Hyperparameter for teams</Layout.Label>
            <h1 className="hp-h1">{hero.headline}</h1>
            <p>{hero.sub}</p>
            <div className="hp-hero-cta">
              <Layout.Btn href={Content.links.meet}>{Content.booking.label}</Layout.Btn>
              <Layout.Btn href={Content.links.paper} tone="grey">{hero.secondary}</Layout.Btn>
            </div>
          </div>
          <div className="hypr-enterprise-summary">
            <p>Follow the records a reviewer needs to sign off on a production model.</p>
            <ol className="hp-enterprise-lineage">
              <li><b>Evidence</b><small>Dataset version and held-out split</small></li>
              <li><b>Approval</b><small>Training package and budget</small></li>
              <li><b>Release</b><small>Evaluation and registered model</small></li>
            </ol>
            <nav aria-label="Enterprise workflow">
              {sections.map(({ id, data }) => <a href={`#${id}`} key={id}>{data.name}<span aria-hidden="true">↓</span></a>)}
            </nav>
          </div>
        </header>
        <section className="hypr-enterprise-reasons" aria-labelledby="hypr-enterprise-reasons-title">
          <h2 className="hp-h2" id="hypr-enterprise-reasons-title">Why choose Hyperparameter?</h2>
          <p>Turn a repeatable task into a model your team can review, measure, and use in its own workflows.</p>
          <ul>
            {reasons.map(([title, body]) => (
              <li key={title}><h3>{title}</h3><p>{body}</p></li>
            ))}
          </ul>
        </section>
        <div className="hypr-chapters">
          {sections.map(({ id, data, check, detail }) => <section className="hypr-chapter" key={id} id={id} aria-labelledby={`enterprise-${id}`}>
            <div>
              <Layout.Label>{data.name}</Layout.Label>
              <h2 className="hp-h2" id={`enterprise-${id}`}>{data.title}</h2>
              <p>{data.lead}</p>
              <dl className="hypr-chapter-specs">{data.specs.map(({ k, v }) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              {id === "spot" && <Layout.TextLink href="#benchmarks">Explore the evaluation example</Layout.TextLink>}
            </div>
            <aside className="hypr-enterprise-check">
              <h3>{check}</h3>
              <p>{detail}</p>
            </aside>
            {id === "spot" && <CapacityPlanner />}
            {(data.features || data.uses) && <ul className="hypr-chapter-notes">
              {(data.features || data.uses).map(({ title, body }) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}
            </ul>}
            {data.close && <p className="hypr-chapter-end"><strong>{data.close.title}.</strong> {data.close.body}</p>}
            {data.facts && <ul className="hypr-chapter-facts">{data.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>}
          </section>)}
        </div>
        <EvaluationExample />
        <Layout.Close title={close.title}>
          <Layout.Btn href={Content.links.meet}>{Content.booking.label}</Layout.Btn>
          <Layout.Btn to={Content.links.contact} tone="grey">{close.secondary}</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="enterprise" />
      </main>
    </div>;
  }
};

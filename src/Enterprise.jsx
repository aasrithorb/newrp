import { CloudStack } from "./CloudStack.jsx";
import { useState } from "react";
import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const sections = [
  {
    id: "spot", name: "Choose the work", title: "Start with a job your team knows well.",
    lead: "Choose a job you do often and bring examples of work you’d be happy to hand over. A factory team might start with a daily review of inspection reports.",
    check: "Who knows what a good answer looks like?",
    detail: "Ask the people who do the work to pick useful examples and point out mistakes that would need a second look.",
    link: ["/data-hub", "Explore Data & Models"],
  },
  {
    id: "sandboxes", name: "Compare the results", title: "See how it does before committing.",
    lead: "Try your current process and the trained model on the same new examples. Compare the mistakes, the time a person spends checking the work, and the cost to run it.",
    check: "What would make you keep using it?",
    detail: "Decide what would count as a win upfront. An improvement on routine reports matters more if the model also handles the rare, serious cases.",
    link: ["/training", "Explore training and testing"],
  },
  {
    id: "cloud", name: "Put it to work", title: "Give your team a tool they can use.",
    lead: "Use the model your team approved in Studio or connect it to an existing app. Keep a record of the version you chose and the examples that helped you decide.",
    check: "What should people verify themselves?",
    detail: "Make it clear when the app needs a human decision. A quality engineer can review the model’s findings before signing off on a batch.",
    link: ["/studio", "Explore Studio"],
  },
];

const reasons = [
  ["Teach it your standards", "Use examples your own team has checked. Show how you write a report, which details matter, and what to do when the answer is unclear."],
  ["Keep your team in charge", "Decide who can review the data, approve paid training, and choose the model version people use."],
  ["See whether it’s worth switching", "Check the trained model against the way you work today. Look for better answers, less time spent checking work, or lower cost on the same job."],
  ["Build around what works", "Turn the model into a focused app with Studio, or use it in a tool that’s already part of the day."],
];

const comparisons = [
  { name: "Reading inspection reports", before: 78, after: 86 },
  { name: "Comparing company filings", before: 72, after: 84 },
  { name: "Summarizing outage notes", before: 81, after: 85 },
];

function EvaluationExample() {
  const [selected, setSelected] = useState(0);
  const values = comparisons[selected];
  return <section id="benchmarks" className="hypr-evaluation" aria-labelledby="evaluation-title">
    <div>
      <h2 className="hp-h2" id="evaluation-title">Try a model comparison</h2>
      <p>These are made-up examples. Both models get the same 100 cases. Compare how many each gets right.</p>
      <label>Example task <select value={selected} onChange={e => setSelected(Number(e.target.value))}>
        {comparisons.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
      </select></label>
    </div>
    <dl className="hypr-evaluation-scores" aria-live="polite" key={selected}>
      <div><dt>Starting model</dt><dd>{values.before}%</dd><span className="hp-score-meter" aria-hidden="true" style={{ "--score": values.before / 100 }} /></div>
      <div><dt>Fine-tuned</dt><dd>{values.after}%</dd><span className="hp-score-meter" aria-hidden="true" style={{ "--score": values.after / 100 }} /></div>
      <div><dt>Difference</dt><dd>+{values.after - values.before} pts</dd></div>
    </dl>
  </section>;
}

export const Enterprise = {
  default: function EnterprisePage() {
    return <div className={`hp hypr-enterprise ${FontClasses.geist}`}>
      <Layout.Header page="enterprise" />
      <main className="hp-main" id="content">
        <header className="hypr-enterprise-intro">
          <div>
            <Layout.Label>Hyperparameter for teams</Layout.Label>
            <h1 className="hp-h1">Build AI around the work your business knows best.</h1>
            <p>Hyperparameter helps teams in any industry teach a model from their own examples, test whether it improves the work, and put it into a tool people can use.</p>
            <div className="hp-hero-cta">
              <Layout.Btn href={Content.links.meet}>{Content.booking.label}</Layout.Btn>
              <Layout.Btn href="/cases" tone="grey">Explore practical examples</Layout.Btn>
            </div>
          </div>
          <div className="hypr-enterprise-summary">
            <p>See how a project goes from examples to a tool your team can use.</p>
            <ol className="hp-enterprise-lineage">
              <li><b>Show</b><small>Bring examples of good work</small></li>
              <li><b>Test</b><small>Compare how both models do</small></li>
              <li><b>Build</b><small>Put the model in the right tool</small></li>
            </ol>
            <nav aria-label="Enterprise workflow">
              {sections.map(({ id, name }) => <a href={`#${id}`} key={id}>{name}<span aria-hidden="true">↓</span></a>)}
            </nav>
          </div>
        </header>
        <section className="hypr-enterprise-reasons" aria-labelledby="hypr-enterprise-reasons-title">
          <h2 className="hp-h2" id="hypr-enterprise-reasons-title">Why choose Hyperparameter?</h2>
          <p>Start with one job your team repeats. See what getting it right could save before you roll anything out.</p>
          <ul>
            {reasons.map(([title, body]) => (
              <li key={title}><h3>{title}</h3><p>{body}</p></li>
            ))}
          </ul>
        </section>
        <div className="hypr-chapters">
          {sections.map(({ id, name, title, lead, check, detail, link }) => (
            <section className="hypr-chapter" key={id} id={id} aria-labelledby={`enterprise-${id}`}>
              <div>
                <Layout.Label>{name}</Layout.Label>
                <h2 className="hp-h2" id={`enterprise-${id}`}>{title}</h2>
                <p>{lead}</p>
                <Layout.TextLink href={link[0]}>{link[1]}</Layout.TextLink>
              </div>
              <aside className="hypr-enterprise-check">
                <h3>{check}</h3>
                <p>{detail}</p>
              </aside>
            </section>
          ))}
        </div>
        <EvaluationExample />
        <section className="hp-feature-detail" aria-labelledby="enterprise-pilot-title">
          <h2 className="hp-h2" id="enterprise-pilot-title">Try it on one project first</h2>
          <p>Pick one job worth improving. Agree on who can share examples, who judges the answers, and where the finished tool will be used.</p>
          <ol className="hp-feature-steps">
            <li><h3>The person who knows the data</h3><p>Choose examples your team is allowed to use and save some for the final test.</p></li>
            <li><h3>The person who knows the work</h3><p>Compare the answers and check the mistakes that could have real consequences.</p></li>
            <li><h3>The person who’ll own the tool</h3><p>Try the app with the people who’ll use it and agree on when an answer needs a human review.</p></li>
          </ol>
        </section>
        <CloudStack />
        <Layout.Close title="Tell us what your team wants to build.">
          <Layout.Btn href={Content.links.meet}>{Content.booking.label}</Layout.Btn>
          <Layout.Btn to={Content.links.contact} tone="grey">Contact us</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="enterprise" />
      </main>
    </div>;
  }
};

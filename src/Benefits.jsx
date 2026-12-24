import { useId, useState } from "react";

const studies = [
  {
    title: "Answer questions about a database",
    context: "The Spider development set tests whether a model can turn a question in plain English into a database query that returns the right result.",
    metric: "Queries returning the correct result",
    models: [
      ["Fine-tuned CodeS-7B", 85.4],
      ["DAIL-SQL + GPT-4 with self-consistency", 83.6],
    ],
    note: "2024 paper. The authors compare different methods and model setups on the same development benchmark.",
    source: "https://arxiv.org/html/2402.16347#S9.T5",
    sourceLabel: "Read the CodeS paper, table 5",
  },
  {
    title: "Read the tone of economic news",
    context: "Researchers tested whether models could tell if a newspaper passage about the US economy was positive or negative.",
    metric: "Passages labeled correctly",
    models: [
      ["Fine-tuned RoBERTa Large", 92],
      ["GPT-4", 87],
      ["Claude 3 Opus", 86],
    ],
    note: "2024 paper. The fine-tuned model was evaluated on 200 unseen passages. GPT-4 and Claude were prompted without examples and scored on the full dataset, so the splits differ.",
    source: "https://arxiv.org/html/2406.08660#S5.T1",
    sourceLabel: "Read the Bucher and Martini paper, table 1",
  },
];

export function ResearchResults({ id }) {
  return (
    <section className="hp-benefit-section hp-research" id={id} aria-labelledby={`${id}-title`}>
      <header>
        <h2 className="hp-h2" id={`${id}-title`}>When a specialist beats a general model</h2>
        <p><strong className="hp-key-point">Teach the model one job.</strong> Fine-tuning starts with an existing model and uses examples to teach it a particular task. These published studies show what that can do in two settings.</p>
      </header>
      <div className="hp-benefit-grid">
        {studies.map(({ title, context, metric, models, note, source, sourceLabel }) => (
          <article className="hp-benefit-card" key={title}>
            <h3>{title}</h3>
            <p>{context}</p>
            <p className="hp-research-metric">{metric}</p>
            <dl className="hp-research-scores">
              {models.map(([name, score]) => (
                <div key={name}>
                  <dt>{name}</dt><dd>{score}%</dd>
                  <span aria-hidden="true" style={{ "--score": `${score}%` }} />
                </div>
              ))}
            </dl>
            <p className="hp-research-note">{note}</p>
            <a href={source}>{sourceLabel}</a>
          </article>
        ))}
      </div>
      <p className="hp-research-note">These are third-party results for the tasks and model versions in each paper. Use your own new examples to find out how much a specialist helps your team today.</p>
    </section>
  );
}

export function BenefitSection({ title, lead, items, id }) {
  const titleId = useId();
  return (
    <section className="hp-benefit-section" id={id} aria-labelledby={titleId}>
      <header>
        <h2 className="hp-h2" id={titleId}>{title}</h2>
        {lead && <p>{lead}</p>}
      </header>
      <div className="hp-benefit-grid">
        {items.map(([name, description, href, label]) => (
          <article className="hp-benefit-card" key={name}>
            <h3 className="hp-key-point">{name}</h3>
            <p>{description}</p>
            {href && <a href={href}>{label}</a>}
          </article>
        ))}
      </div>
    </section>
  );
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });

export function CostOfWork() {
  const [volume, setVolume] = useState(10000);
  const currentCost = 0.04;
  const specialistCost = 0.015;
  const setup = 300;
  const savingPerReport = currentCost - specialistCost;
  const current = volume * currentCost;
  const specialist = volume * specialistCost;
  const base = volume * savingPerReport;
  return (
    <section className="hp-benefit-section" id="cost-of-work" aria-labelledby="hp-cost-of-work-title">
      <header>
        <h2 className="hp-h2" id="hp-cost-of-work-title">What does a finished piece of work cost?</h2>
        <p>Count the AI request, retries, and time someone spends checking the answer. A cheaper model can cost more overall if it sends more work back to the team.</p>
      </header>
      <div className="hp-benefit-grid">
        <article className="hp-benefit-card">
          <h3 className="hp-key-point">Try an example</h3>
          <p>Suppose a verified report costs 4¢ today and 1.5¢ with a model taught to write it. Assume $300 to prepare examples and run training. These are sample inputs for illustration.</p>
          <label className="hp-volume-input">Reports per month
            <input type="number" min="0" max="10000000" step="1" value={volume}
              onChange={event => setVolume(Math.min(10000000, Math.max(0, Math.trunc(Number(event.target.value)))))}/>
          </label>
        </article>
        <article className="hp-benefit-card" aria-live="polite">
          <h3>What the example adds up to</h3>
          <dl className="hp-work-costs">
            <div><dt>Current process per month</dt><dd>{usd.format(current)}</dd></div>
            <div><dt>Specialist per month</dt><dd>{usd.format(specialist)}</dd></div>
            <div><dt>Monthly difference</dt><dd>{usd.format(base)}</dd></div>
            <div><dt>Reports to recover $300</dt><dd>{Math.ceil(setup / savingPerReport).toLocaleString("en-US")}</dd></div>
          </dl>
        </article>
      </div>
    </section>
  );
}

import { BenefitSection } from "./Benefits.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const comparisons = [
  {
    title: "Run a transit ticket kiosk",
    study: "MetroLLM-Bench · September 2026",
    context: "The models handled fares, routes, and service disruptions for six metro systems. These are Tier-1 scores out of 100 on 238 cases kept out of training.",
    columns: ["Model", "Core task score"],
    rows: [
      ["Fine-tuned Qwen3.5-4B, running offline", "91.32"],
      ["GPT-5.6 luna, medium effort", "90.63"],
      ["GPT-5.6 sol, extra-high effort", "90.00"],
      ["GPT-5.4, extra-high effort", "91.37"],
    ],
    takeaway: "The small model scored higher than both GPT-5.6 configurations on this metric. GPT-5.4 at extra-high effort was slightly ahead, and the fine-tuned model trailed the hosted models on the broader composite score.",
    source: ["https://continker.ai/metrollm-bench", "Read the MetroLLM-Bench results"],
  },
  {
    title: "Turn a question into a database query",
    study: "OpenSQL · PVLDB 2026",
    context: "On BIRD-dev, researchers checked whether each generated query returned the correct database result. They also estimated the average cost of running each approach using published API rates.",
    columns: ["Method", "Correct results", "Estimated cost per question"],
    rows: [
      ["OpenSQL + fine-tuned Qwen2.5-Coder-7B", "67.2%", "$0.0035"],
      ["E-SQL + GPT-4o", "65.6%", "$0.12"],
    ],
    takeaway: "OpenSQL returned more correct results at a lower estimated running cost in this test. Both entries combine a model with a query-building method. The running-cost estimates exclude training.",
    source: ["https://dbgroup.cs.tsinghua.edu.cn/ligl/papers/VLDB26-OpenSQL.pdf#page=11", "Read the OpenSQL paper, table 5"],
  },
];

function ComparisonTable({ comparison }) {
  const { title, study, context, columns, rows, takeaway, source } = comparison;
  return (
    <article className="hp-comparison-card hp-benefit-card">
      <header>
        <p className="hp-comparison-study">{study}</p>
        <h3>{title}</h3>
        <p>{context}</p>
      </header>
      <table aria-label={`Results for ${title.toLowerCase()}`}>
        <thead><tr>{columns.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>
          {rows.map(([model, ...values]) => (
            <tr key={model}>
              <th scope="row">{model}</th>
              {values.map((value, index) => <td key={columns[index + 1]}>{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="hp-comparison-takeaway">{takeaway}</p>
      <a href={source[0]}>{source[1]}</a>
    </article>
  );
}

export function ComparisonPage() {
  return (
    <div className={`hp ${FontClasses.geist}`}>
      <Layout.Header page="comparison" />
      <main className="hp-main" id="content">
        <header className="hp-feature-hero">
          <div>
            <Layout.Label>Model comparison</Layout.Label>
            <h1 className="hp-h1">One task. How much better can a specialist do?</h1>
            <p>Fine-tuning can help a smaller model beat a general model on a well-defined job. See what recent independent teams tested, how the models scored, and what it cost to run them.</p>
          </div>
          <aside className="hp-feature-example">
            <h2>What these scores tell you</h2>
            <p>Each comparison applies to the task, model versions, and settings shown. These results come from the cited researchers. Hyperparameter helps you run the same kind of comparison on your own work.</p>
          </aside>
        </header>
        <section className="hp-benefit-section hp-comparison-results" aria-labelledby="comparison-results">
          <h2 className="hp-h2" id="comparison-results">Recent published results</h2>
          {comparisons.map(comparison => <ComparisonTable key={comparison.title} comparison={comparison} />)}
          <article className="hp-comparison-card hp-benefit-card">
            <header>
              <p className="hp-comparison-study">TinkerBench · December 2026</p>
              <h3>How running cost changes across 20 tasks</h3>
            </header>
            <p>Thinking Machines Lab reported similar average scores for fine-tuned models and the strongest closed models it tested, with running costs <strong>10 to 218 times lower</strong> for the fine-tuned models in its comparison. The tasks included forecasting and turning images into vector drawings. Teams still had to pay for training.</p>
            <a href="https://thinkingmachines.ai/news/tinkerbench/">Read the TinkerBench results and methodology</a>
          </article>
        </section>
        <BenefitSection title="How to compare models on your work" items={[
          ["Start with one job", "Pick work you do often and where a person can tell if the answer is right. Use cases the model hasn’t seen during training."],
          ["Score both options the same way", "Run the trained model and your current workflow on the same cases. Compare mistakes, response time, and how much time people spend checking the work.", "/training", "See how Hyperparameter tests models"],
          ["Compare the full cost", "Add up training, running the model, retries, and human review. Keep the existing approach if it already meets your requirements for less.", "/pricing#cost-of-work", "Try the cost comparison"],
          ["Review data access before launch", "Decide who can access the project and who can approve a release. Review the providers that process your files and model requests.", "/enterprise#data-and-security", "See project and data controls"],
        ]} />
        <Layout.Footer page="comparison" />
      </main>
    </div>
  );
}

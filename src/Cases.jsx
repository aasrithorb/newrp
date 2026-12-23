import { CaseData } from "./CaseData.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

export const Cases = {
  default: function CasesPage() {
    const start = Hooks.useBookingLink();
    return <div className={`hb hb-cs hypr-cases ${FontClasses.geist}`}>
      <Layout.Header page="cases" />
      <main className="hb-main" id="content">
        <header className="hypr-cases-intro">
          <div>
          <Layout.Label>Case studies</Layout.Label>
          <h1 className="hb-h1">What would you teach your model?</h1>
          <p>From climate bulletins to research annotations, explore how to use Hyperparameter on the text your team works with. The sample outputs illustrate what to teach and check on a held-out set.</p>
          </div>
          <aside className="hypr-case-start">
            <h2>Start with one decision</h2>
            <p>Pick an input your team sees often, define the expected output, and keep a few examples aside so you can check how the model handles new inputs.</p>
          </aside>
        </header>
        <section className="hypr-case-grid" aria-label="Model workflow examples">
          {CaseData.e.map(workflow => <article className="hypr-case-card" id={workflow.id} key={workflow.id}>
            <p className="hypr-case-task">{workflow.stats[0].figure} <span aria-hidden="true">→</span> {workflow.stats[1].figure}</p>
            <h2>{workflow.title}</h2>
            <p>{workflow.dek}</p>
            <details open={workflow.id === "routing" || undefined}>
              <summary>View input and target output</summary>
              <dl className="hypr-case-example">
                <div><dt>Input</dt><dd>{workflow.example.input}</dd></div>
                <div><dt>Target output</dt><dd>{workflow.example.output}</dd></div>
              </dl>
              <p>{workflow.run}</p>
            </details>
          </article>)}
          <article className="hypr-case-card hypr-holdout" id="autoresearch">
            <p className="hypr-case-task">Evaluation</p>
            <h2>{CaseData.V.title}</h2>
            <p>{CaseData.V.note}</p>
            <dl aria-label="Illustrative ticket distribution">{CaseData.V.rows.map(({name,pct}) =>
              <div key={name}><dt>{name}</dt><dd>{pct}%</dd></div>
            )}</dl>
          </article>
        </section>
        <Layout.Close title="Build your first model.">
          <Layout.Btn href={start.href}>{start.label}</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="cases" />
      </main>
    </div>;
  }
};

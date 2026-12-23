import { CaseData } from "./CaseData.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const caseImages = {
  routing: { src: "/industries/precision-inspection.webp", alt: "Inspection probe poised above a machined steel flange", caption: "Illustrative precision inspection station" },
  extraction: { src: "/industries/distribution-substation.webp", alt: "Electrical distribution substation with transformer banks at dusk", caption: "Illustrative utility distribution site" },
};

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
          <p>From factory inspection records to credit agreements, explore how a smaller model can turn operational text into fields your team can verify. The sample outputs illustrate what to teach and check on a held-out set.</p>
          </div>
          <aside className="hypr-case-start">
            <h2>Start with one decision</h2>
            <p>Pick an input your team sees often, define the expected output, and keep a few examples aside so you can check how the model handles new inputs.</p>
          </aside>
        </header>
        <section className="hypr-case-grid" aria-label="Model workflow examples">
          {CaseData.e.map(workflow => {
            const image = caseImages[workflow.id];
            return <article className="hypr-case-card" id={workflow.id} key={workflow.id}>
            <p className="hypr-case-task">{workflow.stats[0].figure} <span aria-hidden="true">→</span> {workflow.stats[1].figure}</p>
            <h2>{workflow.title}</h2>
            <p>{workflow.dek}</p>
            {image && <figure className="hp-case-image">
              <img src={image.src} alt={image.alt} width={960} height={640} loading="lazy" decoding="async" />
              <figcaption>{image.caption}</figcaption>
            </figure>}
            <details open={workflow.id === "routing" || undefined}>
              <summary>View input and target output</summary>
              <dl className="hypr-case-example">
                <div><dt>Input</dt><dd>{workflow.example.input}</dd></div>
                <div><dt>Target output</dt><dd className="hp-case-output">{workflow.example.output}</dd></div>
              </dl>
              <p>{workflow.run}</p>
            </details>
            </article>;
          })}
          <article className="hypr-case-card hypr-holdout" id="autoresearch">
            <p className="hypr-case-task">Evaluation</p>
            <h2>{CaseData.V.title}</h2>
            <p>{CaseData.V.note}</p>
            <dl aria-label="Illustrative inspection report distribution">{CaseData.V.rows.map(({name,pct}) =>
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

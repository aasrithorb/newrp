import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const features = {
  data: {
    label: "Data & Models",
    title: "Show your AI what good work looks like.",
    lead: "Start with work your team already knows how to do. Bring past examples and the answers you trust. Hyperparameter helps you check what you have before you teach a model.",
    example: {
      title: "Teach it to read an inspection report",
      body: "A quality engineer records that a part is 0.18 mm over its limit. Show the model how your team would write that finding and when to flag it for a second look.",
      evidence: "If the inspector didn’t record a measurement, the answer should say it’s missing.",
    },
    steps: [
      ["Bring work you already trust", "Use reviewed reports, work notes, or examples you write yourself. You can also look for public examples you’re allowed to use."],
      ["Show what a good answer looks like", "Pair each example with the answer you’d want. Include difficult cases and situations where the safest answer is “we don’t know yet.”"],
      ["Check what’s in your examples", "Look for repeats, gaps, and answers your team disagrees on. Save some examples for later so you can see how the model handles work it hasn’t already seen."],
      ["Choose a model to start from", "Start with an existing model, then see how it does on your task today. That gives you something to compare with after training."],
    ],
    next: ["/training", "See how training works"],
    docs: ["/guides/llm-gpu-memory-calculator", "Read the data preparation guide"],
  },
  training: {
    label: "Training & Testing",
    title: "Teach an AI to do one job your way.",
    lead: "Fine-tuning means teaching an existing AI with examples of how your team works. Test it on fresh examples before you decide whether it does the job better.",
    example: {
      title: "Compare two company filings",
      body: "Teach a model to write the kind of earnings brief your analysts already use. Have it explain what changed in cash flow and debt and flag questions worth a closer look.",
      evidence: "Try the same new filings with both models. Have an analyst check the numbers and the dates in each brief.",
    },
    steps: [
      ["Choose one job worth improving", "Pick something your team does often and can judge clearly. Better might mean fewer wrong figures or less time spent rewriting a draft."],
      ["Review before you start", "See which examples will be used, which model will learn from them, and the estimated cost. Your team approves paid training before it starts."],
      ["Try it on work it hasn’t seen", "Give the original and trained models the same new examples. Check mistakes that could matter to the business as well as the overall result."],
      ["Use the version your team trusts", "Keep the results with the version you tested. When your team is happy with how it performs, use that version in Studio or connect it to an existing app."],
    ],
    next: ["/studio", "Build an app around the model"],
    docs: ["/guides/a100-vs-h100-training-cost", "Read the training guide"],
  },
  deployment: {
    label: "Run Your Model",
    title: "Put your trained model to work.",
    lead: "Use the model you tested in Studio or connect it to an app your team already uses. Cerebellum Cloud runs hosted models for Hyperparameter once the deployment is set up and approved.",
    example: {
      title: "Give a research team a filing review tool",
      body: "An analyst opens the tool and adds a new filing. The model drafts a brief in the firm’s format. The analyst checks the figures against the filing and decides what to investigate.",
      evidence: "If the filing leaves an important question unanswered, make it easy for the analyst to see and follow up.",
    },
    steps: [
      ["Pick the version your team tested", "Review how it did on real examples and choose the same version for the app."],
      ["Set it up to answer requests", "Your team reviews and approves the setup. When it’s ready, Studio or your own app can send the model a request and display its answer."],
      ["Try the app with everyday work", "Give it a few typical examples and a few awkward ones. Check the answers and see how the app behaves when it gets incomplete information."],
      ["See what happens after launch", "Review usage and how much it costs to run. If you train a new version, check how it performs before sending work to it."],
    ],
    next: ["/studio", "Use the model in Studio"],
    docs: ["/guides/cerebellum-cloud", "Read the hosting guide"],
  },
};

export function FeaturePage({ feature }) {
  const { label, title, lead, example, steps, next, docs } = features[feature];
  return (
    <div className={`hp ${FontClasses.geist}`}>
      <Layout.Header page={feature} />
      <main className="hp-main" id="content">
        <header className="hp-feature-hero">
          <div>
            <Layout.Label>{label}</Layout.Label>
            <h1 className="hp-h1">{title}</h1>
            <p>{lead}</p>
            <div className="hp-hero-cta">
              <Layout.Btn href={next[0]}>{next[1]}</Layout.Btn>
              <Layout.Btn href={docs[0]} tone="grey">{docs[1]}</Layout.Btn>
            </div>
          </div>
          <aside className="hp-feature-example">
            <h2>{example.title}</h2>
            <p>{example.body}</p>
            <p><strong>What to check.</strong> {example.evidence}</p>
          </aside>
        </header>
        <section className="hp-feature-detail" aria-labelledby="feature-steps-title">
          <h2 className="hp-h2" id="feature-steps-title">How it works</h2>
          <ol className="hp-feature-steps">
            {steps.map(([heading, body]) => (
              <li key={heading}><h3>{heading}</h3><p>{body}</p></li>
            ))}
          </ol>
        </section>
        <Layout.Close title="Bring a task your team repeats.">
          <Layout.Btn href={Content.links.meet}>Book a call</Layout.Btn>
          <Layout.Btn href="/docs" tone="grey">Browse the docs</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page={feature} />
      </main>
    </div>
  );
}

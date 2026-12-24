import { BenefitSection, ResearchResults } from "./Benefits.jsx";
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

const featureBenefits = {
  data: {
    title: "Make your standards teachable",
    items: [
      ["Use work your team has checked", "Pair the original work with the answer your team signed off on. If two reviewers would answer differently, settle the rule before teaching it to the model."],
      ["Decide what you need to share", "Remove names, account numbers, or anything unrelated to the job. If you use a public dataset, check the license and review a sample before you add it.", "/legal/privacy", "How Hyperparameter handles data"],
      ["Start without a labeled dataset", "Take a handful of real examples and write the answer you’d be comfortable sending to a colleague. Include difficult or incomplete cases before you build up a larger set."],
      ["Save an honest test", "If you teach the model with notes from one outage, use a different outage for testing. That shows whether it learned how to do the work when the facts change.", "/training", "See how to test a model"],
    ],
  },
  training: {
    title: "Know when training is worth it",
    items: [
      ["Pick a task with a clear answer", "For a ledger review, define what counts as a discrepancy and when the model should ask someone to check. A broad goal like “do accounting” leaves you without a clear way to judge the result."],
      ["Give your current process a fair shot", "Save the prompt or instructions you use today. Test it on exactly the same new work as the tuned model and score both with the same rules."],
      ["Watch the mistakes that matter most", "If a model is better on average but misses a large discrepancy, keep a person in that step or wait for a better result. Record which version passed and why."],
      ["Review the training spend first", "Your team can see the starting model, examples, and estimated cost before approving the run. If a general model already meets your quality and cost goals, you have a baseline to keep using.", "/pricing", "See what training costs"],
    ],
  },
  deployment: {
    title: "Make it available on your terms",
    items: [
      ["Choose what people open", "Give people a screen in Studio or connect the approved model to a tool they know. The team uses the same model version and instructions when it runs the task.", "/studio", "Explore Studio"],
      ["Keep credentials on the server", "When connecting an existing app, keep the project key in its server settings. The browser shows the result without receiving the project key."],
      ["Review the hosting setup", "Cerebellum Cloud is Hyperparameter’s sole hosted inference provider. Confirm who can access the deployment, where data can be processed, and which inputs are allowed before enabling it.", "/legal/privacy", "Read the privacy notice"],
      ["Test changes before switching versions", "Run representative requests again when you train a new version. Look at errors, response time, and usage as part of deciding which version to serve."],
    ],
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
        <BenefitSection {...featureBenefits[feature]} />
        {feature === "training" && <ResearchResults id="public-model-results" />}
        <Layout.Close title="Bring a task your team repeats.">
          <Layout.Btn href={Content.links.meet}>Book a call</Layout.Btn>
          <Layout.Btn href="/docs" tone="grey">Browse the docs</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page={feature} />
      </main>
    </div>
  );
}

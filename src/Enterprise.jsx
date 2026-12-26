import { useState } from "react";
import { CloudStack } from "./CloudStack.jsx";
import { BenefitSection } from "./Benefits.jsx";
import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const sections = [
  {
    id: "spot", name: "Choose the work", title: "Teach it how your firm reviews a lease.",
    lead: "Fine-tune the model on past matters your lawyers reviewed. Use the lease, the amendments, and the lawyer’s written reasoning to teach it which terms apply and when the answer is unclear.",
    check: "Teach it when to flag a conflict.",
    detail: "One amendment might change the notice period for a single renewal while leaving later renewals alone. Teach the model to show which clauses it relied on and flag conflicts it can’t resolve.",
    link: ["/data-hub", "Explore Data & Models"],
  },
  {
    id: "sandboxes", name: "Compare the results", title: "Test it on cases it hasn’t seen.",
    lead: "Give the trained model and the firm’s current approach the same unseen matters. Score whether each picked the right renewal term, cited the right clause, and caught exceptions.",
    check: "Keep the hardest cases in the test.",
    detail: "Keep whole matters out of training, including their amendments. Check missed deadlines and unsupported conclusions separately.",
    link: ["/training", "Explore training and testing"],
  },
  {
    id: "cloud", name: "Put it to work", title: "Give lawyers a first draft to review.",
    lead: "Build a small Studio app that shows the term the model thinks applies, the clauses behind it, and any questions it couldn’t settle.",
    check: "A lawyer makes the final call.",
    detail: "A lawyer checks the cited clauses and resolves open questions before advising the client.",
    link: ["/studio", "Explore Studio"],
  },
];

const decisions = [
  ["Teach it your way", "Use work your team has already checked to show the model what a good answer looks like."],
  ["See if it does a better job", "Try both on the same new work. See which makes fewer mistakes and costs less.", "/comparison", "See published comparisons"],
  ["Know what you’ll spend", "See the training price estimate up front. Count the time people spend checking the work as well as the cost of running the model.", "/pricing#cost-of-work", "Try the cost example"],
  ["Decide who can use it", "Choose who can approve training and when the model is ready for your team.", "/studio", "See what you can build"],
];

const safeguards = [
  ["Limit access to the project", "Decide who can see the project, approve spending, and let others use the model."],
  ["Know where data goes", "Check where your files will be stored and who handles them before you share anything sensitive. If we run your model for you, it runs on Cerebellum Cloud.", "/legal/privacy", "Read the privacy notice"],
  ["Keep access private", "People using your app can see the answer without getting access to your training files. Keep the key that connects your app to the model private.", "/deployment", "See how apps connect"],
  ["Keep people in the decision", "Show people when the model isn’t sure. Let your team make decisions that need a person’s judgment."],
];

const snapshots = [
  {
    label: "Quality",
    value: "67.2% vs 65.6%",
    detail: "In one published test, a smaller model trained for database questions got more answers right than a system using GPT-4o.",
    href: "/comparison",
    link: "See what they tested",
  },
  {
    label: "Cost",
    value: "$0.0035 vs $0.12",
    detail: "What each answer was estimated to cost in that test. Training was a separate cost.",
    href: "/pricing#cost-of-work",
    link: "Estimate the cost of your work",
  },
  {
    label: "Control",
    value: "Your team signs off",
    detail: "Your team decides who can see the data and when the model is ready to use. You can run models that work on your machine offline.",
    href: "#data-and-security",
    link: "See how access works",
  },
];

function EnterpriseSnapshot() {
  const [active, setActive] = useState(0);
  const snapshot = snapshots[active];
  return (
    <aside className="hypr-enterprise-summary hypr-enterprise-snapshot" aria-label="Quality, cost and control">
      <div className="hypr-snapshot-options" role="group" aria-label="Compare by">
        {snapshots.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>{label}</button>
        ))}
      </div>
      <div className="hypr-snapshot-answer" aria-live="polite" aria-atomic="true">
        <div key={snapshot.label}>
          <strong>{snapshot.value}</strong>
          <p>{snapshot.detail}</p>
        </div>
      </div>
      <a className="hypr-snapshot-link" href={snapshot.href}>{snapshot.link} <span aria-hidden="true">→</span></a>
    </aside>
  );
}

export const Enterprise = {
  default: function EnterprisePage() {
    return <div className={`hp hypr-enterprise ${FontClasses.geist}`}>
      <Layout.Header page="enterprise" />
      <main className="hp-main" id="content">
        <header className="hypr-enterprise-intro">
          <div>
            <Layout.Label>Hyperparameter for enterprise</Layout.Label>
            <h1 className="hp-h1">Train AI for the work your team does every day.</h1>
            <p>Use your company’s data to teach a model one job. See if it gets more right and costs less before you put it to work.</p>
            <div className="hp-hero-cta">
              <Layout.Btn href={Content.links.meet}>{Content.booking.label}</Layout.Btn>
              <Layout.Btn href="/comparison" tone="grey">See the results</Layout.Btn>
            </div>
          </div>
          <EnterpriseSnapshot />
        </header>
        <BenefitSection id="enterprise-advantages" title="Why build your own model?" items={decisions} />
        <section className="hypr-chapters hypr-enterprise-story" aria-labelledby="enterprise-story-title">
          <header>
            <h2 className="hp-h2" id="enterprise-story-title">When a lease and its amendments disagree</h2>
            <p>Train a model on how the firm works out which renewal terms apply across a lease and its amendments.</p>
          </header>
          <div className="hypr-enterprise-story-grid">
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
        </section>
        <BenefitSection id="benchmarks" title="See what smaller models can do" items={[
          ["See which model got more right", "Public studies have tested smaller models against GPT on jobs like checking train fares and answering database questions.", "/comparison", "See the results"],
          ["Work out what you could save", "Compare what you spend today with what a trained model might cost, including the time your team spends checking answers.", "/pricing#cost-of-work", "Try the calculator"],
        ]} />
        <BenefitSection id="data-and-security" title="Your team decides who has access" items={safeguards} />
        <CloudStack />
        <section className="hp-feature-detail hypr-enterprise-faq" aria-labelledby="enterprise-pilot-title">
          <h2 className="hp-h2" id="enterprise-pilot-title">Before your first project</h2>
          <details>
            <summary>What should we bring?</summary>
            <p>One job your team does often, data you have permission to use, and someone who knows what a good answer looks like. A sample with private details removed is enough to get started.</p>
          </details>
          <details>
            <summary>Can we try it before we switch?</summary>
            <p>Yes. Run both on the same new work, then compare errors, time spent checking the work, and cost. Check the rare mistakes separately before you decide whether to switch.</p>
          </details>
          <details>
            <summary>Can we run the model offline?</summary>
            <p>Yes. A model that works on your machine can run without the internet once you have the files.</p>
          </details>
        </section>
        <Layout.Close title="Tell us what you want to teach your model.">
          <Layout.Btn href={Content.links.meet}>{Content.booking.label}</Layout.Btn>
          <Layout.Btn to={Content.links.contact} tone="grey">Contact us</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="enterprise" />
      </main>
    </div>;
  }
};

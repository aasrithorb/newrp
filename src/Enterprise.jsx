import { useState } from "react";
import { CloudStack } from "./CloudStack.jsx";
import { BenefitSection } from "./Benefits.jsx";
import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const sections = [
  {
    id: "spot", name: "Choose the work", title: "Train it on your firm’s past cases.",
    lead: "Fine-tune an internal model on case files, briefs, and review notes your firm is allowed to use. Show it how your lawyers decide which facts matter, build an argument, and address the strongest point on the other side.",
    check: "Teach it how your lawyers make the call.",
    detail: "A partner’s notes can show why the firm dropped an argument that looked strong at first. Those decisions teach the model what your team looks for in a new case.",
    link: ["/data-hub", "Explore Data & Models"],
  },
  {
    id: "sandboxes", name: "Compare the results", title: "See how it handles a new case.",
    lead: "Give the model a new case file and ask for an internal case memo. Have a lawyer check whether it found the facts that matter, supported its argument, and spotted what the other side might say.",
    check: "Check more than writing style.",
    detail: "Keep entire cases out of training for the test. Count missed issues, wrong citations, and claims the case file doesn’t support.",
    link: ["/training", "Explore training and testing"],
  },
  {
    id: "cloud", name: "Put it to work", title: "Put it to work inside the firm.",
    lead: "Build an internal Studio app where lawyers can add a case file and get a memo in the firm’s format. Show the supporting sources and the questions the team still needs to answer.",
    check: "A lawyer makes the final call.",
    detail: "A lawyer checks the sources, resolves open questions, and decides what goes into the firm’s advice.",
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
            <h2 className="hp-h2" id="enterprise-story-title">Train an internal model that learns how your firm builds a case</h2>
            <p>Say a litigation firm wants a head start on new cases. It trains a model on its own past work so the first case memo reflects how its lawyers review evidence, weigh arguments, and write for each other.</p>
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

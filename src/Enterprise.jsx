import { useState } from "react";
import { CloudStack } from "./CloudStack.jsx";
import { BenefitSection, CostOfWork, ResearchResults } from "./Benefits.jsx";
import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const sections = [
  {
    id: "spot", name: "Choose the work", title: "Start with a job your team knows well.",
    lead: "Start with work that adds up. A factory team could teach a model to read inspection reports and flag parts outside its tolerances.",
    check: "Who knows what a good answer looks like?",
    detail: "Have the quality team choose reports it trusts and mark which mistakes would stop a batch from shipping.",
    link: ["/data-hub", "Explore Data & Models"],
  },
  {
    id: "sandboxes", name: "Compare the results", title: "See how it does before committing.",
    lead: "Give the trained model and your current process the same new work. Count the mistakes, time the review, and see which approach costs less.",
    check: "What would make you keep using it?",
    detail: "Pick a target before you start. Check rare, serious mistakes separately so they stay visible.",
    link: ["/training", "Explore training and testing"],
  },
  {
    id: "cloud", name: "Put it to work", title: "Give your team a tool they can use.",
    lead: "Put the version your team approved into a small Studio app or connect it to a tool your team already uses.",
    check: "What should people verify themselves?",
    detail: "Make it clear when the app needs a human decision. A quality engineer can review the model’s findings before signing off on a batch.",
    link: ["/studio", "Explore Studio"],
  },
];

const decisions = [
  ["Train for your standards", "Teach a model how your team checks a report, applies a rule, or handles a missing answer. Use work you’ve already reviewed."],
  ["Prove it on your work", "Test the trained model and your current approach on the same new work. Keep the one that gets the answers right at the cost you need.", "/comparison", "See published comparisons"],
  ["Know the cost before you scale", "Approve the training estimate before you spend. Then measure the full cost of each finished job, including the time people spend checking it.", "/pricing#cost-of-work", "Try the cost example"],
  ["Keep control of the rollout", "Decide who approves training and which model goes live. Use that version in Studio or in an app your team already knows.", "/studio", "See what you can build"],
];

const safeguards = [
  ["Limit access to the project", "Workspaces separate project access and billing. Use workspace roles to decide who can open the project and who can approve a paid training run or a model release."],
  ["Know where data goes", "Training and storage depend on project setup. For hosted model requests, Hyperparameter uses Cerebellum Cloud. Review provider access, permitted data, retention, and processing region before sharing sensitive material.", "/legal/privacy", "Read the privacy notice"],
  ["Keep app keys private", "If you connect an app directly, keep the project key on your server. People using the app should get the result they need without seeing the model’s credentials or the project files.", "/deployment", "See how apps connect"],
  ["Keep people in the decision", "Design the app to flag missing answers and send consequential decisions for review. For example, an engineer can check the source measurements before releasing a flagged batch."],
];

const snapshots = [
  {
    label: "Quality",
    value: "67.2% vs 65.6%",
    detail: "Correct database answers from a fine-tuned 7B system and a GPT-4o system in the 2026 OpenSQL study.",
    href: "/comparison",
    link: "See the benchmark",
  },
  {
    label: "Cost",
    value: "$0.0035 vs $0.12",
    detail: "Estimated cost per question in the same OpenSQL comparison. Training costs are separate.",
    href: "/pricing#cost-of-work",
    link: "Estimate the cost of your work",
  },
  {
    label: "Control",
    value: "Your team signs off",
    detail: "Choose who can open a project and approve training or a release. Compatible models can run offline on your own machine.",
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
            <h1 className="hp-h1">A better model for the work you do at scale.</h1>
            <p>Train on your own data. Beat your current process on quality or cost, then put the model into a tool your team can use. You decide what ships.</p>
            <div className="hp-hero-cta">
              <Layout.Btn href={Content.links.meet}>{Content.booking.label}</Layout.Btn>
              <Layout.Btn href="/comparison" tone="grey">See the results</Layout.Btn>
            </div>
          </div>
          <EnterpriseSnapshot />
        </header>
        <BenefitSection id="enterprise-advantages" title="From your data to a model your team can trust" items={decisions} />
        <section className="hypr-chapters hypr-enterprise-story" aria-labelledby="enterprise-story-title">
          <header>
            <h2 className="hp-h2" id="enterprise-story-title">How a factory team could put it to work</h2>
            <p>Follow one job from the inspection report to the engineer’s final check.</p>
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
        <ResearchResults id="benchmarks" />
        <CostOfWork />
        <BenefitSection id="data-and-security" title="Who can access your data and approve changes?" items={safeguards} />
        <CloudStack />
        <section className="hp-feature-detail hypr-enterprise-faq" aria-labelledby="enterprise-pilot-title">
          <h2 className="hp-h2" id="enterprise-pilot-title">Before your first project</h2>
          <details>
            <summary>What should we bring?</summary>
            <p>One job your team does often, data you have permission to use, and someone who knows what a good answer looks like. A redacted sample is enough to start a conversation.</p>
          </details>
          <details>
            <summary>Can we try it before replacing our current workflow?</summary>
            <p>Yes. Run both on the same new work, then compare errors, time spent checking the work, and cost. Check the rare mistakes separately before you decide whether to switch.</p>
          </details>
          <details>
            <summary>Can we run the model offline?</summary>
            <p>Yes, if the model works with your local setup. Once you have the model files on your machine, it can answer requests offline. Hosted model runs use Cerebellum Cloud.</p>
          </details>
        </section>
        <Layout.Close title="Bring us the job your team wants to do better.">
          <Layout.Btn href={Content.links.meet}>{Content.booking.label}</Layout.Btn>
          <Layout.Btn to={Content.links.contact} tone="grey">Contact us</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="enterprise" />
      </main>
    </div>;
  }
};

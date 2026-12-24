import { CloudStack } from "./CloudStack.jsx";
import { BenefitSection, CostOfWork, ResearchResults } from "./Benefits.jsx";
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

const decisions = [
  ["Own the standard for one task", "A quality team can teach the model to apply its own measurement rules. A lending team can teach it how to check which reporting requirement applies after an amendment. The team supplies examples, sets the passing criteria, and decides which cases a person must review."],
  ["Decide using side-by-side evidence", "Test the everyday cases and the expensive mistakes on the exact same new work. Hyperparameter can compare the trained model with its starting version. Your team can use the same cases to score its Claude, GPT, or manual process and decide what to keep.", "/training", "How model testing works"],
  ["Approve spending before people run it", "A reviewer sees the training plan and estimate before allowing a paid run. Once you’ve tested the model, compare its running cost and the time people spend checking its work. Start with a volume that makes the potential savings measurable.", "/pricing", "See how pricing works"],
  ["Ship the version you tested", "Keep the model version with its test results. Build a small tool in Studio or connect the approved version to an existing app. When you retrain, your team has a record of which version it was using and which one it should test next.", "/studio", "See how Studio uses your model"],
];

const safeguards = [
  ["Limit access to the project", "Workspaces separate project access and billing. Use workspace roles to decide who can open the project and who can approve a paid training run or a model release."],
  ["Know where data goes", "Training and storage depend on project setup. For hosted model requests, Hyperparameter uses Cerebellum Cloud. Review provider access, permitted data, retention, and processing region before sharing sensitive material.", "/legal/privacy", "Read the privacy notice"],
  ["Keep app keys private", "If you connect an app directly, keep the project key on your server. People using the app should get the result they need without seeing the model’s credentials or the project files.", "/deployment", "See how apps connect"],
  ["Keep people in the decision", "Design the app to flag missing answers and send consequential decisions for review. For example, an engineer can check the source measurements before releasing a flagged batch."],
];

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
            <p>What you should be able to decide before rolling out your first model.</p>
            <ol className="hp-enterprise-lineage">
              <li><b>Quality</b><small>Which mistakes can your team accept?</small></li>
              <li><b>Cost</b><small>What will a completed job cost?</small></li>
              <li><b>Access</b><small>Who can see the work and approve it?</small></li>
            </ol>
            <nav aria-label="Enterprise workflow">
              {sections.map(({ id, name }) => <a href={`#${id}`} key={id}>{name}<span aria-hidden="true">↓</span></a>)}
            </nav>
          </div>
        </header>
        <BenefitSection title="Why teams choose Hyperparameter" lead="Train a model for a job you can define clearly. Then decide what to spend, who can sign off, and how the result becomes part of the work." items={decisions} />
        <BenefitSection id="data-and-security" title="Who can access your data and approve changes?" items={safeguards} />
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
        <ResearchResults id="benchmarks" />
        <CostOfWork />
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

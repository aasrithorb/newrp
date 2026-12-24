import { CostOfWork } from "./Benefits.jsx";
import { CloudStack } from "./CloudStack.jsx";
import { ComputeComparison } from "./ComputeComparison.jsx";
import { estimateGpuCost, gpuReferenceRates } from "./GpuReference.js";
import * as React from "react";
import { Rates } from "./Rates.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import * as Links from "./router.jsx";
import { Layout } from "./Layout.jsx";
export let Pricing;
const referenceCard = {
  version: 1, minimumMinutes: 0, cpus: [],
  gpus: gpuReferenceRates,
};
function TrainingCostTable({ card: e }) {
  return (
    <section className="hp-pr-examples" id="gpu-costs" aria-labelledby="gpu-costs-heading">
      <div className="hp-pr-head">
        <h2 className="hp-h2" id="gpu-costs-heading">
          {"Compare GPU costs"}
        </h2>
        <p className="hp-sec-intro">
          A GPU-hour is one GPU running for one hour. Multiply the GPU count by the elapsed hours and the reference hourly rate. The approved training package shows the estimate for its exact configuration.
        </p>
      </div>
      <div className="hp-pr-table">
        <table>
          <caption className="hp-sr">
            {"Estimated cost in US dollars for one GPU at each duration"}
          </caption>
          <thead>
            <tr>
              <th scope="col">{"GPU"}</th>
              {Rates.V.map((e) => (
                <th key={e} scope="col">
                  {e}
                  {" min"}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {e.gpus.map((t) => (
              <tr key={`${t.chip}-${t.memoryGb}`}>
                <th scope="row">
                  {t.chip}
                  {" · "}
                  <span>
                    {t.memoryGb}
                    {" GB"}
                  </span>
                </th>
                {Rates.V.map((r) => (
                  <td key={r}>{estimateGpuCost(r / 60, t.usdPerHour)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {e.cpus.length > 0 && (
          <noscript>
            <p>{"CPU jobs per hour"}</p>
            <ul>
              {e.cpus.map((e) => (
                <li key={e.chip}>
                  {e.chip}
                  {" · "}
                  {e.memoryGb}
                  {" GB RAM · "}
                  {Rates.formatPrice(e.usdPerHour)}
                </li>
              ))}
            </ul>
          </noscript>
        )}
      </div>
      <p className="hp-sec-intro">
        <Links.default href="/guides/cloud-gpu-price-comparison">
          {"How prepaid billing works"}
        </Links.default>
        {" · "}
        <Links.default href="/guides/spot-gpu-cost-calculator">
          {"Check workspace roles and credit"}
        </Links.default>
      </p>
    </section>
  );
}
let w = [
    {
      id: "hour",
      label: "Hour",
      seconds: 3600,
      digits: 2,
    },
    {
      id: "minute",
      label: "Minute",
      seconds: 60,
      digits: 5,
    },
    {
      id: "second",
      label: "Second",
      seconds: 1,
      digits: 7,
    },
  ],
  v = (e, s = 2) =>
    `$${e.toLocaleString("en-US", {
      minimumFractionDigits: s,
      maximumFractionDigits: s,
    })}`,
  k = [
    0, 1, 15, 30, 45, 60, 120, 300, 600, 900, 1200, 1800, 2700, 3600, 5400, 7200, 10800, 14400, 21600, 28800,
    43200, 64800, 86400,
  ],
  P = [...k, 172800, 259200, 604800],
  C = k.indexOf(10800),
  G = (e, s) => `${e} ${s}${1 === e ? "" : "s"}`;
let $ = (e) => `${e.chip}-${e.memoryGb}`;
function M(e) {
  let s = Rates.U(e.chip);
  return null === s ? e.chip : G(s, "vCPU");
}
function U(e) {
  if (!e) return "0 min";
  return e >= 86400 && e % 86400 == 0
    ? G(e / 86400, "day")
    : e >= 3600
      ? [G(Math.floor(e / 3600), "hour"), e % 3600 ? U(e % 3600) : ""].filter(Boolean).join(" ")
      : e % 60
        ? e < 60
          ? `${e} sec`
          : `${Math.floor(e / 60)} min ${e % 60} sec`
        : `${e / 60} min`;
}
function F({ label: e, name: r, value: a, max: n, step: i = 1, onChange: l, times: o }) {
  let d = React.useId(),
    c = (e) => U(o ? o[e] : e);
  return (
    <div className="hp-pr-time">
      <label htmlFor={d} className="hp-pr-est-label">
        {e}
        <span className="hp-pr-est-span">{c(a)}</span>
      </label>
      <input
        id={d}
        type="range"
        className="hp-pr-range"
        aria-label={r}
        aria-valuetext={c(a)}
        min={0}
        max={n}
        step={i}
        value={a}
        style={{
          "--p": `${(a / n) * 100}%`,
        }}
        onChange={(e) => l(Number(e.target.value))}
      />
      <div className="hp-pr-bounds" aria-hidden="true">
        <span>{c(0)}</span>
        <span>{c(n)}</span>
      </div>
    </div>
  );
}
function T({ cost, detail: t, label: r }) {
  return (
    <div className="hp-pr-total" aria-live="polite" aria-atomic="true">
      <div>
        {"Estimated cost"}
        <p>{t}</p>
      </div>
      <output aria-label={r}>{cost}</output>
    </div>
  );
}
function A() {
  const [training, setTraining] = React.useState(C);
  const [evaluation, setEvaluation] = React.useState(k.indexOf(1800));
  const seconds = k[training] + k[evaluation];
  const { usdPerHour, memoryGb } = gpuReferenceRates[0];
  return <div className="hp-pr-card hp-pr-sandbox" role="group" aria-label="T4 budget estimate">
    <div className="hp-pr-card-top"><h2 className="hp-pr-card-title">Estimate a T4 run</h2><span>USD</span></div>
    <div className="hp-pr-machine"><span>NVIDIA T4 · {memoryGb} GB</span><strong>{v(usdPerHour)} / hour</strong></div>
    <F label="Training time" name="Training time" value={training} max={k.length-1} times={k} onChange={setTraining}/>
    <F label="Evaluation time" name="Evaluation time" value={evaluation} max={k.length-1} times={k} onChange={setEvaluation}/>
    <T label="Estimated GPU budget" cost={estimateGpuCost(seconds / 3600, usdPerHour)} detail={`${U(seconds)} combined at ${v(usdPerHour)} per GPU-hour`}/>
  </div>;
}
function E({ card: e, hidden: r }) {
  let a = React.useId(),
    n = [...e.gpus, ...e.cpus],
    i = [
      {
        label: "GPUs",
        note: "Reference rates",
        rows: e.gpus,
        from: 0,
      },
      {
        label: "CPU machines",
        note: "No GPU",
        rows: e.cpus,
        from: e.gpus.length,
      },
    ].filter((e) => e.rows.length > 0),
    [o, d] = React.useState("hour"),
    [c, u] = React.useState($(e.gpus[0])),
    [h, m] = React.useState(1),
    [p, b] = React.useState(C),
    x = w.find((e) => e.id === o),
    y = n.find((e) => $(e) === c) ?? e.gpus[0],
    j = null !== Rates.U(y.chip),
    f = j ? 1 : h,
    estimatedCost = estimateGpuCost(f * P[p] / 3600, y.usdPerHour),
    k = j ? `${M(y)}, ${y.memoryGb} GB, no GPU` : `${f} \xd7 ${y.chip} ${y.memoryGb} GB`;
  return (
    <div className="hp-pr-rates" hidden={r}>
      <div className="hp-pr-card" role="group" aria-label="Job cost estimate">
        <div className="hp-pr-card-top">
          <h2 className="hp-pr-card-title">{"Job rates"}</h2>
          <div className="hp-pr-seg" role="group" aria-label="Job rate unit">
            {w.map((e) => (
              <button key={e.id} type="button" aria-pressed={o === e.id} onClick={() => d(e.id)}>
                {e.label}
              </button>
            ))}
          </div>
        </div>
        <div className="hp-pr-rows" role="radiogroup" aria-label="Machine for the estimate">
          {i.map((e) => (
            <React.Fragment key={e.label}>
              <p className="hp-pr-group">
                <span>{e.label}</span>
                <span>{e.note}</span>
              </p>
              {e.rows.map((t, r) => (
                <label
                  key={$(t)}
                  className="hp-pr-row"
                  style={{
                    "--i": e.from + r,
                  }}
                >
                  <input
                    type="radio"
                    className="hp-sr"
                    name={`${a}-chip`}
                    checked={$(t) === $(y)}
                    onChange={() => u($(t))}
                  />
                  <span className="hp-pr-chip">
                    <i className="hp-pr-dot" aria-hidden="true" />
                    {M(t)}
                  </span>
                  <span className="hp-pr-mem">
                    {t.memoryGb}
                    {" GB"}
                  </span>
                  <span key={o} className="hp-pr-rate">
                    {v((t.usdPerHour * x.seconds) / 3600, x.digits)}
                    <span className="hp-sr">
                      {" per "}
                      {o}
                    </span>
                  </span>
                </label>
              ))}
            </React.Fragment>
          ))}
        </div>
        <div className="hp-pr-est">
          <div className={`hp-pr-est-controls${j ? " is-cpu" : ""}`}>
            {!j && (
              <div className="hp-pr-est-field">
                <span className="hp-pr-est-label" id={`${a}-gpus`}>
                  {"GPUs"}
                </span>
                <div className="hp-pr-step" role="group" aria-labelledby={`${a}-gpus`}>
                  <button
                    type="button"
                    aria-label="One GPU fewer"
                    disabled={h <= 1}
                    onClick={() => m((e) => Math.max(1, e - 1))}
                  >
                    {"−"}
                  </button>
                  <output aria-live="polite">{h}</output>
                  <button
                    type="button"
                    aria-label="One GPU more"
                    disabled={h >= 8}
                    onClick={() => m((e) => Math.min(8, e + 1))}
                  >
                    {"+"}
                  </button>
                </div>
              </div>
            )}
            <F label="Run time" name="Job run time" value={p} max={P.length - 1} times={P} onChange={b} />
          </div>
        </div>
        {!j && f > 1 && (
          <p className="hp-pr-capacity">
            {"Check "}
            <code>{"the training package"}</code>
            {" for available GPU counts before you launch."}
          </p>
        )}
        <T label="Estimated job cost" cost={estimatedCost} detail={`${k} \xb7 ${U(P[p])} estimated`} />
      </div>
    </div>
  );
}

function CostPlanning({ planner }) {
  const [view, setView] = React.useState("sandboxes");

  React.useEffect(() => {
    function openFromLink() {
      const id = window.location.hash.slice(1);
      if (["cost-planning", "sandboxes", "jobs", "gpu-costs", "provider-comparison"].includes(id)) {
        planner.current.open = true;
        if (id === "jobs" || id === "sandboxes") setView(id);
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      }
    }
    openFromLink();
    window.addEventListener("hashchange", openFromLink);
    return () => window.removeEventListener("hashchange", openFromLink);
  }, [planner]);

  const quick = view === "sandboxes";
  return (
    <details className="hp-cost-planning" id="cost-planning" ref={planner}>
      <summary><span>Training cost tools</span><span className="hp-cost-action" aria-hidden="true" /></summary>
      <p>Training usually rents time on a computer with a GPU, a chip built for this kind of work. Use the tools below to see how the cost changes with the machine and the time you use it.</p>
      <div className="hp-price-workbench" aria-label="Training estimator">
        <div className="hp-pr-seg hp-pr-products" role="group" aria-label="Training estimate views">
          <button id="sandboxes" type="button" aria-pressed={quick} onClick={() => setView("sandboxes")}>
            Quick estimate
          </button>
          <button id="jobs" type="button" aria-pressed={!quick} onClick={() => setView("jobs")}>
            GPU rates
          </button>
        </div>
        <div className="hp-pr-rates" hidden={!quick}><A /></div>
        <E card={referenceCard} hidden={quick} />
      </div>
      <TrainingCostTable card={referenceCard} />
      <ComputeComparison />
    </details>
  );
}

Pricing = {
  default: function PricingPage() {
    const booking = Hooks.useBookingLink();
    const planner = React.useRef(null);
    return (
      <div className={`hp hp-pr ${FontClasses.geist}`}>
        <Layout.Header page="pricing" />
        <main className="hp-main" id="content">
          <header className="hp-feature-hero">
            <div>
              <Layout.Label>Pricing</Layout.Label>
              <h1 className="hp-h1">Know what you’ll pay for.</h1>
              <p>See the estimated cost before you approve training. When you build in Studio around a model you’ve trained, there’s no separate app-builder subscription.</p>
              <div className="hp-hero-cta">
                <Layout.Btn href={booking.href}>{booking.label}</Layout.Btn>
                <a className="hp-btn hp-btn-grey" href="#cost-planning" onClick={() => { planner.current.open = true; }}>Estimate training cost</a>
              </div>
            </div>
            <aside className="hp-feature-example">
              <h2>What happens to your training credit?</h2>
              <p>When you approve a paid run, we set aside part of your workspace credit. After the run, you can see what it actually cost. Any unused amount goes back to your balance.</p>
            </aside>
          </header>
          <section className="hp-feature-detail" aria-labelledby="product-costs-title">
            <h2 className="hp-h2" id="product-costs-title">What can cost money?</h2>
            <div className="hp-feature-steps">
              <div><h3>Teaching your model</h3><p>Training uses rented computer time. The estimate depends on the machine and how long it runs.</p></div>
              <div><h3>Running your model</h3><p>When people use your app, it can send requests to your trained model. Hosted model usage can be billed separately. The cost depends on the model and how much you use it.</p></div>
              <div><h3>Building in Studio</h3><p>Use the model you’ve already trained without a separate app-builder subscription. You can try the workflow, save it, and export a browser app you’ve built.</p></div>
              <div><h3>Hosting your app elsewhere</h3><p>If you use an external service to host your app or store files, check what it charges separately.</p></div>
            </div>
            <a href="/legal/billing-refunds">Read the billing and refunds policy</a>
          </section>
          <CostOfWork />
          <CostPlanning planner={planner} />
          <CloudStack />
          <Layout.Close title="Talk through the cost of your project.">
            <Layout.Btn href={booking.href}>{booking.label}</Layout.Btn>
          </Layout.Close>
          <Layout.Footer page="pricing" />
        </main>
      </div>
    );
  },
};

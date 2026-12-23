import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { IconFactory } from "./IconFactory.jsx";
import { Plans } from "./Plans.jsx";
import { Rates } from "./Rates.jsx";
import { PlanLinks } from "./PlanLinks.jsx";
import { PlanText } from "./PlanText.jsx";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import * as Links from "./router.jsx";
import { URLs } from "./URLs.jsx";
import { Motion } from "./Motion.jsx";
import { Layout } from "./Layout.jsx";
export let Pricing;
let a = IconFactory.f("box", [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay",
      },
    ],
    [
      "path",
      {
        d: "m3.3 7 8.7 5 8.7-5",
        key: "g66t2b",
      },
    ],
    [
      "path",
      {
        d: "M12 22V12",
        key: "d0xqtd",
      },
    ],
  ]),
  n = IconFactory.f("circle-play", [
    [
      "path",
      {
        d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",
        key: "kmsa83",
      },
    ],
    [
      "circle",
      {
        cx: "12",
        cy: "12",
        r: "10",
        key: "1mglay",
      },
    ],
  ]);
const referenceCard = {
  version: 1, minimumMinutes: 0, cpus: [],
  gpus: [
    {chip: "T4", memoryGb: 16, usdPerHour: 0.59},
    {chip: "L4", memoryGb: 24, usdPerHour: 0.80},
    {chip: "A10G", memoryGb: 24, usdPerHour: 1.10},
    {chip: "A100", memoryGb: 40, usdPerHour: 3.73},
  ],
};
function y({ card: e }) {
  return (
    <section className="hb-pr-examples" id="gpu-costs" aria-labelledby="gpu-costs-heading">
      <div className="hb-pr-head">
        <h2 className="hb-h2" id="gpu-costs-heading">
          {"Compare GPU costs"}
        </h2>
        <p className="hb-sec-intro">
          Compare the reference cost of one GPU for the same duration. Your training package contains the estimate for your actual configuration.
        </p>
      </div>
      <div className="hb-pr-table">
        <table>
          <caption className="hb-sr">
            {"Cost in US dollars for one GPU by running time, job rate card v"}
            {e.version}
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
                  {" job "}
                  <span>
                    {t.memoryGb}
                    {" GB"}
                  </span>
                </th>
                {Rates.V.map((r) => (
                  <td key={r}>{Rates.r(e, t, r)}</td>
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
      <p className="hb-sec-intro">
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
function g({ parts: e }) {
  return (
    <JSX.Fragment>
      {e.map((e, r) => (
        <React.Fragment key={r}>
          {"string" == typeof e ? e : <span className="hb-pr-keep">{e.keep}</span>}
        </React.Fragment>
      ))}
    </JSX.Fragment>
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
  N = (e) => (e > 0 && e < 1e4 ? "< $0.01" : v(e / 1e6)),
  k = [
    1, 15, 30, 45, 60, 120, 300, 600, 900, 1200, 1800, 2700, 3600, 5400, 7200, 10800, 14400, 21600, 28800,
    43200, 64800, 86400,
  ],
  P = [...k, 172800, 259200, 604800],
  C = k.indexOf(10800),
  G = (e, s) => `${e} ${s}${1 === e ? "" : "s"}`;
function S(e) {
  return e >= 1440 && e % 1440 == 0
    ? G(e / 1440, "day")
    : e >= 60 && e % 60 == 0
      ? G(e / 60, "hour")
      : G(e, "minute");
}
let $ = (e) => `${e.chip}-${e.memoryGb}`;
function M(e) {
  let s = Rates.U(e.chip);
  return null === s ? e.chip : G(s, "vCPU");
}
function U(e) {
  return e >= 86400 && e % 86400 == 0
    ? G(e / 86400, "day")
    : e >= 3600
      ? G(e / 3600, "hour")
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
    <div className="hb-pr-time">
      <label htmlFor={d} className="hb-pr-est-label">
        {e}
        <span className="hb-pr-est-span">{c(a)}</span>
      </label>
      <input
        id={d}
        type="range"
        className="hb-pr-range"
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
      <div className="hb-pr-bounds" aria-hidden="true">
        <span>{c(0)}</span>
        <span>{c(n)}</span>
      </div>
    </div>
  );
}
function T({ micros: e, detail: t, label: r }) {
  return (
    <div className="hb-pr-total" aria-live="polite" aria-atomic="true">
      <div>
        {"Estimated cost"}
        <p>{t}</p>
      </div>
      <output aria-label={r}>{N(e)}</output>
    </div>
  );
}
function A() {
  const [training, setTraining] = React.useState(C);
  const [evaluation, setEvaluation] = React.useState(k.indexOf(1800));
  const seconds = k[training] + k[evaluation];
  return <div className="hb-pr-card hb-pr-sandbox" role="group" aria-label="T4 budget estimate">
    <div className="hb-pr-card-top"><h2 className="hb-pr-card-title">Estimate a T4 run</h2><span>USD</span></div>
    <div className="hb-pr-machine"><span>NVIDIA T4 · 16 GB</span><strong>$0.59 / hour</strong></div>
    <F label="Training time" name="Training time" value={training} max={k.length-1} times={k} onChange={setTraining}/>
    <F label="Evaluation time" name="Evaluation time" value={evaluation} max={k.length-1} times={k} onChange={setEvaluation}/>
    <T label="Estimated GPU budget" micros={Math.round(seconds * 590000 / 3600)} detail="Combined time at the T4 reference rate"/>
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
    g = P[p] / 60,
    N = Rates.microdollars(f, y.usdPerHour, g),
    k = j ? `${M(y)}, ${y.memoryGb} GB, no GPU` : `${f} \xd7 ${y.chip} ${y.memoryGb} GB`;
  return (
    <div className="hb-pr-rates" hidden={r}>
      <div className="hb-pr-card" role="group" aria-label="Job cost estimate">
        <div className="hb-pr-card-top">
          <h2 className="hb-pr-card-title">{"Job rates"}</h2>
          <div className="hb-pr-seg" role="group" aria-label="Job rate unit">
            {w.map((e) => (
              <button key={e.id} type="button" aria-pressed={o === e.id} onClick={() => d(e.id)}>
                {e.label}
              </button>
            ))}
          </div>
        </div>
        <div className="hb-pr-rows" role="radiogroup" aria-label="Machine for the estimate">
          {i.map((e) => (
            <React.Fragment key={e.label}>
              <p className="hb-pr-group">
                <span>{e.label}</span>
                <span>{e.note}</span>
              </p>
              {e.rows.map((t, r) => (
                <label
                  key={$(t)}
                  className="hb-pr-row"
                  style={{
                    "--i": e.from + r,
                  }}
                >
                  <input
                    type="radio"
                    className="hb-sr"
                    name={`${a}-chip`}
                    checked={$(t) === $(y)}
                    onChange={() => u($(t))}
                  />
                  <span className="hb-pr-chip">
                    <i className="hb-pr-dot" aria-hidden="true" />
                    {M(t)}
                  </span>
                  <span className="hb-pr-mem">
                    {t.memoryGb}
                    {" GB"}
                  </span>
                  <span key={o} className="hb-pr-rate">
                    {v((t.usdPerHour * x.seconds) / 3600, x.digits)}
                    <span className="hb-sr">
                      {" per "}
                      {o}
                    </span>
                  </span>
                </label>
              ))}
            </React.Fragment>
          ))}
        </div>
        <div className="hb-pr-est">
          <div className={`hb-pr-est-controls${j ? " is-cpu" : ""}`}>
            {!j && (
              <div className="hb-pr-est-field">
                <span className="hb-pr-est-label" id={`${a}-gpus`}>
                  {"GPUs"}
                </span>
                <div className="hb-pr-step" role="group" aria-labelledby={`${a}-gpus`}>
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
          <p className="hb-pr-capacity">
            {"Check "}
            <code>{"the training package"}</code>
            {" for available GPU counts before you launch."}
          </p>
        )}
        <T label="Estimated job cost" micros={N} detail={`${k} \xb7 ${U(P[p])} estimated`} />
      </div>
    </div>
  );
}
function R({ id: e, name: t, toggle: r, price: a, lead: n, action: i, label: l, items: o }) {
  return (
    <article className="hb-pr-plan" aria-labelledby={`hb-pr-${e}`}>
      <div className="hb-pr-plan-top">
        <h3 className="hb-pr-name" id={`hb-pr-${e}`}>
          {t}
        </h3>
        {r}
      </div>
      <div className="hb-pr-price">{a}</div>
      <p className="hb-pr-plan-lead">{n}</p>
      <div className="hb-pr-action">{i}</div>
      <p className="hb-pr-includes">{l}</p>
      <ul className="hb-pr-list">
        {o.map((e) => (
          <li key={e}>
            <strong>{e}</strong>
            
          </li>
        ))}
      </ul>
    </article>
  );
}
Pricing = {
  default: function () {
    let e,
      r = Hooks.useReducedMotion(),
      l = Motion.useMediaQuery(Motion.desktop),
      d = React.useRef(null);
    (Motion.useSmoothScroll(!r && l), Motion.useScrollReveals(d, !r), Motion.useScrollRefresh(d));
    let b = Hooks.useStartLink(),
      x = referenceCard,
      [w, N] = React.useState("sandboxes");
    function k(e) {
      (N(e), window.history.replaceState(window.history.state, "", `#${e}`));
    }
    React.useLayoutEffect(() => {
      let e = () => {
        let e = window.location.hash;
        ("#jobs" === e && N("jobs"), ("#sandboxes" !== e && e) || N("sandboxes"));
      };
      return (
        e(),
        window.addEventListener("hashchange", e),
        () => window.removeEventListener("hashchange", e)
      );
    }, []);
    let P = "sandboxes" === w,
      C = P && b.href === Content.links.dashboard ? Content.links.sandboxes : b.href,
      [balanceView, setBalanceView] = React.useState("Available");
    return (
      <div className={`hb hb-pr ${FontClasses.geist}`} ref={d}>
        <Layout.Header page="pricing" />
        <main className="hb-main" id="content">
          <section className="hb-pr-hero" aria-labelledby="hb-pr-h1">
            <div className="hb-pr-intro">
              <h1 className="hb-h1" id="hb-pr-h1">
                {"Estimate your "}
                <span>{P ? "training budget" : "GPU cost"}</span>
              </h1>
              <p className="hb-pr-lead">
                {P
                  ? "Start with a T4 and an estimated runtime. Adjust training and evaluation separately to see how much GPU time to budget."
                  : "Compare GPUs at the reference hourly rates. Choose a chip, count and duration to see how your budget changes."}
              </p>
              <div className="hb-pr-cta">
                <Layout.Btn href={C}>{b.label}</Layout.Btn>
                {P ? (
                  <Layout.Btn href={"/guides/cloud-gpu-price-comparison"} tone="grey">
                    {"Billing guide"}
                  </Layout.Btn>
                ) : (
                  <Layout.Btn to={Content.links.calls} tone="grey">
                    {Content.booking.label}
                  </Layout.Btn>
                )}
              </div>
            </div>
            <div className="hp-price-workbench" aria-label="Training estimator">
              <div className="hb-pr-seg hb-pr-products" role="group" aria-label="Product pricing">
                <button type="button" id="sandboxes" aria-pressed={P} onClick={() => k("sandboxes")}>
                  {JSX.jsx(a, {
                    size: 17,
                    strokeWidth: 1.7,
                    "aria-hidden": "true",
                  })}
                  {"Quick estimate"}
                </button>
                <button type="button" id="jobs" aria-pressed={!P} onClick={() => k("jobs")}>
                  {JSX.jsx(n, {
                    size: 17,
                    strokeWidth: 1.7,
                    "aria-hidden": "true",
                  })}
                  {"GPU rates"}
                </button>
              </div>
            <div className="hb-pr-rates" hidden={!P}>
              <A />
            </div>
            <E card={x} hidden={P} />
            </div>
            <dl className="hb-pr-facts" aria-label="Workspace billing">
              <div><dt>Fund</dt><dd>Choose the active workspace and follow its payment instructions. Credit is posted after payment verification.</dd></div>
              <div><dt>Approve</dt><dd>Inspect the package, execution target and estimate. Paid training needs enough available credit for the required hold.</dd></div>
              <div><dt>Settle</dt><dd>Review the final charge in Billing. Unused credit from the hold returns to the workspace balance.</dd></div>
            </dl>
          </section>
          {JSX.jsx(y, {
            card: x,
          })}
          <section className="hb-pr-plans" id="plans" aria-labelledby="hb-pr-plans-h">
            <div className="hb-pr-head" data-reveal={true}>
              <Layout.Label>Workspace billing</Layout.Label>
              <h2 className="hb-h2" id="hb-pr-plans-h">Follow your training budget</h2>
              <p className="hb-sec-intro">Trace a paid run from the first estimate to the settled charge.</p>
            </div>
            <div className="hb-pr-grid" data-reveal={true}>
              <R id="prepare" name="Plan" price={<p className="hb-pr-figure">Estimate</p>} lead="Review the inputs before committing credit." action={<Layout.Btn to="/guides/a100-vs-h100-training-cost">Review training</Layout.Btn>} label="Check" items={["Execution provider","Training configuration","Expected runtime"]}/>
              <R id="fund" name="Fund" toggle={<div className="hb-pr-interval" role="group" aria-label="Workspace balance">{["Available","Held"].map(label=><button key={label} type="button" aria-pressed={balanceView===label} onClick={()=>setBalanceView(label)}>{label}</button>)}</div>}
                price={<p className="hb-pr-figure">{balanceView==="Held" ? "Reserved" : "Prepaid"}</p>}
                lead={balanceView==="Held" ? "An approved run reserves part of the balance until the charge settles." : "Verified funds become available to projects in the active workspace."} action={<Layout.Btn href="http://localhost:3000/billing" tone="grey">Open billing</Layout.Btn>} label="Review" items={["Payment instructions","Verified funding","Available balance"]}/>
              <R id="settle" name="Reconcile" price={<p className="hb-pr-figure">Settle</p>} lead="Inspect the billing activity when the run ends." action={<Layout.Btn to="/contact" tone="grey">Ask a question</Layout.Btn>} label="Inspect" items={["Run hold","Final charge","Released credit"]}/>
            </div>
          </section>
          <section className="hb-pr-faq" aria-labelledby="hb-pr-faq-h">
            <div className="hb-pr-head" data-reveal={true}>
              <h2 className="hb-h2" id="hb-pr-faq-h">
                {"Questions"}
              </h2>
            </div>
            <dl className="hb-pr-qs" data-reveal={true}>
              {[
                ["What does the calculator estimate?", ["GPU time at the displayed reference rate. The training package contains the estimate for the configured provider and recipe."]],
                ["Who can approve a run?", ["Workspace permissions govern approvals. Review the exact package and budget before approving paid execution."]],
                ["Where does unused credit go?", ["When the charge settles, unused credit from the approved hold returns to the workspace balance."]],
                ["Can I test locally?", ["A configured local CPU runtime can support development without cloud GPU charges."]],
              ].map(([e,t]) => (
                <div key={e}>
                  <dt>{e}</dt>
                  <dd>
                    {JSX.jsx(g, {
                      parts: t,
                    })}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
          <Layout.Close title="Start with your data.">
            <Layout.Btn href={C}>{b.label}</Layout.Btn>
            <Layout.Btn to={Content.links.calls} tone="grey">
              {Content.booking.label}
            </Layout.Btn>
          </Layout.Close>
          <Layout.Footer page="pricing" />
        </main>
      </div>
    );
  },
};


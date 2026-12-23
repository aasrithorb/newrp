import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { CaseData } from "./CaseData.jsx";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Motion } from "./Motion.jsx";
import { Layout } from "./Layout.jsx";
export let Cases;
let d = CaseData.e.length + 1;
function u({ stats: e }) {
  return (
    <dl className="hb-cs-stats">
      {e.map((e) => (
        <div key={e.label}>
          <dt>{e.label}</dt>
          <dd>{e.figure}</dd>
        </div>
      ))}
    </dl>
  );
}
function m({ id: e, n: s, title: t, dek: i, children: r, media: l }) {
  return (
    <article className="hb-cs-case" id={e} aria-labelledby={`hb-cs-${e}`}>
      <div className="hb-cs-text">
        <p className="hb-cs-n">
          {Layout.pad(s)}{" "}
          <span>
            {"/ "}
            {Layout.pad(d)}
          </span>
        </p>
        <h2 className="hb-cs-title" id={`hb-cs-${e}`}>
          {t}
        </h2>
        <p className="hb-cs-dek">{i}</p>
        {r}
      </div>
      <div className="hb-cs-media" data-reveal={true}>
        {l}
      </div>
    </article>
  );
}
function f() {
  let e = Math.max(...CaseData.V.rows.map((e) => e.pct)),
    s = `${CaseData.V.title}: ${CaseData.V.claim}. ${CaseData.V.rows.map((e) => `${e.name} ${e.pct}%`).join(", ")}.`;
  return (
    <div className="hb-cs-chart" role="img" aria-label={s}>
      {CaseData.V.rows.map((s, t) => (
        <div
          key={s.name}
          className={`hb-cs-bar-row${"fluid" in s && s.fluid ? " is-fluid" : ""}`}
          style={{
            "--i": t,
          }}
        >
          <span className="hb-cs-bar-name">{s.name}</span>
          <span className="hb-cs-track">
            <span
              className="hb-cs-bar"
              style={{
                width: `${(s.pct / e) * 100}%`,
              }}
            />
          </span>
          <span className="hb-cs-pct">
            {s.pct}
            {"%"}
          </span>
        </div>
      ))}
    </div>
  );
}
Cases = {
  default: function () {
    let e = Hooks.useReducedMotion(),
      p = Motion.useMediaQuery(Motion.desktop),
      b = React.useRef(null),
      g = Hooks.useStartLink();
    return (
      Motion.useSmoothScroll(!e && p),
      Motion.useScrollReveals(b, !e),
      Motion.useScrollRefresh(b),
      (
        <div className={`hb hb-cs ${FontClasses.geist}`} ref={b}>
          <Layout.Header page="cases" />
          <main className="hb-main" id="content">
            <section className="hb-cs-hero" aria-labelledby="hb-cs-h1">
              <div className="hb-cs-intro">
                <Layout.Label>{"Case studies"}</Layout.Label>
                <h1 className="hb-h1" id="hb-cs-h1">
                  <span className="hb-line">{"What would you teach"}</span>{" "}
                  <span className="hb-line">{"your model?"}</span>
                </h1>
                <p className="hb-cs-lead">From climate summaries to research annotations, teach a model to handle the text your team works with. Start with the <a className="underline" href="#routing">climate bulletin example</a> and adapt it to the labels your team uses.</p>
              </div>
              <dl className="hb-cs-night">
                {CaseData.A.summary.map((e) => (
                  <div key={e.label}>
                    <dt>{e.label}</dt>
                    <dd>{e.figure}</dd>
                  </div>
                ))}
              </dl>
              <p className="hb-cs-run">{CaseData.A.method}</p>
            </section>
            <section className="hb-cs-list" aria-label="The workloads">
              {CaseData.e.map((e, t) =>
                JSX.jsxs(
                  m,
                  {
                    id: e.id,
                    n: t + 1,
                    title: e.title,
                    dek: e.dek,
                    media: (
                      <figure className="hp-case-example">
                        <figcaption>Example</figcaption>
                        <dl>
                          <div><dt>Input</dt><dd>{e.example.input}</dd></div>
                          <div><dt>Target output</dt><dd>{e.example.output}</dd></div>
                        </dl>
                      </figure>
                    ),
                    children: [
                      JSX.jsx(u, {
                        stats: e.stats,
                      }),
                      <p className="hb-cs-run">{e.run}</p>,
                    ],
                  },
                  e.id,
                ),
              )}
              {JSX.jsx(m, {
                id: "autoresearch",
                n: d,
                title: `${CaseData.V.title}: ${CaseData.V.claim}`,
                dek: CaseData.V.note,
                media: JSX.jsx(f, {}),
              })}
            </section>
            <Layout.Close title="Build your first model.">
              <Layout.Btn href={g.href}>{g.label}</Layout.Btn>
              <Layout.Btn to={Content.links.calls} tone="grey">
                {Content.booking.label}
              </Layout.Btn>
            </Layout.Close>
            <Layout.Footer page="cases" />
          </main>
        </div>
      )
    );
  },
};

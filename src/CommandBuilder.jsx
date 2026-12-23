import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Rates } from "./Rates.jsx";
export let CommandBuilder;
let i = [
    ["", "All connected clouds"],
    ["aws,gcp,azure", "AWS, Google Cloud and Azure"],
    ["aws", "AWS"],
    ["gcp", "Google Cloud"],
    ["azure", "Azure"],
    ["modal", "Modal"],
    ["lambda", "Lambda"],
  ],
  n = {
    prepaid: false,
    gpuIndex: 0,
    provider: "",
    script: "train.py",
    project: "linear-regression",
    spec: "",
  };
function a(e) {
  return Rates.catalog.gpus.filter((r, l, t) => e || t.findIndex((e) => e.chip === r.chip) === l);
}
var s = {
  default: {
    builder: "_4mgDKW_builder",
    grid: "_4mgDKW_grid",
    line: "_4mgDKW_line",
    paid: "_4mgDKW_paid",
    snippet: "_4mgDKW_snippet",
  },
};
function u({ label: e, value: t }) {
  let [i, n] = React.useState("");
  async function a() {
    try {
      (await navigator.clipboard.writeText(t), n("Copied"));
    } catch {
      n("Select the text to copy");
    }
  }
  return (
    <div className={s.default.snippet}>
      <div className={s.default.line}>
        <strong>{e}</strong>
        <button type="button" aria-label={`Copy ${e}`} onClick={a}>
          <span aria-live="polite">{i || "Copy"}</span>
        </button>
      </div>
      <pre>
        <code>{t}</code>
      </pre>
    </div>
  );
}
CommandBuilder = {
  CommandBuilder: function () {
    let [e, t] = React.useState(n),
      { prepaid: o, gpuIndex: c, provider: d, script: p, project: h, spec: m } = e,
      f = (function ({ prepaid: e, gpuIndex: r, provider: l, script: t, project: n, spec: s }) {
        let u = a(e)[r],
          o = /^[A-Za-z0-9_][A-Za-z0-9_.-]*\.py$/.test(t) && t.length <= 128,
          c = /^[A-Za-z0-9][A-Za-z0-9_-]{0,99}$/.test(n),
          d =
            e ||
            (function (e, r) {
              if (e.length > 512) return false;
              let l =
                /^(aws|gcp|azure|modal|lambda)(?:\.[a-z0-9][a-z0-9-]{0,23})?(?::[A-Za-z0-9_][A-Za-z0-9_.,=+-]*)+$/.exec(
                  e,
                );
              return !!l && (!r || r.split(",").includes(l[1]));
            })(s, l),
          p = i.some(([e]) => e === l),
          h = "fluid run " + t,
          m = " --project " + n + " -d",
          f = o && !!u && p,
          g =
            f && !e
              ? h + " --gpu " + u.chip + " --gpus 1" + (l ? " --providers " + l : "") + " --plan"
              : null,
          x = f && !e && d ? h + " --gpu " + u.chip + " --gpus 1 --on '" + s + "'" : null,
          j = f && c && d ? (e ? h + " --chip " + u.chip + " --vram " + u.memoryGb : x) + m : null;
        return {
          validScript: o,
          validProject: c,
          validSpec: d,
          quote: g,
          preview: x && x + " --plan",
          launch: j,
        };
      })(e),
      g = (r) =>
        t({
          ...e,
          ...r,
        });
    return (
      <section className={`${s.default.builder} ph-no-capture`} aria-label="Fluid CLI command builder">
        <div className={s.default.line}>
          <strong>{"Fluid CLI"}</strong>
          <button type="button" onClick={() => t(n)}>
            {"Reset example"}
          </button>
        </div>
        <div className={s.default.grid}>
          <label>
            {"Who bills the compute?"}
            <select
              value={o ? "prepaid" : "cloud"}
              onChange={(e) =>
                g({
                  prepaid: "prepaid" === e.target.value,
                  spec: "",
                  gpuIndex: 0,
                  provider: "",
                })
              }
            >
              <option value="cloud">{"My connected cloud"}</option>
              <option value="prepaid">{"Prepaid Fluid Compute"}</option>
            </select>
          </label>
          <label>
            {"GPU"}
            <select
              value={c}
              onChange={(e) =>
                g({
                  gpuIndex: Number(e.target.value),
                  spec: "",
                })
              }
            >
              {a(o).map(({ chip: e, memoryGb: l }, t) => (
                <option key={t} value={t}>
                  {o ? `${e} ${l} GB` : e}
                </option>
              ))}
            </select>
          </label>
          <label>
            {"Python file"}
            <input
              spellCheck={false}
              autoComplete="off"
              value={p}
              aria-invalid={!f.validScript}
              onChange={(e) =>
                g({
                  script: e.target.value,
                  spec: "",
                })
              }
            />
            {!f.validScript && (
              <small>
                {
                  "Use a local .py filename with letters, digits, dots, hyphens or underscores. Start with a letter, digit or underscore."
                }
              </small>
            )}
          </label>
          <label>
            {"Project"}
            <input
              spellCheck={false}
              autoComplete="off"
              value={h}
              aria-invalid={!f.validProject}
              onChange={(e) =>
                g({
                  project: e.target.value,
                })
              }
            />
            {!f.validProject && (
              <small>
                {"Use 1 to 100 letters, digits, hyphens or underscores. Start with a letter or digit."}
              </small>
            )}
          </label>
        </div>
        {o ? (
          JSX.jsx(u, {
            label: "Check rates and credit",
            value: "fluid rates\nfluid balance",
          })
        ) : (
          <JSX.Fragment>
            <label>
              {"Provider filter"}
              <select
                value={d}
                onChange={(e) =>
                  g({
                    provider: e.target.value,
                    spec: "",
                  })
                }
              >
                {i.map(([e, l]) => (
                  <option key={e} value={e}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            {f.quote &&
              JSX.jsx(
                u,
                {
                  label: "Get quotes only",
                  value: f.quote,
                },
                f.quote,
              )}
            <label>
              {"Exact offer spec from your quote"}
              <input
                placeholder="Paste one spec, without quotes"
                autoComplete="off"
                spellCheck={false}
                value={m}
                aria-invalid={!!m && !f.validSpec}
                onChange={(e) =>
                  g({
                    spec: e.target.value,
                  })
                }
              />
              {m && !f.validSpec && (
                <small>
                  {
                    "Paste one offer from the selected provider. Check for spaces, shell characters or a different provider."
                  }
                </small>
              )}
            </label>
            {f.preview &&
              JSX.jsx(
                u,
                {
                  label: "Recheck this offer",
                  value: f.preview,
                },
                f.preview,
              )}
          </JSX.Fragment>
        )}
        <div className={s.default.paid}>
          {f.launch ? (
            <JSX.Fragment>
              <span>
                {"Running the next command uploads your project and requests paid compute"}
                {o ? " from your prepaid balance." : " in your cloud account."}
              </span>
              {JSX.jsx(
                u,
                {
                  label: "Paid launch",
                  value: f.launch,
                },
                f.launch,
              )}
            </JSX.Fragment>
          ) : (
            <span>
              {"Enter a valid file"}
              {o ? " and project" : ", project and offer spec"}
              {" to see a separate paid launch command."}
            </span>
          )}
        </div>
        <noscript>
          {"JavaScript is required to change the example or use Copy. The commands below work in a terminal."}
        </noscript>
      </section>
    );
  },
};

import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Rates } from "./Rates.jsx";
export let TrainingCalculator;
var i = {
  default: {
    figures: "cph_RW_figures",
    footer: "cph_RW_footer",
    pair: "cph_RW_pair",
    settings: "cph_RW_settings",
    tool: "cph_RW_tool",
    verdict: "cph_RW_verdict",
  },
};
let s = (e) => `${e.chip} ${e.memoryGb} GB`,
  u = Rates.catalog.gpus,
  o = {
    tokens: "1800000",
    budget: "100",
    runs: [
      {
        gpu: u.find((e) => "A100" === e.chip && 80 === e.memoryGb) ?? u[0],
        minutes: "60",
        tokensPerSecond: "500",
      },
      {
        gpu: u.find((e) => "H100" === e.chip && 80 === e.memoryGb) ?? u[0],
        minutes: "40",
        tokensPerSecond: "750",
      },
    ],
  },
  l = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 3,
  }),
  a = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 8,
  }),
  c = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }),
  m = (e) => a.format(e / 1e6);
TrainingCalculator = {
  TrainingCalculator: function () {
    let e,
      [a, d] = React.useState(o),
      [h, p] = React.useState("minutes"),
      f = Number(a.tokens),
      b = Number(a.budget),
      g = Number.isSafeInteger(f) && f > 0 && f <= 1e12,
      x = /^(?:\d+\.?\d{0,2}|\.\d{1,2})$/.test(a.budget) && b <= 1e9,
      j = a.runs.map((e) =>
        g && x
          ? (function (e, t, r, i) {
              var s;
              let u,
                o,
                l = Number(e[t]);
              if (l <= 0 || !Number.isFinite(l)) return null;
              let a = "minutes" === t ? l : r / (60 * l);
              return a <= 0 || a > 1e6 || !Number.isFinite(r / (60 * a))
                ? null
                : {
                    minutes: a,
                    ...((s = e.gpu.usdPerHour),
                    (u = Math.max(Rates.catalog.minimumMinutes, Math.ceil(a))),
                    (o = Rates.microdollars(1, s, u)),
                    {
                      billedMinutes: u,
                      costMicros: o,
                      perMillion: o / r,
                      runs: Math.floor(Math.round(1e6 * i) / o),
                    }),
                  };
            })(e, h, f, b)
          : null,
      ),
      [y, v] = j,
      M = y
        ? (e = Math.ceil(((y.costMicros + 0.5) * 60) / Math.round(1e6 * a.runs[1].gpu.usdPerHour)) - 1) <
          Math.max(1, Rates.catalog.minimumMinutes)
          ? null
          : e
        : null,
      P = s(a.runs[1].gpu);
    function w(e, t) {
      let r = a.runs.map((r, n) =>
        n === e
          ? {
              ...r,
              ...t,
            }
          : r,
      );
      d({
        ...a,
        runs: r,
      });
    }
    return (
      <section id="calculator" aria-labelledby="calculator-title">
        <h2 id="calculator-title">{"Compare training costs per million tokens"}</h2>
        <p>
          {
            "Use the same token count for both runs. Enter measured compute time or average tokens per second over the whole job. The starting figures are examples. Each input mode keeps its own measurements. Runs in budget counts complete jobs by metered cost to the millionth of a dollar. Your workspace also needs enough available credit for each job’s initial hold."
          }
        </p>
        <div className={i.default.tool}>
          <div className={i.default.settings}>
            <label>
              {"Training tokens"}
              <input
                type="number"
                min="1"
                max="1000000000000"
                inputMode="numeric"
                value={a.tokens}
                aria-invalid={!g}
                onChange={(e) =>
                  d({
                    ...a,
                    tokens: e.target.value,
                  })
                }
              />
            </label>
            <label>
              {"Budget (USD)"}
              <input
                type="number"
                min="0"
                max="1000000000"
                step="0.01"
                inputMode="decimal"
                value={a.budget}
                aria-invalid={!x}
                onChange={(e) =>
                  d({
                    ...a,
                    budget: e.target.value,
                  })
                }
              />
            </label>
            <label>
              {"Input mode"}
              <select value={h} onChange={(e) => p(e.target.value)}>
                <option value="minutes">{"Compute time"}</option>
                <option value="tokensPerSecond">{"Throughput"}</option>
              </select>
            </label>
          </div>
          <div className={i.default.pair}>
            {a.runs.map((e, r) => {
              let o = j[r],
                a = 0 === r ? "Reference GPU" : "Comparison GPU";
              return (
                <fieldset key={a}>
                  <legend>{a}</legend>
                  <select
                    aria-label={a}
                    value={s(e.gpu)}
                    onChange={(e) =>
                      w(r, {
                        gpu: u[e.target.selectedIndex],
                      })
                    }
                  >
                    {u.map((e) => (
                      <option key={s(e)} value={s(e)}>
                        {s(e)}
                        {" · "}
                        {Rates.formatPrice(e.usdPerHour)}
                        {"/h"}
                      </option>
                    ))}
                  </select>
                  <label>
                    {"minutes" === h ? "Compute minutes" : "Tokens per second"}
                    <input
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      value={e[h]}
                      aria-invalid={g && x && !o}
                      onChange={(e) =>
                        w(r, {
                          [h]: e.target.value,
                        })
                      }
                    />
                  </label>
                  {o && (
                    <dl className={i.default.figures}>
                      <div>
                        <dt>{"Cost per 1M tokens"}</dt>
                        <dd>{o.perMillion < 1e-4 ? "<$0.0001" : c.format(o.perMillion)}</dd>
                      </div>
                      <div>
                        <dt>{"Job cost"}</dt>
                        <dd>{m(o.costMicros)}</dd>
                      </div>
                      <div>
                        <dt>{"Billed minutes"}</dt>
                        <dd>{l.format(o.billedMinutes)}</dd>
                      </div>
                      <div>
                        <dt>{"minutes" === h ? "Tokens per second" : "Compute minutes"}</dt>
                        <dd>{l.format("minutes" === h ? f / (60 * o.minutes) : o.minutes)}</dd>
                      </div>
                      <div>
                        <dt>{"Runs in budget"}</dt>
                        <dd>{l.format(o.runs)}</dd>
                      </div>
                    </dl>
                  )}
                </fieldset>
              );
            })}
          </div>
          <div role="status" className={i.default.verdict}>
            {y && v ? (
              <JSX.Fragment>
                <strong>
                  {y.costMicros === v.costMicros
                    ? "Both runs cost the same."
                    : `The comparison run costs ${m(Math.abs(y.costMicros - v.costMicros))} ${v.costMicros < y.costMicros ? "less" : "more"} per job.`}
                </strong>
                {null === M
                  ? `Even the shortest run on the ${P} costs more than the reference job.`
                  : `The ${P} must finish within ${l.format(M)} minutes to match or beat the reference charge of ${m(y.costMicros)}.`}
              </JSX.Fragment>
            ) : (
              <span>
                {
                  "Enter 1 to 1 trillion whole tokens, a budget of $0 to $1 billion in dollars and cents, and positive measurements for jobs up to 1 million minutes."
                }
              </span>
            )}
          </div>
          <div className={i.default.footer}>
            <span>
              {"One GPU per run · Fluid Compute v"}
              {Rates.catalog.version}
            </span>
            <button
              type="button"
              onClick={() => {
                (d(o), p("minutes"));
              }}
            >
              {"Reset example"}
            </button>
          </div>
        </div>
      </section>
    );
  },
};

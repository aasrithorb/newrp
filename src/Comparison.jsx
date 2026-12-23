import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Rates } from "./Rates.jsx";
export let Comparison;
let s = ({ chip: e, memoryGb: r }) => `${e} ${r} GB`;
var n = {
  default: {
    inputs: "_6vqRkq_inputs",
    result: "_6vqRkq_result",
    scroll: "_6vqRkq_scroll",
    summary: "_6vqRkq_summary",
  },
};
Comparison = {
  Comparison: function () {
    let [e, i] = React.useState("30"),
      [u, l] = React.useState(""),
      [a, d] = React.useState(""),
      [c, h] = React.useState(0),
      [m, p] = React.useState(""),
      b = Number(e),
      j = /^\d{1,6}$/.test(e) && b > 0,
      x = /^\d{0,6}$/.test(u),
      f = !a || /^(\d{1,8}(\.\d{0,2})?|\.\d{1,2})$/.test(a),
      y = !m || (/^(\d{1,4}(\.\d{0,6})?|\.\d{1,6})$/.test(m) && Number(m) > 0),
      g =
        j && x && f
          ? (function (e, r = 0, t = 1 / 0) {
              let s = Math.max(Rates.catalog.minimumMinutes, e);
              return Rates.catalog.gpus
                .filter((e) => e.memoryGb >= r)
                .map((r) => ({
                  ...r,
                  minutes: e,
                  billed: s,
                  job: Rates.estimateCost(1, r.usdPerHour, s),
                  day: Rates.estimateCost(1, r.usdPerHour, 1440),
                  week: Rates.estimateCost(1, r.usdPerHour, 10080),
                }))
                .filter((e) => Rates.microdollars(1, e.usdPerHour, s) <= Math.round(1e6 * t));
            })(b, Number(u), a ? Number(a) : 1 / 0)
          : [],
      v = Rates.catalog.gpus[c],
      P = Rates.estimateCost(1, v.usdPerHour, Math.max(b, Rates.catalog.minimumMinutes)),
      w = Rates.estimateCost(1, Number(m), b),
      G = w - P;
    return (
      <JSX.Fragment>
        <div className={n.default.inputs}>
          <label>
            {"Job length (min)"}
            <input inputMode="numeric" value={e} onChange={(e) => i(e.target.value)} aria-invalid={!j} />
          </label>
          <label>
            {"Minimum VRAM (GB)"}
            <input
              inputMode="numeric"
              placeholder="Any"
              value={u}
              onChange={(e) => l(e.target.value)}
              aria-invalid={!x}
            />
          </label>
          <label>
            {"Max USD per job"}
            <input
              inputMode="decimal"
              placeholder="No limit"
              value={a}
              onChange={(e) => d(e.target.value)}
              aria-invalid={!f}
            />
          </label>
        </div>
        <noscript>
          {
            "The table shows a 30-minute job on each GPU. Enable JavaScript to change inputs and compare quotes."
          }
        </noscript>
        <div className={n.default.summary} role="status">
          {j ? (
            x ? (
              f ? (
                g.length ? (
                  <JSX.Fragment>
                    {g.length}
                    {" of "}
                    {Rates.catalog.gpus.length}
                    {" options · "}
                    {g[0].billed}
                    {" min billed"}
                    <a
                      href={`data:text/csv;charset=utf-8,${encodeURIComponent(["rate_card_version,chip,vram_gb,usd_per_hour,usd_per_gb_hour,job_minutes,billed_minutes,job_usd,day_usd,week_usd", ...g.map((e) => [Rates.catalog.version, e.chip, e.memoryGb, e.usdPerHour, (e.usdPerHour / e.memoryGb).toFixed(6), e.minutes, e.billed, e.job.toFixed(2), e.day.toFixed(2), e.week.toFixed(2)].join(","))].join("\r\n") + "\r\n")}`}
                      download={`fluid-gpu-prices-v${Rates.catalog.version}-${b}min.csv`}
                    >
                      {"Download table (CSV)"}
                    </a>
                  </JSX.Fragment>
                ) : (
                  "No GPU matches. Try a higher budget or a lower memory requirement."
                )
              ) : (
                "Use a dollar amount from 0 to 99999999.99, such as 0.75."
              )
            ) : (
              "Use a whole number of GB with up to six digits."
            )
          ) : (
            "Use 1 to 999999 whole minutes."
          )}
        </div>
        {g.length > 0 && (
          <div className={n.default.scroll} role="region" aria-label="GPU price table" tabIndex={0}>
            <table>
              <caption>
                {"Fluid Compute · USD for one GPU · rate card v"}
                {Rates.catalog.version}
              </caption>
              <thead>
                <tr>
                  <th scope="col">{"GPU & VRAM"}</th>
                  <th scope="col">
                    {b}
                    {" min job"}
                  </th>
                  <th scope="col">{"Hour"}</th>
                  <th scope="col">{"GB-hour"}</th>
                  <th scope="col">{"Day"}</th>
                  <th scope="col">{"Week"}</th>
                </tr>
              </thead>
              <tbody>
                {g.map((e) => (
                  <tr key={s(e)}>
                    <th scope="row">{s(e)}</th>
                    <td>{Rates.formatPrice(e.job)}</td>
                    <td>{Rates.formatPrice(e.usdPerHour)}</td>
                    <td>
                      {"$"}
                      {(e.usdPerHour / e.memoryGb).toFixed(4)}
                    </td>
                    <td>{Rates.formatPrice(e.day)}</td>
                    <td>{Rates.formatPrice(e.week)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <h2 id="compare-quote">{"How does your cloud quote compare?"}</h2>
        <p>
          {
            "With the Fluid CLI signed in and your clouds connected, select a GPU below. Run the command to request non-spot offers across those accounts. "
          }
          <code>{"--plan"}</code>
          {" only gets quotes. The built-in example needs no project files and launches no machine."}
        </p>
        <div className={n.default.inputs}>
          <label>
            {"GPU to quote"}
            <select
              value={c}
              onChange={(e) => {
                (h(Number(e.target.value)), p(""));
              }}
            >
              {Rates.catalog.gpus.map((e, t) => (
                <option key={s(e)} value={t}>
                  {s(e)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {"Provider quote (USD/hour)"}
            <input
              inputMode="decimal"
              value={m}
              placeholder="Enter hourly price"
              onChange={(e) => p(e.target.value)}
              aria-invalid={!y}
            />
          </label>
        </div>
        <pre>
          <code>{`fluid run --example --gpu ${v.chip} --gpus 1 --no-spot --plan`}</code>
        </pre>
        <p>
          {
            "Check the provider, region, GPU count and VRAM on the offer. The command asks for at least one GPU by model. Use only an offer with one "
          }
          {s(v)}
          {
            ". The A100 command is the same for 40 GB and 80 GB, so verify the memory size before entering the entire machine’s hourly price above."
          }
        </p>
        <div className={n.default.result} role="status">
          {j ? (
            y ? (
              <JSX.Fragment>
                <strong>
                  {s(v)}
                  {" · "}
                  {b}
                  {" min"}
                </strong>
                <div>
                  {"Fluid Compute "}
                  {Rates.formatPrice(P)}
                  {m && ` \xb7 Your cloud ${Rates.formatPrice(w)}`}
                </div>
                {m &&
                  (0 === G
                    ? "Equal to the nearest cent."
                    : `${G > 0 ? "Fluid Compute" : "Your cloud"} costs ${Rates.formatPrice(Math.abs(G))} less for this job.`)}
              </JSX.Fragment>
            ) : (
              "Enter a positive hourly price below $10,000 with up to six decimal places."
            )
          ) : (
            "Set a valid job length above."
          )}
        </div>
        <p>
          {
            "The cloud estimate multiplies your hourly quote by job minutes divided by 60. Your provider may also bill for startup, idle time, storage or data transfer, or apply a minimum. Check your quota and regional capacity before committing to a run. A quote doesn’t reserve a GPU."
          }
        </p>
      </JSX.Fragment>
    );
  },
};

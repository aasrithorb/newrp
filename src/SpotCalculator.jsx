import * as JSX from "react/jsx-runtime";
import * as React from "react";
export let SpotCalculator;
let r = {
  hours: 8,
  onDemandRate: 3,
  spotRate: 2,
  interruptions: 3,
  replayMinutes: 20,
  checkpointMinutes: 15,
};
var s = {
  default: {
    controls: "jY12XG_controls",
    entry: "jY12XG_entry",
    fields: "jY12XG_fields",
    headline: "jY12XG_headline",
    panel: "jY12XG_panel",
    results: "jY12XG_results",
    row: "jY12XG_row",
    threshold: "jY12XG_threshold",
    toolbar: "jY12XG_toolbar",
    track: "jY12XG_track",
  },
};
let a = [
    {
      key: "hours",
      label: "Uninterrupted runtime",
      unit: "hours",
      min: 0.001,
    },
    {
      key: "interruptions",
      label: "Interruptions",
      unit: "per job",
      min: 0,
    },
    {
      key: "onDemandRate",
      label: "On-demand rate",
      unit: "USD/h",
      min: 1e-6,
    },
    {
      key: "spotRate",
      label: "Spot rate",
      unit: "USD/h",
      min: 1e-6,
    },
    {
      key: "checkpointMinutes",
      label: "Extra checkpoint time",
      unit: "min total",
      min: 0,
    },
    {
      key: "replayMinutes",
      label: "Replay and restore",
      unit: "min per interruption",
      min: 0,
    },
  ],
  l = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }),
  i = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 2,
  });
function o({ scenario: e }) {
  let {
      onDemandCost: n,
      spotCost: r,
      overhead: a,
      breakEvenMinutes: c,
    } = (function (e) {
      let {
          hours: t,
          spotRate: n,
          onDemandRate: r,
          interruptions: s,
          replayMinutes: a,
          checkpointMinutes: l,
        } = e,
        i = s * a + l;
      return {
        onDemandCost: t * r,
        spotCost: (t + i / 60) * n,
        overhead: i,
        breakEvenMinutes: ((r - n) * t * 60) / n,
      };
    })(e),
    u = Math.round(100 * n),
    d = Math.round(100 * r),
    h = Math.max(u, d, 1),
    m = u - d;
  return (
    <JSX.Fragment>
      <strong className={s.default.headline}>
        {0 === m
          ? "Costs match to the cent"
          : `${m > 0 ? "Spot" : "On demand"} saves ${l.format(Math.abs(m) / 100)}`}
      </strong>
      {[
        {
          name: "On demand",
          cents: u,
          color: "#88b8c1",
        },
        {
          name: "Spot",
          cents: d,
          color: "#1f8ea4",
        },
      ].map(({ name: e, cents: n, color: r }) => (
        <div key={e} className={s.default.row}>
          <span>{e}</span>
          <b>{l.format(n / 100)}</b>
          <div className={s.default.track} aria-hidden="true">
            <div
              style={{
                width: `${(n / h) * 100}%`,
                background: r,
              }}
            />
          </div>
        </div>
      ))}
      <div className={s.default.threshold}>
        {"Extra spot time adds "}
        <strong>
          {i.format(a)}
          {" min"}
        </strong>
        {" to the job."}{" "}
        {c > 0 ? (
          <JSX.Fragment>
            {"The two costs meet at "}
            <strong>
              {i.format(c)}
              {" extra min"}
            </strong>
            {"."}
          </JSX.Fragment>
        ) : (
          "Spot needs a lower hourly rate to save money at the same speed."
        )}
      </div>
    </JSX.Fragment>
  );
}
SpotCalculator = {
  SpotCalculator: function () {
    let [e, l] = React.useState({}),
      i = {
        ...r,
      },
      c = new Map();
    for (let { key: t, min: n } of a) {
      let s = e[t] ?? String(r[t]),
        a = Number(s);
      ((i[t] = a),
        "" === s || !Number.isFinite(a) || a < n || a > 1e6
          ? c.set(t, `Enter a number from ${n} to 1,000,000.`)
          : "interruptions" !== t || Number.isInteger(a) || c.set(t, "Use a whole number of interruptions."));
    }
    return (
      <section className={s.default.panel} aria-label="Spot GPU cost calculator">
        <div className={s.default.controls}>
          <div className={s.default.toolbar}>
            <strong>{"Job and rates"}</strong>
            <button type="button" onClick={() => l({})}>
              {"Reset example"}
            </button>
          </div>
          <div className={s.default.fields}>
            {a.map(({ key: n, label: a, unit: i, min: o }) => (
              <label key={n}>
                <span>{a}</span>
                <span className={s.default.entry}>
                  <input
                    type="number"
                    inputMode={"interruptions" === n ? "numeric" : "decimal"}
                    min={o}
                    max={1e6}
                    step={"interruptions" === n ? 1 : "any"}
                    value={e[n] ?? String(r[n])}
                    onChange={(t) =>
                      l({
                        ...e,
                        [n]: t.target.value,
                      })
                    }
                    aria-invalid={c.has(n)}
                    aria-describedby={c.has(n) ? `error-${n}` : void 0}
                  />
                  <span>{i}</span>
                </span>
                {c.has(n) && <small id={`error-${n}`}>{c.get(n)}</small>}
              </label>
            ))}
          </div>
        </div>
        <div className={s.default.results} role="status" aria-atomic="true">
          {c.size
            ? "Check the highlighted fields to compare costs."
            : JSX.jsx(o, {
                scenario: i,
              })}
        </div>
      </section>
    );
  },
};

import * as JSX from "react/jsx-runtime";
import * as React from "react";
export let MemoryCalculator;
let a = {
    name: "Llama-3.1-8B-Instruct",
    parameters: 8.030261248,
    layers: 32,
    kvHeads: 8,
    headSize: 128,
  },
  n = [
    {
      name: "Qwen2.5-7B-Instruct",
      parameters: 7.61,
      layers: 28,
      kvHeads: 4,
      headSize: 128,
    },
    {
      name: "Qwen2.5-32B-Instruct",
      parameters: 32.5,
      layers: 64,
      kvHeads: 8,
      headSize: 128,
    },
    {
      name: "Qwen2.5-72B-Instruct",
      parameters: 72.7,
      layers: 80,
      kvHeads: 8,
      headSize: 128,
    },
    a,
  ],
  l = {
    ...n[0],
    tokens: 8192,
    requests: 4,
    weightBits: 16,
    cacheBits: 16,
    reserveGiB: 2,
  };
function r(e) {
  let t = e / 0x40000000;
  return t > 0 && t < 0.01 ? "<0.01" : t.toFixed(2);
}
var i = {
  default: {
    bar: "sQ47Hq_bar",
    box: "sQ47Hq_box",
    controls: "sQ47Hq_controls",
    foot: "sQ47Hq_foot",
    model: "sQ47Hq_model",
    result: "sQ47Hq_result",
    split: "sQ47Hq_split",
    total: "sQ47Hq_total",
  },
};
let o = {
  tokens: {
    label: "Tokens per request",
    min: 1,
    max: 2097152,
    step: 1,
  },
  requests: {
    label: "Concurrent requests",
    min: 1,
    max: 65536,
    step: 1,
  },
  reserveGiB: {
    label: "Runtime reserve (GiB)",
    min: 0,
    max: 4096,
    step: "any",
  },
  parameters: {
    label: "Parameters (billions)",
    min: 0.001,
    max: 1e4,
    step: "any",
  },
  layers: {
    label: "Attention layers",
    min: 1,
    max: 1024,
    step: 1,
  },
  kvHeads: {
    label: "KV heads per layer",
    min: 1,
    max: 1024,
    step: 1,
  },
  headSize: {
    label: "Head dimension",
    min: 1,
    max: 4096,
    step: 1,
  },
};
function c(e, t) {
  let { min: s, max: a, step: n } = o[e];
  return !Number.isFinite(t) || t < s || t > a || (1 === n && !Number.isInteger(t));
}
function u({ inputs: e }) {
  var s, l;
  let o = (function (e) {
      let {
          parameters: t,
          weightBits: s,
          layers: a,
          kvHeads: n,
          headSize: l,
          cacheBits: r,
          tokens: i,
          requests: o,
          reserveGiB: c,
        } = e,
        u = (1e9 * t * s) / 8,
        d = (2 * a * n * l * r) / 8,
        h = d * i * o,
        m = 0x40000000 * c;
      return {
        weights: u,
        cache: h,
        reserve: m,
        bytesPerToken: d,
        total: u + h + m,
      };
    })(e),
    c =
      ((s = e.name),
      (l = e.tokens),
      n.some((e) => e.name === s)
        ? l > 131072
          ? "This estimate exceeds the model’s 131,072-token context window. Reduce the tokens per request to stay within it."
          : s !== a.name && l > 32768
            ? "Qwen2.5 defaults to 32,768 tokens. Longer inputs require an extended-context configuration such as YaRN."
            : null
        : null),
    d = [
      {
        label: "Weights",
        bytes: o.weights,
      },
      {
        label: "KV cache",
        bytes: o.cache,
      },
      {
        label: "Reserve",
        bytes: o.reserve,
      },
    ];
  return (
    <JSX.Fragment>
      {c && (
        <p>
          <strong>{"Context limit."}</strong> {c}
        </p>
      )}
      <span>{"Estimated GPU memory"}</span>
      <div className={i.default.total}>
        <strong>
          {r(o.total)}
          {" GiB"}
        </strong>
        <span>
          {(o.total / 1e9).toFixed(2)}
          {" GB"}
        </span>
      </div>
      <div aria-hidden="true" className={i.default.bar}>
        {d.map(({ label: e, bytes: s }) => (
          <span
            key={e}
            style={{
              width: `${(100 * s) / o.total}%`,
            }}
          />
        ))}
      </div>
      <dl className={i.default.split}>
        {d.map(({ label: e, bytes: s }) => (
          <div key={e}>
            <dt>{e}</dt>
            <dd>
              {r(s)}
              {" GiB"}
            </dd>
          </div>
        ))}
      </dl>
    </JSX.Fragment>
  );
}
MemoryCalculator = {
  default: function () {
    let [e, a] = React.useState(l),
      r = Object.keys(o).find((t) => c(t, e[t]));
    function d(s, n = false) {
      let { label: l, min: r, max: i, step: u } = o[s];
      return (
        <label>
          {l}
          <input
            type="number"
            min={r}
            max={i}
            step={u}
            inputMode={1 === u ? "numeric" : "decimal"}
            required={true}
            value={Number.isFinite(e[s]) ? e[s] : ""}
            aria-invalid={c(s, e[s])}
            onChange={(t) =>
              a({
                ...e,
                name: n ? "Custom" : e.name,
                [s]: t.target.valueAsNumber,
              })
            }
          />
        </label>
      );
    }
    return (
      <section className={i.default.box} aria-label="Inference memory estimate">
        <div className={i.default.controls}>
          <label>
            {"Model"}
            <select
              value={e.name}
              onChange={(t) => {
                let s = t.target.value,
                  l = n.find((e) => e.name === s);
                a({
                  ...e,
                  ...l,
                  name: s,
                });
              }}
            >
              {n.map(({ name: e }) => (
                <option key={e}>{e}</option>
              ))}
              <option>{"Custom"}</option>
            </select>
          </label>
          {d("reserveGiB")}
          {d("tokens")}
          {d("requests")}
          <label>
            {"Weight precision"}
            <select
              value={e.weightBits}
              onChange={(t) =>
                a({
                  ...e,
                  weightBits: Number(t.target.value),
                })
              }
            >
              <option value={16}>{"16-bit (BF16 or FP16)"}</option>
              <option value={8}>{"8-bit"}</option>
              <option value={4}>{"4-bit"}</option>
            </select>
          </label>
          <label>
            {"KV cache precision"}
            <select
              value={e.cacheBits}
              onChange={(t) =>
                a({
                  ...e,
                  cacheBits: Number(t.target.value),
                })
              }
            >
              <option value={16}>{"16-bit"}</option>
              <option value={8}>{"8-bit"}</option>
            </select>
          </label>
        </div>
        <details className={i.default.model} open={"Custom" === e.name}>
          <summary>{"Model architecture"}</summary>
          <div className={i.default.controls}>
            {d("parameters", true)}
            {d("layers", true)}
            {d("kvHeads", true)}
            {d("headSize", true)}
          </div>
        </details>
        <div role="status" aria-atomic="true" className={i.default.result}>
          {r ? (
            <span>
              {"Enter "}
              {1 === o[r].step ? "a whole number" : "a number"}
              {" between "}
              {o[r].min}
              {" and "}
              {o[r].max}
              {" for "}
              {o[r].label.toLowerCase()}
              {"."}
            </span>
          ) : (
            JSX.jsx(u, {
              inputs: e,
            })
          )}
        </div>
        <div className={i.default.foot}>
          <span>{"Include prompt and generated tokens in each request."}</span>
          <button type="button" onClick={() => a(l)}>
            {"Reset"}
          </button>
        </div>
      </section>
    );
  },
};

import * as JSX from "react/jsx-runtime";
import * as React from "react";
export let OomReader;
var l = {
  default: {
    actions: "_48ulSW_actions",
    figures: "_48ulSW_figures",
    reader: "_48ulSW_reader",
  },
};
let i =
    "CUDA out of memory. Tried to allocate 1.50 GiB. GPU 0 has a total capacity of 24.00 GiB of which 512 MiB is free. Of the allocated memory 22.00 GiB is allocated by PyTorch, and 256 MiB is reserved by PyTorch but unallocated.",
  s = {
    bytes: 1,
    B: 1,
    KiB: 1024,
    MiB: 1048576,
    GiB: 0x40000000,
    TiB: 0x10000000000,
  };
function a(e) {
  if (!e) return null;
  let r = Number(e[1]) * s[e[2]];
  return Number.isFinite(r) ? r : null;
}
function n(e) {
  return 0 === e
    ? "0 MiB"
    : e < 1048576
      ? "<1 MiB"
      : `${(e / 1048576).toLocaleString("en-US", {
          maximumFractionDigits: 1,
        })} MiB`;
}
function o({ line: e }) {
  let t = a(e.match(/Tried to allocate (\d+(?:\.\d+)?) (bytes|[KMGT]iB|B)\b/)),
    i = a(e.match(/of which (\d+(?:\.\d+)?) (bytes|[KMGT]iB|B) is free/)),
    s = a(e.match(/\b(\d+(?:\.\d+)?) (bytes|[KMGT]iB|B) is reserved by PyTorch but unallocated/));
  if (!e.trim()) return <p>{"Paste one CUDA error or load the example."}</p>;
  if (!t || null === i || 2 !== e.split("Tried to allocate").length)
    return (
      <p>
        {
          "Use one PyTorch error containing “Tried to allocate” and “of which … is free” with the units shown."
        }
      </p>
    );
  let c = Math.max(0, t - i);
  return (
    <JSX.Fragment>
      <dl className={l.default.figures}>
        <div>
          <dt>{"Requested"}</dt>
          <dd>{n(t)}</dd>
        </div>
        <div>
          <dt>{"Free on GPU"}</dt>
          <dd>{n(i)}</dd>
        </div>
        <div>
          <dt>{"Shortfall"}</dt>
          <dd>{n(c)}</dd>
        </div>
      </dl>
      <p>
        {null !== s && (
          <JSX.Fragment>
            {"PyTorch reports "}
            {n(s)}
            {" reserved but unused. "}
          </JSX.Fragment>
        )}
        {null !== s && s < c
          ? "Even if all of that space were reusable, this allocation would still fall short. Reduce the batch or free live tensors first."
          : "Inspect the allocator and other processes. The reported totals alone cannot tell you whether one block of this size was available."}
      </p>
    </JSX.Fragment>
  );
}
OomReader = {
  OomReader: function () {
    let [e, s] = React.useState(i);
    return (
      <div className={`${l.default.reader} ph-no-capture`}>
        <label htmlFor="cuda-error">{"PyTorch error message"}</label>
        <textarea
          id="cuda-error"
          rows={5}
          maxLength={8192}
          value={e}
          onChange={(e) => s(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          aria-describedby="cuda-hint"
        />
        <div className={l.default.actions}>
          <small id="cuda-hint">{"Parsed in your browser. Values are approximate."}</small>
          <button type="button" onClick={() => s(e === i ? "" : i)}>
            {e === i ? "Clear example" : "Load example"}
          </button>
        </div>
        <div role="status">
          {JSX.jsx(o, {
            line: e,
          })}
        </div>
      </div>
    );
  },
};

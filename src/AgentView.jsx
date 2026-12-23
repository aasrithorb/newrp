import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Markdown } from "./Markdown.jsx";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
export let AgentView;
function MarkdownDialog({ page: e, onClose: a }) {
  let l = React.useMemo(() => ("compute" === e ? Markdown.q() : Markdown.V()), [e]),
    [c, u] = Hooks.useCopy(),
    h = React.useRef(null),
    d = "compute" === e ? Content.links.computeMd : Content.links.enterpriseMd;
  return (
    React.useEffect(() => {
      let e = document.body.style.overflow;
      ((document.body.style.overflow = "hidden"), h.current?.focus());
      let t = (e) => "Escape" === e.key && a();
      return (
        window.addEventListener("keydown", t),
        () => {
          ((document.body.style.overflow = e), window.removeEventListener("keydown", t));
        }
      );
    }, [a]),
    (
      <div className="av-backdrop" onMouseDown={(e) => e.target === e.currentTarget && a()}>
        <div
          className="av-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="This page as an agent reads it"
          tabIndex={-1}
          ref={h}
        >
          <div className="av-head">
            <span className="av-title">
              <span className="av-dot" aria-hidden="true" />
              {d.replace(/^\./, "")} <span className="av-dim">{"· what an agent reads"}</span>
            </span>
            <span className="av-actions">
              <button type="button" onClick={() => u(l)}>
                {c ? "Copied" : "Copy markdown"}
              </button>
              <a href={d} target="_blank" rel="noreferrer">
                {"Open raw"}
              </a>
              <button type="button" onClick={a} aria-label="Close">
                {"Close"}
              </button>
            </span>
          </div>
          <pre className="av-body" tabIndex={0}>
            {l}
          </pre>
        </div>
      </div>
    )
  );
}
AgentView = {
  Button: function ({ page: e, className: i, label: n = "Agent view" }) {
    let [s, a] = React.useState(false),
      l = React.useRef(null);
    return (
      <JSX.Fragment>
        <button type="button" ref={l} className={i} aria-haspopup="dialog" onClick={() => a(true)}>
          {n}
        </button>
        {s && (
          <MarkdownDialog
            page={e}
            onClose={() => {
              (a(false), l.current?.focus());
            }}
          />
        )}
      </JSX.Fragment>
    );
  },
};

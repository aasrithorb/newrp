import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Markdown } from "./Markdown.jsx";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { Embeds } from "./Embeds.jsx";
import { URLs } from "./URLs.jsx";
export let AgentView, Demo;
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
let c = `${URLs.I(Embeds.g.demo.path)}?look=fluid`,
  u = new URL(c).origin,
  h = null;
function d(e) {
  if (e.target !== e.currentTarget) return false;
  let t = e.currentTarget.getBoundingClientRect();
  return e.clientX < t.left || e.clientX > t.right || e.clientY < t.top || e.clientY > t.bottom;
}
Demo = {
  Dialog: function () {
    let e = React.useRef(null),
      i = React.useRef(null),
      s = React.useRef(null),
      o = React.useRef(null),
      a = React.useRef(false),
      l = React.useRef(false),
      p = React.useRef(0),
      f = React.useRef(false),
      [m, g] = React.useState(false),
      [v, y] = React.useState(false),
      [b, _] = React.useState(false),
      [w, x] = React.useState(null);
    return (
      React.useEffect(() => {
        let t = (t) => {
          let r = e.current;
          r &&
            !r.open &&
            ((o.current = t),
            r.showModal(),
            i.current?.focus(),
            a.current ||
              ((a.current = true),
              g(true),
              (p.current = window.setTimeout(() => {
                l.current || y(true);
              }, 1700))));
        };
        return (
          (h = t),
          () => {
            (h === t && (h = null), window.clearTimeout(p.current));
          }
        );
      }, []),
      React.useEffect(() => {
        let t = false,
          r = null,
          i = 0,
          n = () => {
            t || ((t = true), window.clearTimeout(i), _(true));
          },
          o = (o) => {
            let a = s.current?.contentWindow;
            if (!a || o.source !== a || o.origin !== u) return;
            let c = o.data;
            "object" == typeof c &&
              null !== c &&
              ("clusy:meet:ready" === c.type
                ? ((l.current = true),
                  window.clearTimeout(p.current),
                  y(false),
                  a.postMessage(
                    {
                      type: "clusy:meet:theme",
                      theme: "light",
                    },
                    u,
                  ),
                  t ||
                    (window.clearTimeout(i),
                    (i = window.setTimeout(() => {
                      (null !== r && x(r), n());
                    }, 400))))
                : "clusy:meet:resize" === c.type &&
                    "number" == typeof c.height &&
                    Number.isFinite(c.height) &&
                    c.height > 0
                  ? ((r = Math.min(4e3, Math.ceil(c.height))), t ? x(r) : "light" === c.theme && (x(r), n()))
                  : "clusy:meet:dismiss" === c.type && e.current?.open && e.current.close());
          };
        return (
          window.addEventListener("message", o),
          () => {
            (window.removeEventListener("message", o), window.clearTimeout(i));
          }
        );
      }, []),
      (
        <dialog
          ref={e}
          className="hb-talk"
          aria-labelledby="hb-talk-title"
          aria-describedby="hb-talk-length"
          data-ready={b ? "" : void 0}
          data-lenis-prevent=""
          style={
            w
              ? {
                  "--calendar-height": `${w}px`,
                }
              : void 0
          }
          onPointerDown={(e) => {
            f.current = d(e);
          }}
          onClick={(e) => {
            (f.current && d(e) && e.currentTarget.close(), (f.current = false));
          }}
          onClose={() =>
            o.current?.focus({
              preventScroll: true,
            })
          }
        >
          <div className="hb-talk-head">
            <span className="hb-talk-mark" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="4" y="5.5" width="16" height="14" rx="3" />
                <path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5" />
              </svg>
            </span>
            <div className="hb-talk-heading">
              <h2 id="hb-talk-title" className="hb-talk-title">
                {Content.booking.button}
              </h2>
              <p id="hb-talk-length" className="hb-talk-length">
                {Content.booking.length}
              </p>
            </div>
            <button
              ref={i}
              type="button"
              className="hb-talk-close"
              aria-label="Close"
              onClick={() => e.current?.close()}
            >
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
              </svg>
            </button>
          </div>
          <div className="hb-talk-body">
            <div className="hb-talk-wait" aria-hidden={!!b || void 0}>
              <div className="hb-talk-ghost-head" aria-hidden="true">
                <i />
                <span>
                  <i />
                  <i />
                </span>
              </div>
              <div className="hb-talk-ghost" aria-hidden="true">
                {Array.from(
                  {
                    length: 35,
                  },
                  (e, r) => (
                    <i
                      key={r}
                      style={{
                        "--d": (r % 7) + Math.floor(r / 7),
                      }}
                    />
                  ),
                )}
              </div>
              {!b && (
                <p className="hb-talk-status" role="status">
                  {v ? "Email our team with your preferred time and the task you want to discuss." : "Preparing your meeting request…"}
                </p>
              )}
              {!b && v && (
                <a
                  className="hb-btn hb-btn-grey"
                  href={Content.links.meetDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {"Request a demo by email"}
                </a>
              )}
            </div>
            <iframe
              ref={s}
              className="hb-talk-frame"
              title="Choose a time to talk with the Hyperparameter team"
              src={m && location.hostname.endsWith("fluid.sh") ? c : void 0}
              allow="clipboard-write"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </dialog>
      )
    );
  },
  isBookingLink: (e) => e === Content.links.meet,
  open: function (e) {
    !h ||
      e.defaultPrevented ||
      0 !== e.button ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      ("function" == typeof HTMLDialogElement && (e.preventDefault(), h(e.currentTarget)));
  },
};


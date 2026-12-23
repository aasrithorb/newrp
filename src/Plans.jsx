import * as JSX from "react/jsx-runtime";
import * as React from "react";
import * as ReactDOM from "react-dom";
import { PlanLinks } from "./PlanLinks.jsx";
import { Calls } from "./Calls.jsx";
import { Account } from "./Account.jsx";
import { PlanText } from "./PlanText.jsx";
export let Sales, Plans;
let n = Calls.x.find(({ key: e }) => "meeting" === e).durationMinutes,
  i = {
    title: "Talk to us",
    length: `${n} minutes`,
    loading: "Loading available times…",
    slow: "Continue on Fluid to choose a time.",
    direct: "Open the booking page",
    newTab: "(opens in a new tab)",
    frame: "Choose a time to talk with the Clusy team",
    close: "Close",
  },
  l = new URL(PlanLinks._).origin,
  o = "talk-to-us",
  d = "talk-to-us-title",
  c = "talk-to-us-length",
  u = "--talk-gap",
  h = [],
  m = new Set(),
  p = null;
function b(e) {
  return (
    m.add(e),
    () => {
      m.delete(e);
    }
  );
}
let x = () => () => {},
  y = () =>
    "function" == typeof HTMLDialogElement && "function" == typeof HTMLDialogElement.prototype.showModal;
function j({ className: e, children: n }) {
  let i = React.useId(),
    l = React.useRef(null),
    d = React.useSyncExternalStore(x, y, () => false),
    c = React.useSyncExternalStore(
      b,
      () => (h[0]?.id === i ? h[0].site : null),
      () => null,
    );
  return (
    React.useEffect(() => {
      let e = l.current;
      if (d && e) {
        var s;
        return (
          (s = {
            id: i,
            site: e.closest(".fluid-site") ?? document.body,
          }),
          h.push(s),
          m.forEach((e) => e()),
          () => {
            let e = h.indexOf(s);
            (e >= 0 && h.splice(e, 1), m.forEach((e) => e()));
          }
        );
      }
    }, [d, i]),
    (
      <JSX.Fragment>
        <a
          ref={l}
          className={e}
          href={PlanLinks.I}
          onClick={(e) => {
            var s;
            !p ||
              (s = e).defaultPrevented ||
              0 !== s.button ||
              s.metaKey ||
              s.ctrlKey ||
              s.shiftKey ||
              s.altKey ||
              (e.preventDefault(), p(e.currentTarget));
          }}
          aria-haspopup={d ? "dialog" : void 0}
          aria-controls={d ? o : void 0}
        >
          {n}
        </a>
        {c ? ReactDOM.createPortal(JSX.jsx(g, {}), c) : null}
      </JSX.Fragment>
    )
  );
}
function f(e) {
  if (e.target !== e.currentTarget) return false;
  let s = e.currentTarget.getBoundingClientRect();
  return e.clientX < s.left || e.clientX > s.right || e.clientY < s.top || e.clientY > s.bottom;
}
function g() {
  let e = React.useRef(null),
    r = React.useRef(null),
    n = React.useRef(null),
    h = React.useRef(null),
    m = React.useRef(false),
    b = React.useRef(false),
    x = React.useRef(0),
    y = React.useRef(false),
    [j, g] = React.useState(false),
    [v, k] = React.useState(false),
    [C, G] = React.useState(false),
    [S, $] = React.useState(false),
    [M, U] = React.useState(null);
  return (
    React.useEffect(() => {
      let s = (s) => {
        let t = e.current;
        if (!t || t.open) return;
        h.current = s;
        let a = document.documentElement;
        (a.style.setProperty(u, `${Math.max(0, window.innerWidth - a.clientWidth)}px`),
          t.showModal(),
          r.current?.focus(),
          m.current ||
            ((m.current = true),
            g(true),
            (x.current = window.setTimeout(() => {
              b.current || k(true);
            }, 1700))));
      };
      return (
        (p = s),
        () => {
          (p === s && (p = null), window.clearTimeout(x.current));
        }
      );
    }, []),
    React.useEffect(() => {
      let s = window.matchMedia("(prefers-color-scheme: dark)"),
        t = null,
        r = false,
        a = null,
        i = 0,
        o = 0,
        d = () => {
          let e = n.current?.contentWindow;
          if (e && b.current) {
            let r;
            ((t =
              "light" === (r = document.documentElement.getAttribute("data-fluid-theme")) || "dark" === r
                ? r
                : s.matches
                  ? "dark"
                  : "light"),
              e.postMessage(
                {
                  type: "clusy:meet:theme",
                  theme: t,
                },
                l,
              ));
          }
        },
        c = () => {
          r ||
            ((r = true),
            window.clearTimeout(i),
            (o = requestAnimationFrame(() => {
              o = requestAnimationFrame(() => G(true));
            })));
        },
        u = (s) => {
          if (
            !(function (e, s, t = l) {
              return null != s && e.source === s && e.origin === t;
            })(s, n.current?.contentWindow)
          )
            return;
          let o = (function (e) {
            if ("object" != typeof e || null === e) return null;
            let { type: s, height: t, theme: r } = e;
            return "clusy:meet:ready" === s
              ? {
                  kind: "ready",
                }
              : "clusy:meet:dismiss" === s
                ? {
                    kind: "dismiss",
                  }
                : "clusy:meet:resize" === s && "number" == typeof t && Number.isFinite(t) && t > 0
                  ? {
                      kind: "resize",
                      height: Math.min(4e3, Math.ceil(t)),
                      theme: "light" === r || "dark" === r ? r : null,
                    }
                  : null;
          })(s.data);
          o?.kind === "ready"
            ? ((b.current = true),
              window.clearTimeout(x.current),
              k(false),
              d(),
              window.clearTimeout(i),
              r ||
                (i = window.setTimeout(() => {
                  (null !== a && U(a), c());
                }, 400)))
            : o?.kind === "resize"
              ? ((a = o.height), r ? U(o.height) : null !== o.theme && o.theme === t && (U(o.height), c()))
              : o?.kind === "dismiss" && e.current?.open && e.current.close();
        },
        h = new MutationObserver(d);
      return (
        h.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-fluid-theme"],
        }),
        s.addEventListener("change", d),
        window.addEventListener("message", u),
        () => {
          (h.disconnect(),
            s.removeEventListener("change", d),
            window.removeEventListener("message", u),
            window.clearTimeout(i),
            cancelAnimationFrame(o));
        }
      );
    }, []),
    (
      <dialog
        ref={e}
        id={o}
        className="talk-dialog"
        aria-labelledby={d}
        aria-describedby={c}
        data-ready={C ? "" : void 0}
        data-slow={v && !C ? "" : void 0}
        data-scrolled={S ? "" : void 0}
        style={
          M
            ? {
                "--calendar-height": `${M}px`,
              }
            : void 0
        }
        onPointerDown={(e) => {
          y.current = f(e);
        }}
        onClick={(e) => {
          (y.current && f(e) && e.currentTarget.close(), (y.current = false));
        }}
        onClose={() => {
          (document.documentElement.style.removeProperty(u),
            h.current?.focus({
              preventScroll: true,
            }));
        }}
      >
        <div className="talk-head">
          <div className="talk-heading">
            <h2 id={d} className="talk-title">
              {i.title}
            </h2>
            <p id={c} className="talk-length">
              <N />
              {i.length}
            </p>
          </div>
          <button
            ref={r}
            type="button"
            className="talk-close"
            aria-label={i.close}
            onClick={() => e.current?.close()}
          >
            <P />
          </button>
        </div>
        <div className="talk-body" onScroll={(e) => $(e.currentTarget.scrollTop > 0)}>
          {JSX.jsx(w, {
            slow: v,
          })}
          <iframe
            ref={n}
            className="talk-frame"
            title={i.frame}
            src={undefined}
            allow="clipboard-write"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </dialog>
    )
  );
}
function w({ slow: e }) {
  return (
    <div className="talk-wait">
      <div className="talk-ghost-month">
        <i />
        <span className="talk-ghost-arrows">
          <i />
          <i />
        </span>
      </div>
      <div className="talk-ghost-week">
        {Array.from(
          {
            length: 7,
          },
          (e, t) => (
            <i key={t} />
          ),
        )}
      </div>
      <div className="talk-ghost-days">
        {Array.from(
          {
            length: 35,
          },
          (e, t) => (
            <i key={t} />
          ),
        )}
      </div>
      <div className="talk-ghost-zone">
        <i />
        <div className="talk-note">
          <p className="talk-status" role="status">
            {e ? i.slow : i.loading}
          </p>
          <a
            className="btn talk-direct"
            href={PlanLinks.I}
            target="_blank"
            rel="noopener noreferrer"
            hidden={!e}
          >
            {i.direct}
            <span className="sr-only"> {i.newTab}</span>
            {JSX.jsx(k, {})}
          </a>
        </div>
      </div>
    </div>
  );
}
let v = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};
function N() {
  return (
    <svg {...v} width="14" height="14">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
function k() {
  return (
    <svg {...v} width="14" height="14">
      <path d="M8 16L16 8M9.5 8H16v6.5" />
    </svg>
  );
}
function P() {
  return (
    <svg {...v} width="16" height="16">
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  );
}
Sales = {
  f: j,
};
let S =
    "On every plan, Fluid saves your Python jobs mid-run and moves them to cheaper GPUs or other clouds. Distributed training is on Team.",
  $ = "Everything that saves and moves a single-process job, with no card and no time limit.",
  M = [
    {
      title: PlanText.R,
      body: ["On your own AWS, Google Cloud, Azure or Modal accounts, and your credits still apply."],
    },
    {
      title: "No checkpoint code",
      body: ["Your script runs as written, and Fluid saves it when needed, random state included."],
    },
    {
      title: "Survives spot reclaims",
      body: [
        "Fluid saves the job within AWS's ",
        {
          keep: "2-minute",
        },
        " warning, and you resume it wherever you like.",
      ],
    },
    {
      title: "Out-of-memory rescue",
      body: [
        "If your loop hits ",
        {
          keep: "CUDA out of memory",
        },
        ", you resume that step on a bigger GPU.",
      ],
    },
    {
      title: "A smaller cloud bill",
      body: ["Shift to a cheaper GPU or another cloud, and the job continues from the same step."],
    },
    {
      title: "Runs from your coding agent",
      body: ["Claude Code, Codex or Cursor launches and moves your jobs without your cloud keys."],
    },
  ],
  U = "More compute and distributed training, at one price for the whole team.",
  F = [
    {
      title: PlanText.L,
      body: PlanText.c,
    },
    {
      title: "Distributed training",
      body: [
        {
          keep: "Multi-GPU",
        },
        " torchrun jobs ",
        {
          keep: "saved as one,",
        },
        " ",
        {
          keep: "multi-node",
        },
        " runs, and ",
        {
          keep: "TorchTitan",
        },
        " or ",
        {
          keep: "DeepSpeed",
        },
        " added with you.",
      ],
    },
    {
      title: "Enterprise cloud connections",
      body: [
        "A founder connects your ",
        {
          keep: "CoreWeave",
        },
        ", ",
        {
          keep: "Nebius",
        },
        ", ",
        {
          keep: "Crusoe",
        },
        " or other GPU machines with you.",
      ],
    },
    {
      title: "Everyone in one workspace",
      body: ["Invite people by email at no extra cost, and they share your clouds and jobs."],
    },
    {
      title: "Founder onboarding",
      body: ["A founder sets Fluid up with your team, through your first runs."],
    },
    {
      title: "A direct line to us",
      body: ["Your own Slack channel with us, and a founder's number to call or text anytime."],
    },
  ],
  T = "Fluid built with you in your cloud, cluster or data center, for its teams and whoever runs it.",
  A = [
    {
      title: "Kept in your account",
      body: ["We build it so credentials, checkpoints and records never leave your account or cluster."],
    },
    {
      title: "On-prem deployment",
      body: ["We deploy Fluid with you in your own data center, on your own hardware."],
    },
    {
      title: "Your regions, your rules",
      body: [
        "We deploy in the regions you choose, under your compliance and ",
        {
          keep: "data-residency",
        },
        " rules.",
      ],
    },
    {
      title: "Custom fabrics and hardware",
      body: [
        "We optimize and size Fluid with you for ",
        {
          keep: "NVLink",
        },
        ", ",
        {
          keep: "InfiniBand",
        },
        " or your own hardware.",
      ],
    },
    {
      title: "Any language or framework",
      body: ["We add support for the languages and frameworks your team runs."],
    },
    {
      title: "Take back any machine",
      body: ["Given enough notice, Fluid moves or saves its jobs, and they continue from the same step."],
    },
    {
      title: "First in line, day and night",
      body: ["We answer you first, 24 hours a day, on your Slack channel or a founder's number."],
    },
    {
      title: "Security",
      body: [
        "Ready for security review, and our ",
        {
          keep: "SOC 2 Type I",
        },
        " report on request.",
      ],
    },
  ],
  E = [
    {
      question: "Do I still pay my cloud?",
      answer: [
        "Yes, as you do today, at your own rates and with your credits. Fluid sells no machines, so your plan is all you pay us.",
      ],
    },
    {
      question: "What counts as compute?",
      answer: [
        "Every cloud machine Fluid runs for you, at its quoted price, by the second. Disks, data transfer and your own machines never count.",
      ],
    },
    {
      question: "What happens at the limit?",
      answer: [
        "Running jobs keep running, and saved jobs still resume. Fluid starts no new jobs until an Owner adds compute or moves to Team, or the next month begins. We never bill for going over: it comes out of the compute you get next.",
      ],
    },
    {
      question: "Is Free a trial?",
      answer: ["No. Free has no time limit and needs no card, so stay on it as long as you like."],
    },
    {
      question: "Who can buy?",
      answer: [
        "Anyone. Get Team takes you straight to Stripe's checkout page, where you pay by card, ",
        {
          keep: "Apple Pay",
        },
        " or ",
        {
          keep: "Google Pay.",
        },
        " Then you sign in with the email address you paid with, and Team starts on your workspace. After that, an Owner adds compute or switches to yearly on the Billing page, charged to the payment method saved there. A coding agent buys only when an Owner allows it.",
      ],
    },
    {
      question: "Can I cancel?",
      answer: [
        `Yes, anytime. An Owner ends Team in one click on the Billing page. It runs to the end of the month or year you paid for, then you are back on Free with your jobs and people still there. ${PlanText.C} Nothing is refunded.`,
      ],
    },
    {
      question: "What is distributed training?",
      answer: [
        "On Team, Fluid runs your torchrun script as one process per GPU on one machine, and saves, moves and resumes it as one job, on AWS, Modal, ",
        {
          keep: "Lambda Cloud",
        },
        " or your own machines. It also checkpoints the job from about 10 minutes in, so if a process is killed or runs out of memory, you lose only the work since the last checkpoint. ",
        {
          keep: "Multi-node",
        },
        " jobs run on ",
        {
          keep: "on-demand",
        },
        " GPU machines, on AWS or on Google Cloud's ",
        {
          keep: "a2-highgpu-8g,",
        },
        " and move live as one group, without those checkpoints. For ",
        {
          keep: "TorchTitan",
        },
        ", ",
        {
          keep: "DeepSpeed",
        },
        " or another framework you train with, talk to us and we build support with you.",
      ],
    },
    {
      question: "How does Dedicated work?",
      answer: [
        "Each Dedicated deployment is built to order, starting with a call. We deploy Fluid with you inside your own cloud account, cluster or data center, so credentials, checkpoints and records stay with you. We tune it to your fabric and hardware, and add the languages and frameworks you run. It suits the teams running jobs and the people who own or manage the compute: a company's GPU cluster, a lab's shared one, or a provider's fleet.",
      ],
    },
  ];
function R({ parts: e }) {
  return (
    <JSX.Fragment>
      {e.map((e, r) => (
        <React.Fragment key={r}>
          {"string" == typeof e ? e : <span className="nowrap">{e.keep}</span>}
        </React.Fragment>
      ))}
    </JSX.Fragment>
  );
}
function W({ title: e, children: t }) {
  return (
    <li>
      <strong className="pricing-item-title">{e}</strong>
      {t}
    </li>
  );
}
function B({ parts: e }) {
  return (
    <span className="pricing-item-body">
      <R parts={e} />
    </span>
  );
}
function H({ id: e, divided: t = false, name: r, price: a, lead: n, action: i, label: l, children: o }) {
  return (
    <article className="pricing-plan" data-divided={t ? "" : void 0} aria-labelledby={`plan-${e}-name`}>
      <div className="pricing-plan-head">
        {r}
        {a}
        <p className="pricing-plan-lead">{n}</p>
        <div className="pricing-plan-action">{i}</div>
      </div>
      <div className="pricing-plan-body">
        <p className="pricing-plan-label" id={`plan-${e}-list`}>
          {l}
        </p>
        <ul className="pricing-list" role="list" aria-labelledby={`plan-${e}-name plan-${e}-list`}>
          {o}
        </ul>
      </div>
    </article>
  );
}
Plans = {
  S: A,
  s: T,
  l: M,
  G: $,
  t: S,
  n: E,
  _: F,
  u: U,
  U: function () {
    let e = Account.useSignedIn(),
      [r, n] = React.useState("month");
    return (
      <section id="pricing" className="home-section home-pricing" aria-labelledby="pricing-title">
        <div className="home-section-copy">
          <h2 id="pricing-title">{"Pricing"}</h2>
          <p>{S}</p>
        </div>
        <div className="pricing-plans">
          <H
            id="free"
            name={<h3 id="plan-free-name">{"Free"}</h3>}
            price={
              <p className="pricing-price">
                <span className="pricing-figure">{PlanText.d}</span>
              </p>
            }
            lead={$}
            action={
              <a className="btn btn-primary" href={e ? PlanLinks.R : PlanLinks.g}>
                <span>{"Start free"}</span>
              </a>
            }
            label="Includes"
          >
            {M.map((e) => (
              <W key={e.title} title={e.title}>
                <B parts={e.body} />
              </W>
            ))}
          </H>
          <H
            id="team"
            divided={true}
            name={
              <div className="pricing-plan-name">
                <h3 id="plan-team-name">{"Team"}</h3>
                <div className="pricing-interval" role="group" aria-label="Billed">
                  {PlanText.K.map(({ id: e, label: t }) => (
                    <button
                      key={e}
                      type="button"
                      aria-pressed={r === e}
                      aria-controls="plan-team-price"
                      data-on={r === e ? "" : void 0}
                      onClick={() => n(e)}
                    >
                      <span className="pricing-interval-word" data-word={t}>
                        {t}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            }
            price={
              <div
                className="pricing-stack pricing-price-stack"
                id="plan-team-price"
                aria-live="polite"
                aria-atomic="true"
              >
                {PlanText.K.map(({ id: e }) => (
                  <div key={e} data-interval={e} data-shown={r === e}>
                    <p className="pricing-price">
                      <span className="pricing-figure">{PlanText.a[e].figure}</span>{" "}
                      <span className="pricing-unit">{PlanText.a[e].unit}</span>
                    </p>
                    <p className="pricing-note">
                      <R parts={PlanText.a[e].note} />
                    </p>
                  </div>
                ))}
              </div>
            }
            lead={U}
            action={
              <a className="btn" href={PlanLinks.O(r)} rel="nofollow">
                <span>{"Get Team"}</span>
              </a>
            }
            label="Everything in Free, plus"
          >
            {F.map((e) => (
              <W key={e.title} title={e.title}>
                <B parts={e.body} />
              </W>
            ))}
          </H>
          <H
            id="dedicated"
            divided={true}
            name={<h3 id="plan-dedicated-name">{"Dedicated"}</h3>}
            price={
              <p className="pricing-price">
                <span className="pricing-figure">{"Custom"}</span>
              </p>
            }
            lead={T}
            action={JSX.jsx(j, {
              className: "btn",
              children: <span>{"Talk to us"}</span>,
            })}
            label="Everything in Team, plus"
          >
            {A.map((e) => (
              <W key={e.title} title={e.title}>
                <B parts={e.body} />
              </W>
            ))}
          </H>
        </div>
        <div className="pricing-questions">
          <h3>{"Questions"}</h3>
          <dl>
            {E.map(({ question: e, answer: t }) => (
              <div key={e}>
                <dt>{e}</dt>
                <dd>
                  <R parts={t} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  },
};

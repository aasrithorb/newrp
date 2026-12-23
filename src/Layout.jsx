import * as JSX from "react/jsx-runtime";
import * as React from "react";
import * as Links from "./router.jsx";
import { AgentView } from "./AgentView.jsx";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { Icons } from "./Icons.jsx";
import { Brand } from "./Brand.jsx";
import { Transition } from "./Transition.jsx";
export let Layout;
let newTabProps = (e) =>
    e &&
    e !== Content.links.start &&
    e !== Content.links.dashboard &&
    e !== Content.links.sandboxes &&
    (/^https?:\/\//.test(e) || /\.(md|txt)$/.test(e))
      ? {
          target: "_blank",
          rel: "noopener",
        }
      : {},
  f = (e) => "compute" === e || "enterprise" === e;
function ActionLink({ to: e, href: r, className: n, children: s }) {
  return e ? (
    <Links.default href={e} className={n}>
      {s}
    </Links.default>
  ) : (
    <a href={r} className={n} {...newTabProps(r)}>
      {s}
    </a>
  );
}
function Button({ children: e, to: r, href: i, tone: n = "accent", className: s = "" }) {
  return (
    <ActionLink to={r} href={i} className={`hp-btn hp-btn-${n} ${s}`}>
      {e}
    </ActionLink>
  );
}
function ProductIcon({ id: e, size: r = 20 }) {
  return (
    <svg
      width={r}
      height={r}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {"sandboxes" === e ? (
        <JSX.Fragment>
          <rect x="5.5" y="7.5" width="21" height="17" rx="3" />
          <path d="M13.5 12.5v7M18.5 12.5v7" />
        </JSX.Fragment>
      ) : (
        <JSX.Fragment>
          <rect x="4.5" y="18.5" width="9" height="8" rx="2" />
          <rect x="18.5" y="18.5" width="9" height="8" rx="2" />
          <path d="M9 14.5c0-4.4 3.1-7.5 7-7.5s7 3.1 7 7.5" />
          <path d="m20.4 12.2 2.6 2.6 2.6-2.6" />
        </JSX.Fragment>
      )}
    </svg>
  );
}
function useActiveProduct(e, t) {
  let [i, n] = React.useState(null);
  return (
    React.useEffect(() => {
      if (!e || !t) return;
      let r = () => n(Content.solutions.items.find((e) => e.href === `/${window.location.hash}`)?.id ?? null);
      return (
        r(),
        window.addEventListener("hashchange", r),
        () => window.removeEventListener("hashchange", r)
      );
    }, [e, t]),
    e ? i : null
  );
}
function ProductLink({ item: e, onClick: r, className: i, here: n }) {
  return (
    <Transition.SwitchLink
      href={e.href}
      className={i}
      onClick={r}
      aria-current={n === e.id ? "true" : void 0}
    >
      <span className="hp-sol-tile" aria-hidden="true">
        <ProductIcon id={e.id} />
      </span>
      <span className="hp-sol-text">
        <span className="hp-sol-name">{e.name}</span>
        <span className="hp-sol-line">{e.line}</span>
      </span>
    </Transition.SwitchLink>
  );
}
function SolutionsMenu({ home: e }) {
  let [i, n] = React.useState(false),
    o = useActiveProduct(e, i),
    a = React.useRef("click"),
    c = React.useRef(null),
    u = React.useRef(null),
    h = React.useRef(null),
    d = React.useRef(0),
    p = React.useId(),
    f = (e) => {
      (window.clearTimeout(d.current), (a.current = e), n(true));
    },
    m = () => {
      (window.clearTimeout(d.current), n(false));
    };
  return (
    React.useEffect(() => {
      if (!i) return;
      let e = (e) => {
          c.current?.contains(e.target) || m();
        },
        t = (e) => {
          if ("Escape" !== e.key) return;
          let t = c.current?.contains(document.activeElement);
          (m(), t && u.current?.focus());
        };
      return (
        window.addEventListener("pointerdown", e),
        window.addEventListener("keydown", t),
        () => {
          (window.removeEventListener("pointerdown", e), window.removeEventListener("keydown", t));
        }
      );
    }, [i]),
    React.useEffect(() => () => window.clearTimeout(d.current), []),
    (
      <div
        ref={c}
        className={`hp-sol${i ? " is-open" : ""}`}
        onPointerEnter={(e) => {
          "mouse" === e.pointerType && f(i && "click" === a.current ? "click" : "pointer");
        }}
        onPointerLeave={(e) => {
          "mouse" === e.pointerType &&
            "pointer" === a.current &&
            (d.current = window.setTimeout(() => n(false), 180));
        }}
        onBlur={(e) => {
          let t = e.relatedTarget;
          t && !e.currentTarget.contains(t) && m();
        }}
      >
        <button
          ref={u}
          type="button"
          className="hp-nav-link hp-sol-btn"
          aria-expanded={i}
          aria-controls={`${p}-panel`}
          onClick={() => (i && "click" === a.current ? m() : f("click"))}
          onKeyDown={(e) => {
            "ArrowDown" === e.key &&
              (e.preventDefault(),
              f("click"),
              requestAnimationFrame(() => h.current?.querySelector("a")?.focus()));
          }}
        >
          {Content.solutions.label}
          <span className="hp-sol-chev" aria-hidden="true">
            <Icons.Icon name="chev" size={9} />
          </span>
        </button>
        <div ref={h} id={`${p}-panel`} className="hp-sol-panel" hidden={!i}>
          <ul>
            {Content.solutions.items.map((e) => (
              <li key={e.id}>
                <ProductLink item={e} className="hp-sol-item" onClick={m} here={o} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  );
}
function CopySetup({ className: e = "" }) {
  let [r, i] = Hooks.useCopy();
  return (
    <div className={`hp-copy ${e}`}>
      <code className="hp-copy-text">{Content.agentSetup.line}</code>
      <button
        type="button"
        className="hp-copy-btn"
        onClick={() => i(Content.agentSetup.line)}
        aria-label="Copy the setup line"
      >
        <Icons.Icon name={r ? "check" : "copy"} size={14} />
        <span aria-hidden="true">{r ? "Copied" : "Copy"}</span>
      </button>
      <span className="hp-sr" role="status">
        {r ? "Setup line copied" : ""}
      </span>
    </div>
  );
}
const x = [
  {label:"Email Hyperparameter", href:`mailto:${Content.contact.email.address}`, icon:<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></svg>},
  {label:"Hyperparameter guides", href:Content.links.docs, icon:<Icons.Icon name="arrow" size={17}/>},
];
Layout = {
  Btn: Button,
  Close: function ({ title: e, children: r }) {
    return (
      <section className="hp-close" aria-labelledby="hp-close-h">
        <div className="hp-close-rule" aria-hidden="true" />
        <div className="hp-close-text" data-reveal={true}>
          <h2 className="hp-h2" id="hp-close-h">
            {e}
          </h2>
          <div className="hp-close-actions">{r}</div>
        </div>
      </section>
    );
  },
  Footer: function ({ page: e }) {
    let r = Hooks.routes(),
      i = [
        r.compute,
        r.enterprise,
        r.events,
        r.pricing,
        r.about,
        "/cases",
        Content.links.contact,
      ],
      [o, l, m, g] = Content.footer.columns,
      v = [
        o.links,
        [...l.links, ...m.links.filter(([, t]) => f(e) || t !== Content.links.computeMd)],
        g.links,
      ];
    return (
      <footer className="hp-footer">
        <Transition.SwitchLink
          href={r.compute}
          className="hp-foot-logo"
          aria-label="Hyperparameter home"
        >
          <Brand.Lockup size={30} />
        </Transition.SwitchLink>
        <div className="hp-foot-cols">
          {v.map((o, a) => (
            <ul key={a} className="hp-foot-col">
              {o.map(([n, o]) => {
                let a =
                  "/" === o
                    ? r.compute
                    : "/enterprise" === o
                      ? r.enterprise
                      : "/events" === o
                        ? r.events
                        : "/pricing" === o
                          ? r.pricing
                          : "/about" === o
                            ? r.about
                            : o === Content.links.computeMd && "enterprise" === e
                              ? Content.links.enterpriseMd
                              : o;
                return (
                  <li key={n}>
                    {i.includes(a.split("#")[0]) ? (
                      <Transition.SwitchLink href={a}>{n}</Transition.SwitchLink>
                    ) : (
                      <a href={a} {...newTabProps(a)}>
                        {n}
                      </a>
                    )}
                  </li>
                );
              })}
              {1 === a && f(e) && (
                <li>
                  <AgentView.Button
                    page={"enterprise" === e ? "enterprise" : "compute"}
                    className="hp-foot-agentview"
                  />
                </li>
              )}
            </ul>
          ))}
          <div className="hp-foot-agent">
            <p>{Content.agentSetup.lead}</p>
            <CopySetup className="hp-copy-field" />
            <ul className="hp-foot-social" aria-label="Contact links">
              {x.map((e) => (
                <li key={e.label}>
                  <a href={e.href} aria-label={e.label} title={e.label} {...newTabProps(e.href)}>
                    {e.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="hp-foot-bottom">
          <p>{Content.footer.copyright}</p>
          <p>{Content.footer.by}</p>
        </div>
      </footer>
    );
  },
  Header: function ({ page: e, logo: i = true }) {
    let n = Hooks.routes(),
      [l, f] = React.useState(false),
      [m, v] = React.useState(false),
      [w, x] = React.useState(false),
      k = React.useRef(null),
      S = React.useRef(null),
      T = React.useRef(null),
      C = React.useId();
    (Hooks.useButtonFeedback(k),
      React.useEffect(() => {
        let e = i ? null : (k.current?.closest(".hp")?.querySelector(".hp-hero-lockup") ?? null),
          t = () => {
            let t = window.scrollY > 2;
            (f(t), i || v(e ? e.getBoundingClientRect().bottom <= (k.current?.offsetHeight ?? 68) : t));
          };
        return (
          t(),
          window.addEventListener("scroll", t, {
            passive: true,
          }),
          window.addEventListener("resize", t, {
            passive: true,
          }),
          () => {
            (window.removeEventListener("scroll", t), window.removeEventListener("resize", t));
          }
        );
      }, [i]),
      React.useEffect(() => {
        if (!w) return;
        S.current?.querySelector("a, button")?.focus();
        let e = (e) => {
            "Escape" !== e.key || document.querySelector(".av-backdrop") || (x(false), T.current?.focus());
          },
          t = (e) => {
            let t = e.target;
            S.current?.contains(t) || T.current?.contains(t) || x(false);
          };
        return (
          window.addEventListener("keydown", e),
          window.addEventListener("pointerdown", t),
          () => {
            (window.removeEventListener("keydown", e), window.removeEventListener("pointerdown", t));
          }
        );
      }, [w]));
    let M = Hooks.useBookingLink(),
      P = useActiveProduct("compute" === e, w),
      E = () => x(false),
      j = (t) => (e === t ? "page" : void 0);
    return (
      <header ref={k} className={`hp-header${l ? " is-scrolled" : ""}${i || m ? "" : " no-logo"}`}>
        <Transition.SwitchLink href={n.compute} className="hp-logo" aria-label="Hyperparameter home">
          <span className="hp-logo-mark">
            <Brand.GradientMark size={17} />
          </span>
          <Brand.Wordmark size={19} className="hp-logo-word" />
        </Transition.SwitchLink>
        <nav className="hp-nav" aria-label="Main">
          <SolutionsMenu home={"compute" === e} />
          <Transition.SwitchLink href={n.pricing} className="hp-nav-link" aria-current={j("pricing")}>
            {"Pricing"}
          </Transition.SwitchLink>
          <Transition.SwitchLink href={n.enterprise} className="hp-nav-link" aria-current={j("enterprise")}>
            {"Enterprise"}
          </Transition.SwitchLink>
          <a href={Content.links.docs} className="hp-nav-link" {...newTabProps(Content.links.docs)}>
            {"Docs"}
          </a>
          <a href={Content.links.studio} className="hp-nav-link" aria-current={j("studio")} {...newTabProps(Content.links.studio)}>
            {"Studio"}
          </a>
          <Transition.SwitchLink href={n.about} className="hp-nav-link" aria-current={j("about")}>
            {"About"}
          </Transition.SwitchLink>
        </nav>
        <div className="hp-header-end">
          <Button href={M.href} className="hp-header-cta">
            {M.label}
          </Button>
          <button
            ref={T}
            type="button"
            className={`hp-menu-btn${w ? " is-open" : ""}`}
            aria-expanded={w}
            aria-controls={`${C}-menu`}
            aria-label={w ? "Close the menu" : "Open the menu"}
            onClick={() => x((e) => !e)}
          >
            <span className="hp-menu-lines" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
        <div ref={S} id={`${C}-menu`} className="hp-menu" hidden={!w} data-lenis-prevent={true}>
          <p className="hp-menu-label" id={`${C}-sol`}>
            {Content.solutions.label}
          </p>
          <ul className="hp-menu-sol" aria-labelledby={`${C}-sol`}>
            {Content.solutions.items.map((e) => (
              <li key={e.id}>
                <ProductLink item={e} className="hp-sol-item" onClick={E} here={P} />
              </li>
            ))}
          </ul>
          <ul>
            <li>
              <Transition.SwitchLink href={n.compute} onClick={E} aria-current={j("compute")}>
                {"Hyperparameter"}
              </Transition.SwitchLink>
            </li>
            <li>
              <Transition.SwitchLink href={n.pricing} onClick={E} aria-current={j("pricing")}>
                {"Pricing"}
              </Transition.SwitchLink>
            </li>
            <li>
              <Transition.SwitchLink href={n.enterprise} onClick={E} aria-current={j("enterprise")}>
                {"Enterprise"}
              </Transition.SwitchLink>
            </li>
            <li>
              <a href={Content.links.docs} {...newTabProps(Content.links.docs)}>
                {"Docs"}
              </a>
            </li>
            <li>
              <a href={Content.links.studio} aria-current={j("studio")} {...newTabProps(Content.links.studio)}>
                {"Studio"}
              </a>
            </li>
            <li>
              <Transition.SwitchLink href={n.about} onClick={E} aria-current={j("about")}>
                {"About"}
              </Transition.SwitchLink>
            </li>
            <li>
              <Transition.SwitchLink href={n.events} onClick={E} aria-current={j("events")}>
                {"Events"}
              </Transition.SwitchLink>
            </li>
            <li>
              <a href={Content.links.docs}>
                {"Model guides"}
              </a>
            </li>
            <li>
              <a href={Content.links.calls} onClick={E} {...newTabProps(Content.links.calls)}>
                {Content.booking.label}
              </a>
            </li>
            <li>
              <Transition.SwitchLink href={Content.links.contact} onClick={E} aria-current={j("contact")}>
                {"Contact"}
              </Transition.SwitchLink>
            </li>
            <li>
              <a href="/pricing">
                {"Training rates"}
              </a>
            </li>
          </ul>
        </div>
      </header>
    );
  },
  Label: function ({ children: e, aside: r }) {
    return r ? (
      <span className="hp-label-row">
        <span className="hp-label">{e}</span>
        {r}
      </span>
    ) : (
      <span className="hp-label">{e}</span>
    );
  },
  TextLink: function ({ children: e, to: r, href: i }) {
    return (
      <ActionLink to={r} href={i} className="hp-textlink">
        {e}
        <Icons.Icon name="arrow" size={14} />
      </ActionLink>
    );
  },
  TwoLines: function ({ text: e, split: r }) {
    let i = e.split(" ");
    return (
      <JSX.Fragment>
        <span className="hp-line">{i.slice(0, r).join(" ")}</span>{" "}
        <span className="hp-line">{i.slice(r).join(" ")}</span>
      </JSX.Fragment>
    );
  },
  YcBadge: function () {
    let [e, r] = Content.backers.backers;
    return (
      <span className="hp-yc">
        <span className="hp-yc-lead">{Content.backers.lead}</span>
        <a className="hp-yc-backer" href={e.href} target="_blank" rel="noopener" aria-label={e.label}>
          <span className="hp-yc-mark" aria-hidden="true">
<span aria-hidden="true">⊞</span>
          </span>
          <span className="hp-yc-name">{e.name}</span>
        </a>
        <a className="hp-yc-backer" href={r.href} target="_blank" rel="noopener" aria-label={r.label}>
          <span className="hp-yc-mark" aria-hidden="true">◇</span>
          <span className="hp-yc-name">{r.name}</span>
        </a>
      </span>
    );
  },
  newTab: newTabProps,
  pad: (e) => String(e).padStart(2, "0"),
};

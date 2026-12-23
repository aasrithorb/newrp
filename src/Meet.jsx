import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Resources } from "./Resources.jsx";
import { Embeds } from "./Embeds.jsx";
import { Calls } from "./Calls.jsx";
import { EmbedOptions } from "./EmbedOptions.jsx";
import { URLs } from "./URLs.jsx";
import { Brand } from "./Brand.jsx";
import { Booking } from "./Booking.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Icons } from "./Icons.jsx";
import { Transition } from "./Transition.jsx";
import { Layout } from "./Layout.jsx";
export let Meet;
function b({ path: e, title: a, direct: l, outline: o = "booker", onType: c }) {
  let h,
    u = ((h = new URL(URLs.I(e))).searchParams.set("look", "fluid-booker"), h.toString()),
    m = new URL(u).origin,
    d = React.useRef(null),
    [p, f] = React.useState(false),
    [y, w] = React.useState(false),
    [x, g] = React.useState(null),
    j = React.useRef(c);
  return (
    React.useEffect(() => {
      j.current = c;
    }, [c]),
    React.useEffect(() => {
      let e = false,
        t = false,
        i = null,
        a = 0,
        l = window.setTimeout(() => {
          e || w(true);
        }, 1700),
        n = () => {
          t || ((t = true), window.clearTimeout(a), f(true));
        },
        s = (s) => {
          let o = d.current?.contentWindow;
          if (!o || s.source !== o || s.origin !== m) return;
          let c = s.data;
          if ("object" == typeof c && null !== c)
            if ("clusy:meet:ready" === c.type)
              ((e = true),
                window.clearTimeout(l),
                w(false),
                o.postMessage(
                  {
                    type: "clusy:meet:theme",
                    theme: "light",
                  },
                  m,
                ),
                t ||
                  (window.clearTimeout(a),
                  (a = window.setTimeout(() => {
                    (null !== i && g(i), n());
                  }, 400))));
            else if (
              "clusy:meet:resize" === c.type &&
              "number" == typeof c.height &&
              Number.isFinite(c.height) &&
              c.height > 0
            ) {
              let e = i;
              if (
                ((i = Math.min(4e3, Math.ceil(c.height))),
                t ? g(i) : "light" === c.theme && (g(i), n()),
                t && null !== e && Math.abs(i - e) > 120)
              ) {
                let e = d.current?.getBoundingClientRect().top ?? 0;
                if (e < 72) {
                  let t = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  window.scrollTo({
                    top: Math.max(0, window.scrollY + e - 72 - 16),
                    behavior: t ? "auto" : "smooth",
                  });
                }
              }
            } else c.type === Embeds.c && Embeds.o(c.meetingType) && j.current?.(c.meetingType);
        },
        o = (e) => {
          (function (e, t, i, a) {
            if (
              "frame-src" !== e.effectiveDirective ||
              (e.blockedURI !== t && !e.blockedURI.startsWith(`${t}/`)) ||
              void 0 === i
            )
              return false;
            try {
              return new URL(i).pathname !== a;
            } catch {
              return false;
            }
          })(e, m, performance.getEntriesByType("navigation")[0]?.name, window.location.pathname) &&
            window.location.reload();
        };
      return (
        window.addEventListener("message", s),
        document.addEventListener("securitypolicyviolation", o),
        d.current &&
          !d.current.getAttribute("src") &&
          location.hostname.endsWith("fluid.sh") &&
          (d.current.src = u),
        () => {
          (window.removeEventListener("message", s),
            document.removeEventListener("securitypolicyviolation", o),
            window.clearTimeout(a),
            window.clearTimeout(l));
        }
      );
    }, [m, u]),
    (
      <div
        className="hb-meet-cal"
        data-outline={o}
        data-ready={p ? "" : void 0}
        data-slow={!p && y ? "" : void 0}
        style={
          x
            ? {
                "--calendar-height": `${x}px`,
              }
            : void 0
        }
      >
        <div className="hb-meet-wait" aria-hidden={!!p || void 0}>
          {"receipt" === o ? (
            <div className="hb-meet-ghost hb-meet-ghost-receipt" aria-hidden="true">
              <i />
              <i />
              <div>
                <i />
                <i />
              </div>
              <i />
            </div>
          ) : (
            <div className="hb-meet-ghost" aria-hidden="true">
              <div className="hb-meet-ghost-call">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="hb-meet-ghost-month">
                <i />
                <div>
                  {Array.from(
                    {
                      length: 35,
                    },
                    (e, i) => (
                      <i
                        key={i}
                        style={{
                          "--d": (i % 7) + Math.floor(i / 7),
                        }}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>
          )}
          {!p && (
            <p className="hb-meet-status" role="status">
              {y
                ? "Email the team to arrange a time."
                : "receipt" === o
                  ? "Loading your booking…"
                  : "Preparing your meeting request…"}
            </p>
          )}
          {!p &&
            y &&
            (EmbedOptions.f ? (
              <button type="button" className="hb-btn hb-btn-grey" onClick={() => window.location.reload()}>
                {"Try again"}
              </button>
            ) : (
              <a className="hb-btn hb-btn-grey" href={l} target="_blank" rel="noopener noreferrer">
                {"Request a time by email"}
              </a>
            ))}
        </div>
        <iframe
          ref={d}
          className="hb-meet-frame"
          title={a}
          allow="clipboard-write"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    )
  );
}
function p({ call: e }) {
  return (
    <section className="hb-meet-book" aria-labelledby="hb-meet-h1">
      <h1 className="hb-meet-name" id="hb-meet-h1">
        {e.name}
        {" with the Hyperparameter team"}
      </h1>
      <p className="hb-meet-lead">{e.description}</p>
      <div className="hypr-booking-action">
        <p>Send your preferred times and a short description of the task you’d like to discuss.</p>
        <a className="hb-btn hb-btn-accent" href={e.direct}>Request a time by email</a>
      </div>
      {JSX.jsx(f, {})}
    </section>
  );
}
function f() {
  return (
    <Transition.SwitchLink href={Booking.x.path} className="hb-meet-back">
      <Icons.Icon name="arrow" size={14} />
      {"All calls"}
    </Transition.SwitchLink>
  );
}
function y({ minutes: e }) {
  let i = Math.round(e / 5);
  return (
    <span className="hb-meet-hour" aria-hidden="true">
      {Array.from(
        {
          length: 12,
        },
        (e, a) => (
          <i
            key={a}
            className={a < i ? "is-lit" : void 0}
            style={{
              "--i": a,
              "--o": a < i ? 0.34 + (0.66 * (a + 1)) / i : void 0,
            }}
          />
        ),
      )}
    </span>
  );
}
function w() {
  return (
    <section className="hb-meet-list" aria-labelledby="hb-meet-h1">
      <header className="hb-meet-who">
        <span className="hb-meet-avatar" aria-hidden="true">
          <Brand.GradientMark size={26} drop={false} />
        </span>
        <h1 className="hb-meet-name" id="hb-meet-h1">
          {Booking.x.headline}
        </h1>
        <p className="hb-meet-lead">{Booking.x.lead}</p>
      </header>
      <ul className="hb-meet-calls" aria-label="Calls you can book">
        {Booking.E.map((e) => (
          <li key={e.key}>
            <Transition.SwitchLink href={e.path} className="hb-meet-call">
              <span className="hb-meet-call-name">{e.name}</span>
              <span className="hb-meet-call-time">
                {JSX.jsx(y, {
                  minutes: e.minutes,
                })}
              </span>
              <span className="hb-meet-call-go">
                {Booking.x.pick}
                <span className="hb-meet-call-arrow" aria-hidden="true">
                  <Icons.Icon name="arrow" size={15} />
                </span>
              </span>
            </Transition.SwitchLink>
          </li>
        ))}
      </ul>
      <a href={Booking.L.path} className="hb-meet-row" target="_blank" rel="noopener">
        <span className="hb-meet-row-name">{Booking.L.name}</span>
        <span className="hb-meet-row-go" aria-hidden="true">
          <svg
            viewBox="0 0 16 16"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 11 11 5M6 5h5v5" />
          </svg>
        </span>
        <span className="hb-meet-sr">{"(opens in a new tab)"}</span>
      </a>
    </section>
  );
}
function x({ children: e }) {
  return (
    <div className={`hb hb-meet ${FontClasses.geist}`}>
      <Layout.Header page="meet" />
      <main className="hb-main" id="content">
        {e}
        <Layout.Footer page="meet" />
      </main>
    </div>
  );
}
Meet = {
  ManagePage: function ({ token: e }) {
    return JSX.jsx(x, {
      children: (
        <section className="hb-meet-book" aria-labelledby="hb-meet-h1">
          <h1 className="hb-meet-sr" id="hb-meet-h1">
            {"Your booking"}
          </h1>
          {JSX.jsx(b, {
            path: Embeds.e("manage", e),
            title: "Your booking: move it or cancel it",
            direct: URLs.I(Resources.O(e)),
            outline: "receipt",
          })}
          {JSX.jsx(f, {})}
        </section>
      ),
    });
  },
  PersonPage: function ({ member: e, name: n, chat: o }) {
    let c = React.useCallback(
      (t) => {
        let i = Resources.M({
          kind: "person",
          member: e,
          type: t,
        });
        void 0 !== i &&
          window.location.pathname !== i &&
          window.history.replaceState(null, "", `${i}${window.location.search}${window.location.hash}`);
      },
      [e],
    );
    return JSX.jsx(x, {
      children: (
        <section className="hb-meet-book" aria-labelledby="hb-meet-h1">
          <h1 className="hb-meet-sr" id="hb-meet-h1">
            {"Book a call with "}
            {n}
          </h1>
          {JSX.jsx(b, {
            path: `${Embeds.e("personal", e)}${o ? "?type=chat" : ""}`,
            title: `Book a call with ${n}: choose a time`,
            direct: URLs.I(Calls.I(e, o ? "chat" : "meeting")),
            onType: c,
          })}
        </section>
      ),
    });
  },
  default: function ({ call: e }) {
    return JSX.jsx(x, {
      children: e
        ? JSX.jsx(p, {
            call: Booking.J(e),
          })
        : JSX.jsx(w, {}),
    });
  },
};

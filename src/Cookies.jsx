import * as JSX from "react/jsx-runtime";
import * as Links from "./router.jsx";
import * as Navigation from "./router.jsx";
import * as React from "react";
import * as ReactDOM from "react-dom";
import { Embeds } from "./Embeds.jsx";
import { PrivatePaths } from "./PrivatePaths.jsx";
export let Cookies;
let l = "clusy-cookie-consent:v1",
  c = "clusy-cookie-consent",
  u = ["localStorage", "sessionStorage"],
  d = {
    essential: true,
    analytics: false,
    marketing: false,
  },
  f = (e) => {
    if (!e) return null;
    try {
      let t = JSON.parse(decodeURIComponent(e)),
        n = t?.preferences,
        r = "string" == typeof t.timestamp ? t.timestamp : null,
        o = r ? Date.parse(r) : 0 / 0;
      if (!n || "boolean" != typeof n.essential || !r || !Number.isFinite(o) || Date.now() - o > 15552e6)
        return null;
      return {
        timestamp: r,
        preferences: {
          essential: true,
          analytics: !!n.analytics,
          marketing: !!n.marketing,
        },
      };
    } catch {
      return null;
    }
  },
  p = () => {
    for (let e of m())
      try {
        let t = e.getItem(l),
          n = f(t);
        if (n) return n;
      } catch {}
    return f(
      (() => {
        if ("u" < typeof document) return null;
        let e = document.cookie
          .split(";")
          .map((e) => e.trim())
          .find((e) => e.startsWith(`${c}=`));
        return e ? e.slice(c.length + 1) : null;
      })(),
    );
  },
  m = () => {
    let e = [];
    for (let t of u)
      try {
        e.push(window[t]);
      } catch {}
    return e;
  },
  h = [
    {
      key: "essential",
      label: "Strictly necessary",
      description: "Always on for core page delivery, security, and remembering this consent choice.",
      locked: true,
    },
    {
      key: "analytics",
      label: "Performance & analytics",
      description: "Only used if you opt in, to understand aggregate traffic and improve site reliability.",
      locked: false,
    },
    {
      key: "marketing",
      label: "Personalization & outreach",
      description:
        "Only used if you opt in, for product updates or preference-based follow-up. No third-party ad networks.",
      locked: false,
    },
  ],
  g =
    "inline-flex items-center justify-center rounded-lg border border-hairline-strong bg-paper-raise px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink-mute hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-raise",
  b =
    "inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-xs font-medium text-ink-mute transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-raise",
  v = null,
  y = new Set();
function w(e) {
  return (
    y.add(e),
    () => {
      y.delete(e);
    }
  );
}
function x(e) {
  if (e)
    return (
      (v = e),
      y.forEach((e) => e()),
      () => {
        v === e && ((v = null), y.forEach((e) => e()));
      }
    );
}
function k({ initialConsent: e, pathname: r }) {
  let a = React.useSyncExternalStore(
      w,
      () => v,
      () => null,
    ),
    [u, f] = React.useState(e ?? d),
    [y, x] = React.useState(false),
    [P, j] = React.useState(false),
    [E, S] = React.useState(false),
    [C, L] = React.useState(!!e);
  React.useEffect(() => {
    if (e) {
      (f(e), x(false), j(false), L(true), S(true));
      return;
    }
    let t = p();
    if (t?.preferences) {
      (f(t.preferences), x(false), j(false), L(true), S(true));
      return;
    }
    (f(d), x(true), j(false), L(false), S(true));
  }, [e]);
  let U = (e) => {
    let t = {
      timestamp: new Date().toISOString(),
      preferences: e,
    };
    {
      let n = JSON.stringify(t);
      for (let e of m())
        try {
          e.setItem(l, n);
        } catch {}
      if (
        (((e) => {
          if ("u" < typeof document) return;
          let t = new Date(Date.now() + 15552e6).toUTCString(),
            n = [
              `${c}=${encodeURIComponent(e)}`,
              "path=/",
              "max-age=15552000",
              `expires=${t}`,
              "SameSite=Lax",
            ];
          return (
            "https:" === window.location.protocol && n.push("Secure"),
            (document.cookie = n.join("; "))
          );
        })(n),
        "function" == typeof window.CustomEvent)
      )
        try {
          window.dispatchEvent(
            new CustomEvent("clusy:cookie-consent", {
              detail: e,
            }),
          );
        } catch {}
    }
    (f(e), L(true), x(false), j(false));
  };
  if (PrivatePaths.T(r) || !E) return null;
  if (!y) {
    if (!C) return null;
    let e = (
      <button
        type="button"
        onClick={() => {
          (f(p()?.preferences ?? u), j(true), x(true));
        }}
        className={
          a
            ? "-my-2 inline-flex min-h-9 cursor-pointer items-center rounded-sm text-ink-soft underline underline-offset-[3px] hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            : "fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] right-3 z-[40] animate-cookie-fade-in rounded-full border border-hairline bg-paper-raise px-2.5 py-1 font-mono text-[10px] text-ink-mute transition-colors hover:border-hairline-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:right-5"
        }
        aria-label="Open cookie preferences"
      >
        {"Cookies"}
      </button>
    );
    return a ? ReactDOM.createPortal(e, a) : e;
  }
  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] flex max-h-[calc(100dvh-1rem)] justify-center overflow-y-auto px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 sm:pb-[calc(1rem+env(safe-area-inset-bottom))]">
      <section
        aria-labelledby="cookie-consent-title"
        aria-live="polite"
        className="w-full max-w-2xl shrink-0 animate-cookie-slide-up rounded-xl border border-hairline-strong bg-paper-raise p-3 shadow-[0_12px_40px_-20px_hsl(var(--ink)_/_0.2)]"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p id="cookie-consent-title" className="text-sm leading-5 text-ink-soft">
            <span className="font-semibold text-ink">{"Cookies."}</span>
            {" Optional analytics and outreach stay off unless you opt in."}{" "}
            <span className="whitespace-nowrap">
              <Links.default
                href="https://fluid.sh/privacy-policy"
                prefetch={false}
                className="font-medium text-ink underline decoration-hairline-strong underline-offset-4 transition-colors hover:text-accent"
              >
                {"Privacy"}
              </Links.default>
              {"."}
            </span>
          </p>
          <div className="grid flex-shrink-0 grid-cols-2 gap-1.5 sm:flex sm:items-center">
            <button
              type="button"
              onClick={() => {
                U({
                  essential: true,
                  analytics: false,
                  marketing: false,
                });
              }}
              className={g}
            >
              {"Reject optional"}
            </button>
            <button
              type="button"
              onClick={() => {
                U({
                  essential: true,
                  analytics: true,
                  marketing: true,
                });
              }}
              className={g}
            >
              {"Accept optional"}
            </button>
            <button
              type="button"
              onClick={() => j((e) => !e)}
              aria-expanded={P}
              className={`${b} col-span-2 sm:col-span-1`}
            >
              {P ? "Hide" : "Manage"}
            </button>
          </div>
        </div>
        {P && (
          <div className="mt-3 animate-cookie-reveal rounded-lg border border-hairline bg-paper p-3">
            <ul className="space-y-2">
              {h.map((e) => {
                let n = u[e.key];
                return (
                  <li
                    key={e.key}
                    className="flex items-center justify-between gap-3 rounded-lg border border-hairline bg-paper-raise px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-ink">{e.label}</p>
                      <p className="mt-0.5 text-[11px] leading-4 text-ink-mute">{e.description}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={n}
                      aria-disabled={e.locked}
                      onClick={() => {
                        var t;
                        "essential" !== (t = e.key) &&
                          f((e) => ({
                            ...e,
                            [t]: !e[t],
                          }));
                      }}
                      className={`relative inline-flex h-6 w-10 flex-shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-raise ${n ? "border-ink bg-ink" : "border-hairline-strong bg-paper"} ${e.locked ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
                    >
                      <span
                        className={`inline-block h-4 w-4 rounded-full transition-[transform,background-color] ${n ? "translate-x-5 bg-paper" : "translate-x-1 bg-ink-mute"}`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-ink-mute">
                {a
                  ? "Change or withdraw later using Cookies in the footer."
                  : "Change or withdraw later from the Cookies pill."}
              </p>
              <div className="grid grid-cols-2 gap-1.5 sm:flex sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    U(u);
                  }}
                  className="inline-flex items-center justify-center rounded-lg bg-ink px-3 py-1.5 text-xs font-medium text-paper transition-colors hover:bg-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-raise"
                >
                  {"Save my choices"}
                </button>
                <button type="button" onClick={() => j(false)} className={b}>
                  {"Close"}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
Cookies = {
  CookiePreferencesSlot: function () {
    return <span ref={x} />;
  },
  default: function ({ initialConsent: e = null }) {
    let n = Navigation.usePathname();
    return Embeds.Y(n)
      ? null
      : JSX.jsx(k, {
          initialConsent: e,
          pathname: n,
        });
  },
};

import { MotionPanel } from "./MotionPanel.jsx";
import * as JSX from "react/jsx-runtime";
import * as Images from "./image.jsx";
import * as React from "react";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Icons } from "./Icons.jsx";
import { Motion } from "./Motion.jsx";
import { Layout } from "./Layout.jsx";
export let Events;
let s = (e) => e.start.slice(0, 10),
  i = (e) => e.start.slice(0, 7),
  n = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  c = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let b = (e) => {
    let a = window.setInterval(e, 6e4);
    return () => window.clearInterval(a);
  },
  p = () =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Los_Angeles",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date()),
  v = (e, a) => (t) => {
    let l = document.getElementById(e);
    l &&
      (t.preventDefault(),
      l.scrollIntoView({
        behavior: a ? "auto" : "smooth",
        block: "start",
      }),
      window.history.replaceState(null, "", `#${e}`));
  };
function f() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 14.2s4.4-3.7 4.4-7.4a4.4 4.4 0 0 0-8.8 0c0 3.7 4.4 7.4 4.4 7.4Z" />
      <circle cx="8" cy="6.8" r="1.6" />
    </svg>
  );
}
function y({ e, embed: t, open: r }) {
  let [s, i] = React.useState(r),
    [n, c] = React.useState(false);
  return (
    r && !s && i(true),
    (
      <div className="hb-ev-more" id={`${e.id}-reg`} inert={!r}>
        <div className="hb-ev-more-in">
          <div className={`hb-ev-embed${n ? " is-loaded" : ""}`}>
            {!n && (
              <p className="hb-ev-embed-wait" role="status">
                {"Loading registration…"}
              </p>
            )}
            {s && (
              <iframe
                src={t}
                title={`Register for ${e.title} on Luma`}
                loading="lazy"
                allow="fullscreen; payment"
                onLoad={() => c(true)}
              />
            )}
          </div>
        </div>
      </div>
    )
  );
}
function x({ title: e, recording: r }) {
  let [s, i] = React.useState(false),
    n = `${e} (${r.label})`;
  return s ? (
    <iframe
      className="hb-ev-video"
      title={n}
      src={`${r.embed}?autoplay=1&playsinline=1`}
      referrerPolicy="strict-origin-when-cross-origin"
      allow="autoplay; encrypted-media; picture-in-picture"
      allowFullScreen={true}
    />
  ) : (
    <button
      type="button"
      className="hb-ev-video"
      aria-label={`Play ${n} in the YouTube player`}
      onClick={() => i(true)}
    >
      <Images.default unoptimized={true} src={r.poster} width={1280} height={720} alt="" />
      <svg viewBox="0 0 68 48" aria-hidden="true">
        <rect width="68" height="48" rx="11" fill="#f00" />
        <path d="M28 14v20l17-10Z" fill="white" />
      </svg>
    </button>
  );
}
function j({ e, state: l, open: r, featured: s = false, onToggle: i }) {
  let n = "over" === l;
  return (
    <article className={`hb-ev-row is-${l}${r ? " is-open" : ""}`} id={e.id} aria-labelledby={`${e.id}-h`}>
      <div className="hb-ev-head">
        <div className="hb-ev-date" aria-hidden="true">
          <span className="hb-ev-wd">{e.weekday}</span>
          <span className="hb-ev-day">{e.day}</span>
          <span className="hb-ev-mo">{e.month}</span>
        </div>
        <div className="hb-ev-what">
          <p className="hb-ev-kind">
            {e.kind}
            {"live" === l && <span className="hb-ev-live">{"Live now"}</span>}
          </p>
          <h3 className="hb-ev-title" id={`${e.id}-h`}>
            {e.title}
          </h3>
          <p className="hb-ev-meta">{e.when}</p>
          <p className="hb-ev-meta">
            <a className="hb-ev-place" href={e.map} {...Layout.newTab(e.map)}>
              {JSX.jsx(f, {})}
              {e.place}
            </a>
            <span className="hb-ev-by">
              {"By "}
              {e.by}
            </span>
          </p>
          {n && e.recording && (
            <p className="hb-ev-meta">
              <a className="hb-ev-place" href={e.recording.href} {...Layout.newTab(e.recording.href)}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M4 2.5v11L13 8Z" />
                </svg>
                {"Watch the "}
                {e.recording.label}
                {" on YouTube"}
              </a>
            </p>
          )}
          {!n && <p className="hb-ev-blurb">{e.lead}</p>}
        </div>
        {e.embed ? (
          n || s ? (
            <a className="hb-btn hb-btn-grey hb-ev-act" href={e.url} {...Layout.newTab(e.url)}>
              {n ? "See it on Luma" : "Open on Luma"}
            </a>
          ) : (
            <button
              type="button"
              className={`hb-btn ${r ? "hb-btn-grey" : "hb-btn-accent"} hb-ev-act`}
              aria-expanded={r}
              aria-controls={`${e.id}-reg`}
              onClick={i}
            >
              {r ? "Close" : "Register"}
            </button>
          )
        ) : (
          <a className="hb-btn hb-btn-grey hb-ev-act" href={e.url} {...Layout.newTab(e.url)}>
            {e.more ?? "Details"}
          </a>
        )}
      </div>
      {!n &&
        e.embed &&
        JSX.jsx(y, {
          e: e,
          embed: e.embed,
          open: r,
        })}
      {n &&
        e.recording &&
        JSX.jsx(x, {
          title: e.title,
          recording: e.recording,
        })}
      {n && e.photos?.length ? (
        <div className="hb-ev-photos">
          {e.photos.map((e) => (
            <a
              key={e.src}
              href={e.full ?? e.src}
              target="_blank"
              rel="noopener"
              title="View full-size photo"
              aria-label={`${e.alt}. Open full-size photo in a new tab`}
            >
              <Images.default unoptimized={true} src={e.src} width={e.width} height={e.height} alt={e.alt} />
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}
function g({ list: e, now: t, today: r, nextId: o, reduced: h, onPick: u }) {
  let m = React.useMemo(() => [...new Set(e.map(i))].sort(), [e]),
    b = e.find((e) => e.id === o),
    p = b ? i(b) : (m[m.length - 1] || r.slice(0, 7)),
    [f, y] = React.useState(null),
    x = f && m.includes(f) ? f : p;
  if (!x) return null;
  let j = m.indexOf(x),
    N = new Map();
  for (let a of e) N.has(s(a)) || N.set(s(a), a);
  let w = 0;
  return (
    <div className="hb-ev-cal">
      <div className="hb-ev-cal-head">
        <p className="hb-ev-cal-month" aria-live="polite">
          {(function (e) {
            let [a, t] = e.split("-").map(Number);
            return `${n[t - 1]} ${a}`;
          })(x)}
        </p>
        {m.length > 1 && (
          <div className="hb-ev-cal-nav">
            <button type="button" aria-label="Earlier month" disabled={j <= 0} onClick={() => y(m[j - 1])}>
              <Icons.Icon name="chev" size={12} />
            </button>
            <button
              type="button"
              aria-label="Later month"
              disabled={j >= m.length - 1}
              onClick={() => y(m[j + 1])}
            >
              <Icons.Icon name="chev" size={12} />
            </button>
          </div>
        )}
      </div>
      <div className="hb-ev-cal-grid">
        {["S", "M", "T", "W", "T", "F", "S"].map((e, t) => (
          <span key={t} className="hb-ev-cal-wd" aria-hidden="true">
            {e}
          </span>
        ))}
        {(function (e) {
          let [a, t] = e.split("-").map(Number),
            l = new Date(Date.UTC(a, t - 1, 1)).getUTCDay(),
            r = new Date(Date.UTC(a, t, 0)).getUTCDate();
          return [
            ...Array(l).fill(null),
            ...Array.from(
              {
                length: r,
              },
              (a, t) => `${e}-${String(t + 1).padStart(2, "0")}`,
            ),
          ];
        })(x).map((e, l) => {
          if (!e) return <span key={`b${l}`} />;
          let s = N.get(e),
            i = Number(e.slice(8)),
            d = e === r ? " is-today" : "";
          if (!s)
            return (
              <span key={e} className={`hb-ev-cal-day${d}`}>
                {i}
              </span>
            );
          let m = Date.parse(s.end) <= t ? "is-over" : s.id === o ? "is-next" : "is-coming";
          return (
            <a
              key={e}
              className={`hb-ev-cal-day ${m}${d}`}
              href={`#${s.id}`}
              aria-label={`${(function (e) {
                let [a, t, l] = e.split("-").map(Number);
                return `${c[new Date(Date.UTC(a, t - 1, l)).getUTCDay()]}, ${n[t - 1]} ${l}`;
              })(e)}: ${s.title}`}
              title={s.title}
              style={{
                animationDelay: `${0.2 + 0.07 * w++}s`,
              }}
              onClick={(e) => (u(s), v(s.id, h)(e))}
            >
              {i}
            </a>
          );
        })}
      </div>
    </div>
  );
}
Events = {
  default: function ({ builtAt: e }) {
    let t = Hooks.useReducedMotion(),
      s = React.useRef(null);
    (Motion.useScrollReveals(s, !t), Motion.useScrollRefresh(s));
    let i = React.useSyncExternalStore(
        b,
        () => 6e4 * Math.floor(Date.now() / 6e4),
        () => e,
      ),
      n = React.useSyncExternalStore(b, p, () => ""),
      c = React.useMemo(() => [...new Set(Content.events.map((e) => e.kind))], []),
      [d, f] = React.useState(null),
      y = React.useMemo(() => (d ? Content.events.filter((e) => e.kind === d) : Content.events), [d]),
      { coming: x, over: N } = React.useMemo(() => {
        let e;
        return (
          (e = (e, a) => Date.parse(e.start) - Date.parse(a.start)),
          {
            coming: y.filter((e) => Date.parse(e.end) > i).sort(e),
            over: y.filter((e) => Date.parse(e.end) <= i).sort((a, t) => e(t, a)),
          }
        );
      }, [y, i]),
      w = x[0],
      [$, C] = React.useState(null),
      S = (e) =>
        JSX.jsx(
          j,
          {
            e: e,
            state:
              Date.parse(e.end) <= i
                ? "over"
                : Date.parse(e.start) <= i && i < Date.parse(e.end)
                  ? "live"
                  : "coming",
            featured: e.id === w?.id,
            open: !!e.embed && (e.id === w?.id || e.id === $),
            onToggle: () => C($ === e.id ? null : e.id),
          },
          e.id,
        );
    return (
      <div className={`hb hb-ev ${FontClasses.geist}`} ref={s}>
        <Layout.Header page="events" />
        <main className="hb-main" id="content">
          <div className="hb-ev-page">
            <div className="hb-ev-feed">
              <section className="hb-ev-intro" aria-labelledby="hb-ev-h1">
                <Layout.Label>{"Events"}</Layout.Label>
                <h1 className="hb-h1" id="hb-ev-h1">
                  {Content.eventsIntro.title}
                </h1>
                <p className="hb-ev-lead">{Content.eventsIntro.lead}</p>
                {c.length > 1 && (
                  <div className="hb-ev-kinds" role="group" aria-label="Type of event">
                    {[null, ...c].map((e) => (
                      <button key={e ?? "all"} type="button" aria-pressed={d === e} onClick={() => f(e)}>
                        {e ?? "All"}
                      </button>
                    ))}
                  </div>
                )}
              </section>
              <MotionPanel story="events" label="When dates are announced" />
              <section className="hb-ev-sec" aria-labelledby="hb-ev-next">
                <h2 className="hb-ev-sec-title" id="hb-ev-next">
                  {"Next up"}
                </h2>
                {w ? (
                  S(w)
                ) : (
                  <div className="hb-ev-none">
                    <p className="hb-ev-none-title">{Content.eventsIntro.none.title}</p>
                    <p>{Content.eventsIntro.none.body}</p>
                  </div>
                )}
              </section>
              {x.length > 1 && (
                <section className="hb-ev-sec" aria-labelledby="hb-ev-coming">
                  <h2 className="hb-ev-sec-title" id="hb-ev-coming">
                    {"Coming up"}
                  </h2>
                  {x.slice(1).map(S)}
                </section>
              )}
              {N.length > 0 && (
                <section className="hb-ev-sec" aria-labelledby="hb-ev-over">
                  <h2 className="hb-ev-sec-title" id="hb-ev-over">
                    {"Past"}
                  </h2>
                  {N.map(S)}
                </section>
              )}
            </div>
            <aside className="hb-ev-side" aria-label="Calendar">
              {JSX.jsx(g, {
                list: y,
                now: i,
                today: n,
                nextId: w?.id,
                reduced: t,
                onPick: (e) => Date.parse(e.end) > i && C(e.id),
              })}
            </aside>
          </div>
          <Layout.Close title={Content.eventsIntro.close}>
            {w?.embed && (
              <a className="hb-btn hb-btn-accent" href={`#${w.id}`} onClick={v(w.id, t)}>
                {"Register"}
              </a>
            )}
            {w && (
              <Layout.Btn href={w.url} tone={w.embed ? "grey" : "accent"}>
                {w.embed ? "Open on Luma" : (w.more ?? "Details")}
              </Layout.Btn>
            )}
          </Layout.Close>
          <Layout.Footer page="events" />
        </main>
      </div>
    );
  },
};

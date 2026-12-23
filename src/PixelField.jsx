import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Tween } from "./Motion.jsx";
import { Scroll } from "./Motion.jsx";
import { Transition } from "./Transition.jsx";
import { Hooks } from "./Hooks.jsx";
import { Content } from "./Content.jsx";
import { GpuSpecs } from "./Markdown.jsx";
import { Rates } from "./Rates.jsx";
export let PixelField, Clouds;
let o = [0, 0.3, 0.52, 0.76, 1],
  s = (e) => {
    let t = e.getBoundingClientRect();
    return {
      v: Transition.arriving() && t.bottom > 0 && t.top < window.innerHeight ? 1 : 0,
      to: 0,
      ms: Transition.IN_MS,
      last: 0,
    };
  };
function h(e, t) {
  let l = e.last ? Math.min(34, Math.max(0, t - e.last)) : 16;
  return (
    (e.last = t),
    e.v !== e.to && ((e.v = e.to ? Math.min(1, e.v + l / e.ms) : Math.max(0, e.v - l / e.ms)), e.v !== e.to)
  );
}
function u(e, t, l) {
  (l || (e.v = t), (e.to = t), (e.ms = t ? Transition.OUT_MS : Transition.IN_MS), (e.last = 0));
}
let c = [
  {
    v: 0,
    reach: 0.86,
    slope: 0.46,
  },
  {
    v: 0.2,
    reach: 0.86,
    slope: 0.46,
  },
  {
    v: 0.42,
    reach: 0.66,
    slope: 0.3,
  },
  {
    v: 0.66,
    reach: 0.88,
    slope: 0.64,
  },
  {
    v: 1,
    reach: 0.8,
    slope: 0.42,
  },
];
PixelField = {
  FooterBand: function () {
    let e = React.useRef(null),
      r = Hooks.useReducedMotion();
    return (
      React.useEffect(() => {
        let t = e.current;
        if (!t) return;
        let l = t.getContext("2d");
        if (!l) return;
        let a = 0,
          i = false,
          c = 1,
          f = 1,
          d = 1,
          m = 1,
          p = 1,
          M = 1,
          b = 1,
          x = "#087087",
          g = performance.now(),
          y = [],
          v = s(t),
          w = 0.5,
          j = () => {
            ((c = t.clientWidth),
              (f = t.clientHeight),
              (d = Math.min(2, window.devicePixelRatio || 1)),
              (t.width = Math.round(c * d)),
              (t.height = Math.round(f * d)),
              (p = Math.round(1.75 * (m = Math.max(12, Math.round(c / 64))))),
              (M = Math.ceil(c / m) + 1),
              (b = Math.ceil(f / p)),
              (x = getComputedStyle(t).color || x));
          };
        j();
        let N = (e, t, l) => {
            let r = t / Math.max(1, b - 1),
              a =
                0.07 * Math.sin(2 * Math.PI * (1.4 * r - 0.2 * l) + 0.55 * e) +
                0.035 * Math.sin(2 * Math.PI * (2.6 * r - 0.33 * l) - 0.31 * e),
              n = (1 - r) * 1.3 + a;
            return n >= 1 ? 0 : 4 - Math.floor(4 * Math.max(0, n));
          },
          A = (e) => {
            if (!v.v) return 0;
            let t = Math.min(1, Math.max(0, (v.v - 0.4 * Math.abs((e + 0.5) / M - w)) / 0.6));
            return t * t * (b + 1) * p;
          },
          P = (e) => {
            a = 0;
            let t = h(v, e),
              n = r ? 0 : (e - g) / 1e3;
            (l.setTransform(d, 0, 0, d, 0, 0), l.clearRect(0, 0, c, f), (l.fillStyle = x));
            let s = [];
            for (let e = 0; e < b; e++) {
              s[e] = [];
              for (let t = 0; t < M; t++) s[e][t] = N(t, e, n);
            }
            if (!r) {
              for (; y.length < Math.round(M / 5);)
                y.push({
                  i: Math.floor(Math.random() * M),
                  j0: 0,
                  t0: n + 4 * Math.random(),
                  speed: 4 + 3 * Math.random(),
                });
              for (let e = y.length - 1; e >= 0; e--) {
                let t = y[e],
                  l = Math.floor((n - t.t0) * t.speed);
                if (l >= b) {
                  y.splice(e, 1);
                  continue;
                }
                l >= 0 && (s[l][t.i] = Math.min(4, s[l][t.i] + 1));
              }
            }
            for (let e = 0; e < M; e++) {
              let t = A(e);
              if (!(t >= f))
                for (let r = 0; r < b; r++) {
                  let a = s[r][e];
                  if (!a) continue;
                  l.globalAlpha = o[a];
                  let n = Math.round(e * m),
                    i = Math.round(f - (b - r) * p + t);
                  i >= f ||
                    l.fillRect(n, i, Math.round((e + 1) * m) - n, Math.round(f - (b - r - 1) * p + t) - i);
                }
            }
            ((l.globalAlpha = 1), !r && (i || t) && (a = requestAnimationFrame(P)));
          },
          R = () => {
            a || (a = requestAnimationFrame(P));
          },
          $ = new ResizeObserver(() => {
            (j(), R());
          });
        $.observe(t);
        let S = new IntersectionObserver(([e]) => {
          (i = e.isIntersecting) && R();
        });
        S.observe(t);
        let F = Transition.onPour((e, l) => {
          let r = t.getBoundingClientRect();
          return (r.width && (w = (l - r.left) / r.width), u(v, e, i), R(), i);
        });
        return (
          R(),
          () => {
            (cancelAnimationFrame(a), F(), $.disconnect(), S.disconnect());
          }
        );
      }, [r]),
      (<canvas ref={e} className="hb-band" aria-hidden="true" />)
    );
  },
  FallingPixels: function ({ track: e, drain: f = false }) {
    let d = React.useRef(null),
      m = React.useRef(0),
      p = React.useRef(() => {}),
      M = Hooks.useReducedMotion();
    return (
      React.useEffect(() => {
        let t = {
            v: 0,
          },
          l = (e) => {
            ((m.current = e), p.current());
          },
          n = Tween.gsap.context(() => {
            let n = e.current;
            if (!n) return;
            let i = {
              trigger: n,
              start: "top top",
              end: "bottom bottom",
            };
            M
              ? Scroll.trigger.create({
                  ...i,
                  onUpdate: (e) => l(e.progress),
                  onRefresh: (e) => l(e.progress),
                })
              : Tween.gsap.to(t, {
                  v: 1,
                  ease: "none",
                  onUpdate: () => l(t.v),
                  scrollTrigger: {
                    ...i,
                    scrub: 1.2,
                  },
                });
          });
        return () => n.revert();
      }, [e, M]),
      React.useEffect(() => {
        let e = d.current;
        if (!e) return;
        let t = e.getContext("2d");
        if (!t) return;
        let l = 0,
          r = false,
          a = 1,
          i = 1,
          b = 1,
          x = 1,
          g = 1,
          y = 1,
          v = 1,
          w = "#087087",
          j = performance.now(),
          N = [],
          A = s(e),
          P = () => {
            ((a = e.clientWidth),
              (i = e.clientHeight),
              (b = Math.min(2, window.devicePixelRatio || 1)),
              (e.width = Math.round(a * b)),
              (e.height = Math.round(i * b)),
              (g = Math.round(1.75 * (x = Math.max(18, Math.round(a / 14))))),
              (y = Math.ceil(a / x) + 1),
              (v = Math.ceil(i / g) + 1),
              (w = getComputedStyle(e).color || w));
          };
        P();
        let R = (e, t, l, r, a) => {
            let n = e / Math.max(1, y - 1),
              i = t / Math.max(1, v - 1),
              o =
                0.055 * Math.sin(2 * Math.PI * (1.7 * i + 0.16 * a) + 0.85 * e) +
                0.025 * Math.sin(2 * Math.PI * (3.1 * i + 0.29 * a) - 0.4 * e),
              s = n / l + i * r + o;
            return s >= 1 ? 0 : 4 - Math.floor(4 * Math.max(0, s));
          },
          $ = (e) => {
            l = 0;
            let n = h(A, e),
              s = M ? 0 : (e - j) / 1e3,
              { reach: u, slope: d } = (function (e) {
                let t,
                  l = 0;
                for (; l < c.length - 2 && e >= c[l + 1].v;) l++;
                let r = c[l],
                  a = c[l + 1],
                  n = (t = Math.min(1, Math.max(0, (e - r.v) / (a.v - r.v)))) * t * (3 - 2 * t);
                return {
                  reach: r.reach + (a.reach - r.reach) * n,
                  slope: r.slope + (a.slope - r.slope) * n,
                };
              })(f ? 0 : m.current),
              p = Math.max(f ? m.current : 0, A.v);
            (t.setTransform(b, 0, 0, b, 0, 0), t.clearRect(0, 0, a, i), (t.fillStyle = w));
            let P = [];
            for (let e = 0; e < v; e++) {
              P[e] = [];
              for (let t = 0; t < y; t++) P[e][t] = R(t, e, u, d, s);
            }
            if (!M) {
              for (; N.length < 8;)
                N.push({
                  i: Math.floor(Math.random() * y * 0.9),
                  j0: v - 1 - Math.floor(3 * Math.random()),
                  t0: s + 3 * Math.random(),
                  speed: 5 + 4 * Math.random(),
                });
              for (let e = N.length - 1; e >= 0; e--) {
                let t = N[e],
                  l = Math.round(t.j0 - (s - t.t0) * t.speed);
                if (l < 0) {
                  N.splice(e, 1);
                  continue;
                }
                if (l < v && s >= t.t0) {
                  let e = P[l]?.[t.i] ?? 0;
                  e > 0 && e < 4 && (P[l][t.i] = e + 1);
                }
              }
            }
            for (let e = 0; e < y; e++) {
              let l = Math.min(1, Math.max(0, (p - (1 - e / Math.max(1, y - 1)) * 0.4) / 0.6)),
                r = l * l * (v + 2) * g;
              if (!(r >= i + g))
                for (let l = 0; l < v; l++) {
                  let n = P[l][e];
                  if (!n) continue;
                  t.globalAlpha = o[n];
                  let s = Math.round(a - (e + 1) * x),
                    h = Math.round(i - (l + 1) * g + r);
                  h >= i || t.fillRect(s, h, Math.round(a - e * x) - s, Math.round(i - l * g + r) - h);
                }
            }
            ((t.globalAlpha = 1), !M && (r || n) && (l = requestAnimationFrame($)));
          },
          S = () => {
            l || (l = requestAnimationFrame($));
          };
        p.current = S;
        let F = new ResizeObserver(() => {
          (P(), S());
        });
        F.observe(e);
        let G = new IntersectionObserver(([e]) => {
          (r = e.isIntersecting) && S();
        });
        G.observe(e);
        let k = Transition.onPour((e) => (e && (A.v = Math.max(A.v, f ? m.current : 0)), u(A, e, r), S(), r));
        return (
          S(),
          () => {
            (cancelAnimationFrame(l), (p.current = () => {}), k(), F.disconnect(), G.disconnect());
          }
        );
      }, [M, f]),
      (<canvas ref={d} className="hb-fall" aria-hidden="true" />)
    );
  },
};
let p = GpuSpecs.Y.filter((e) => GpuSpecs.g[e]).map((e) => ({
  name: e,
}));
function M({ of: e, on: l = e, broken: r = false }) {
  let a = new Set([3, 6, 7, 10]);
  return (
    <span className="hb-cells" aria-hidden="true">
      {Array.from(
        {
          length: e,
        },
        (e, n) => (
          <span key={n} className={(r ? !a.has(n) : n < l) ? "is-on" : void 0} />
        ),
      )}
    </span>
  );
}
function LogoGrid({ items: e, label: l, cols: r = 4, tone: a = "ink" }) {
  return (
    <ul
      className={`hb-logos${"gray" === a ? " is-gray" : ""}`}
      aria-label={l}
      style={{
        "--logo-cols": r,
      }}
    >
      {e.map((e) => {
        let l = (
          <JSX.Fragment>
            {e.src && <img src={e.src} alt={"mark" === e.kind ? "" : e.name} loading="lazy" decoding="async" />}
            {("mark" === e.kind || !e.src) && <span>{e.name}</span>}
          </JSX.Fragment>
        );
        return (
          <li
            key={e.name}
            className={
              ["mark" === e.kind ? "is-mark" : "", e.light ? "is-light" : ""].filter(Boolean).join(" ") ||
              void 0
            }
            title={e.name}
          >
            {e.href ? (
              <a href={e.href} target="_blank" rel="noopener">
                {l}
              </a>
            ) : (
              l
            )}
          </li>
        );
      })}
    </ul>
  );
}
Clouds = {
  OwnCloud: function () {
    let e = Content.compute.byoc;
    return (
      <div className="hb-byoc">
        {e.sides.map((e) => (
          <div key={e.name} className="hb-byoc-side">
            <p className="hb-byoc-name">{e.name}</p>
            <p className="hb-byoc-line">{e.line}</p>
          </div>
        ))}
        <div className="hb-byoc-spill">
          <M of={6} on={6} />
          <p>
            <span className="hb-byoc-name">{e.choice.name}</span> {e.choice.line}
          </p>
        </div>
      </div>
    );
  },
  ProviderGrid: function () {
    return (
      <LogoGrid
        label="Configured execution providers"
        items={[{ name: "Modal", ...GpuSpecs.g.Modal }, { name: "Local CPU" }]}
      />
    );
  },
  LogoGrid: LogoGrid,
  SpotTable: function () {
    let e = Content.compute.spot;
    return (
      <div className="hb-mx" role="table" aria-label="Training package and approval stages">
        <div className="hb-mx-row is-head" role="row">
          <span role="columnheader">
            <span className="hb-sr">{"Compute"}</span>
          </span>
          {e.columns.map((e) => (
            <span key={e} role="columnheader">
              {e}
            </span>
          ))}
        </div>
        {e.rows.map((e) => (
          <div key={e.name} className={`hb-mx-row${e.ours ? " is-ours" : ""}`} role="row">
            <span className="hb-mx-name" role="rowheader">
              {e.name}
            </span>
            <span role="cell">
              <M of={4} on={e.price} />
              <span className="hb-mx-word">{e.priceText}</span>
            </span>
            <span role="cell">
              <M of={12} broken={"broken" === e.up} />
              <span className="hb-mx-word">{e.upText}</span>
            </span>
          </div>
        ))}
      </div>
    );
  },
  MachineTable: function () {
    const e = Content.compute.support;
    const referenceRates = [["T4", 0.59], ["L4", 0.80], ["A10G", 1.10], ["A100", 3.73]];
    return (
      <JSX.Fragment>
        <div className="hb-mach" role="table" aria-label="Machines and their rates">
          <div className="hb-mach-row is-head" role="row">
            {e.columns.map((e) => (
              <span key={e} role="columnheader">
                {e}
              </span>
            ))}
          </div>
          {referenceRates.map(([name, rate]) => {
            return (
              <div key={name} className="hb-mach-row" role="row">
                <span className="hb-mach-gpu" role="rowheader">
                  {name}
                </span>
                <span role="cell">Configured</span>
                <span role="cell">—</span>
                <span role="cell">—</span>
                <span className="hb-mach-rate" role="cell">${rate.toFixed(2)}</span>
              </div>
            );
          })}
        </div>
        <p className="hb-st-note">
          {e.note} <a href="http://localhost:3000/pricing">{e.more}</a>
        </p>
      </JSX.Fragment>
    );
  },
};

import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Motion } from "./Motion.jsx";
import { GpuSpecs } from "./Markdown.jsx";
import { Layout } from "./Layout.jsx";
import { Transition } from "./Transition.jsx";
import { Benchmarks } from "./Markdown.jsx";
export let Enterprise;
let o = GpuSpecs.B.findIndex((e) => "GPT2-XL" === e.model);
function h({ aside: e, title: s = Content.enterprise.proof.title, label: n = "What the paper shows" }) {
  let [d, u] = React.useState(o < 0 ? 0 : o),
    m = Hooks.useReducedMotion(),
    f = React.useRef(null),
    p = React.useRef(null),
    x = React.useRef(null),
    b = React.useRef([]),
    j = Hooks.useInView(f, {
      threshold: 0.3,
    }),
    y = React.useId(),
    M = GpuSpecs.B[d],
    N = M.checkpoint.criugpu,
    v = Math.max(1, Math.round(N / 2.6));
  React.useEffect(() => {
    let e = p.current;
    if (!e) return;
    let t = [...e.querySelectorAll("[data-t]")],
      a = (e) => {
        for (let a of t) {
          let t = Number(a.dataset.t);
          (a.style.setProperty("--g", String(Math.min(e, t) / N)),
            a.classList.toggle("is-done", e >= t - 1e-6));
        }
        x.current && (x.current.textContent = `${Math.min(e, N).toFixed(1)} s`);
      };
    if (m) return void a(N);
    if (!j) return void a(0);
    let l = 0,
      r = performance.now(),
      s = (N / v) * 1e3,
      n = (e) => {
        let t = Math.min(1, Math.max(0, (e - r) / s));
        (a(t * N), t < 1 && (l = requestAnimationFrame(n)));
      };
    return ((l = requestAnimationFrame(n)), () => cancelAnimationFrame(l));
  }, [d, j, m, N, v]);
  let g = (e, t = false) => {
      (u(e), t && b.current[e]?.focus());
    },
    w = [
      {
        name: "Batch A",
        criu: M.checkpoint.criugpu,
        fluid: M.checkpoint.fluid,
      },
      {
        name: "Batch B",
        criu: M.restore.criugpu,
        fluid: M.restore.fluid,
      },
    ];
  return (
    <section className="hb-say hb-race" ref={f} aria-labelledby={`${y}-h`}>
      <div className="hb-race-head" data-reveal={true}>
        <Layout.Label aside={e}>{n}</Layout.Label>
        <h2 className="hb-h2" id={`${y}-h`}>
          {s}
        </h2>
        <p className="hb-sec-intro">{Content.enterprise.proof.body}</p>
      </div>
      <div className="hb-race-body">
        <div
          className="hb-race-pick"
          role="radiogroup"
          aria-label="Benchmark model"
          data-lenis-prevent={true}
        >
          {GpuSpecs.B.map((e, a) => (
            <button
              key={`${e.model}-${e.params}`}
              ref={(e) => {
                b.current[a] = e;
              }}
              type="button"
              role="radio"
              aria-checked={a === d}
              tabIndex={a === d ? 0 : -1}
              className="hb-race-model"
              onClick={() => g(a)}
              onKeyDown={(e) => {
                let t, l;
                return (
                  (t = GpuSpecs.B.length),
                  void (
                    !(
                      (l =
                        "ArrowDown" === e.key || "ArrowRight" === e.key
                          ? (a + 1) % t
                          : "ArrowUp" === e.key || "ArrowLeft" === e.key
                            ? (a - 1 + t) % t
                            : -1) < 0
                    ) && (e.preventDefault(), g(l, true))
                  )
                );
              }}
            >
              <span>{e.model}</span>
              <span className="hb-race-params">{e.params}</span>
            </button>
          ))}
        </div>
        <figure className="hb-race-fig" aria-labelledby={`${y}-cap`}>
          <div className="hb-race-clock">
            <span className="hb-race-now" ref={x} aria-hidden="true">
              {"0.0 s"}
            </span>
            <span className="hb-race-meta">
              {M.model} {M.params}
              <span aria-hidden="true">
                {" · played at "}
                {v}
                {"× speed"}
              </span>
            </span>
          </div>
          <div className="hb-race-lanes" ref={p}>
            {w.map((e) => (
              <div key={e.name} className="hb-race-track">
                <span className="hb-race-what">{e.name}</span>
                <div className="hb-race-lane is-criu" data-t={e.criu}>
                  <span className="hb-race-who">{"Baseline example"}</span>
                  <span className="hb-race-run">
                    <span className="hb-race-bar" />
                    <span className="hb-race-val">
                      {e.criu.toFixed(1)}
                      {" s"}
                    </span>
                  </span>
                </div>
                <div className="hb-race-lane is-fluid" data-t={e.fluid}>
                  <span className="hb-race-who">{"Tuned example"}</span>
                  <span className="hb-race-run">
                    <span className="hb-race-bar" />
                    <span className="hb-race-val">
                      {e.fluid.toFixed(1)}
                      {" s"}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <figcaption className="hb-race-cap" id={`${y}-cap`}>
            {"Illustrative durations in seconds. Use measured project results for release decisions."}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
let f = ["Data Hub", "Studio", "Playground"],
  p = ["Project brief", "Training package", "Evaluation", "Model registry"],
  x = [
    [
      "##2#####2##.",
      "#2##a##2####",
      "####2#.##2##",
      "2####2###.##",
      "##.##2##2###",
      "#2###e##.#2#",
      "###2##.###2#",
    ],
    [
      "#2###.##2###",
      "###2####b#2#",
      "2##.##2#####",
      "####c###2#.#",
      "#2##.##2####",
      "##2####.##2#",
      "2###2##f####",
    ],
    [
      "##2##.###2##",
      "#.###2###2##",
      "###2##d####2",
      "2####.##2###",
      "##2####2#.##",
      "#.##2###2###",
      "###2##.##2##",
    ],
  ],
  b = {
    "#": "is-prio",
    2: "is-job",
    ".": "is-idle",
  };
function j() {
  return (
    <div className="ent3-art">
      <div className="ent3-art-in ent3-cloud">
        <div className="ent3-cloud-edge">
          <p className="ent3-art-k ent3-cloud-name">{"Your project"}</p>
          <div className="ent3-cloud-tier is-sched">
            <p className="ent3-art-k">{"Your workspace"}</p>
            <ul>
              {f.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
          <div className="ent3-cloud-tier is-fluid">
            <p className="ent3-cloud-fluid">{"Hyperparameter"}</p>
            <ul>
              {p.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </div>
          <div className="ent3-cloud-tier is-gpus">
            <p className="ent3-art-k">{"Your endpoint"}</p>
            <div className="ent3-cloud-halls">
              {x.map((e, a) => (
                <div key={a} className="ent3-cloud-hall">
                  {e.map((e, a) => (
                    <div key={a} className="ent3-cloud-rack">
                      {[...e].map((e, a) => (
                        <span key={a} className={b[e] ?? `is-move is-${e}`} />
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
let y = [0.1, 0.3, 0.52, 0.76, 1],
  M = (e, t = 0, a = 1) => Math.min(a, Math.max(t, e)),
  N = (e) => e * e * (3 - 2 * e),
  v = (e, t) => {
    let a = 43758.5453 * Math.sin(127.1 * e + 311.7 * t);
    return a - Math.floor(a);
  };
function g() {
  let e = React.useRef(null),
    l = Hooks.useReducedMotion();
  return (
    React.useEffect(() => {
      let t = e.current,
        a = t?.getContext("2d");
      if (!t || !a) return;
      let r = 0,
        s = false,
        n = 1,
        i = 1,
        c = 1,
        o = 1,
        h = 1,
        d = 1,
        u = 1,
        m = 1,
        f = 1,
        p = 1,
        x = 1,
        b = "#087087",
        j = new Uint8Array(0),
        g = new Float64Array(0),
        w = 0,
        k = 0,
        A = () => {
          ((n = t.clientWidth),
            (i = t.clientHeight),
            (c = Math.min(2, window.devicePixelRatio || 1)),
            (t.width = Math.round(n * c)),
            (t.height = Math.round(i * c)),
            (m = Math.round(
              0.8 * (f = Math.round(0.3 * (h = Math.round(1.75 * (o = Math.max(14, Math.round(n / 20))))))),
            )),
            (u = Math.round(0.4 * (d = h + f + Math.round(0.42 * h)))),
            (p = Math.ceil(i / d) + 1),
            (x = Math.ceil(n / o) + 2),
            (b = getComputedStyle(t).color || b),
            (j = new Uint8Array(x * p)),
            (g = new Float64Array(x * p)));
        },
        $ = (e, t, a) => {
          let l = e / Math.max(1, x - 1),
            r = t / Math.max(1, p - 1);
          if (l / 0.9 + 0.42 * r >= 1) return -1;
          let s = 0.66 + 0.1 * Math.sin((2 * Math.PI * a) / 18);
          if (l / s + 0.8 * r + 0.035 * Math.sin(1.9 * t + 0.23 * a) < 1) return 4;
          let n = N(M((a - 1.8) / 3.4)),
            i = 0.6 * s,
            c = M((0.9 * 0.79 * 0.9 - i) / Math.max(0.01, 0.9 * 0.79 - i));
          return 2 * (v(e, t) < c * n);
        },
        F = (e) => {
          r = 0;
          let t = k ? Math.min(60, e - k) : 0;
          ((k = e),
            (w = l ? 9.2 : w + t / 1e3),
            a.setTransform(c, 0, 0, c, 0, 0),
            a.clearRect(0, 0, n, i),
            (a.fillStyle = b));
          for (let t = p - 1; t >= 0; t--) {
            let r = l ? 1 : N(M((w - 0.06 * t) / 0.5));
            if (r <= 0) continue;
            let s = i - t * d + Math.round((1 - r) * 18) - h,
              c = t * u,
              p = 1 - 0.04 * t,
              b = -1;
            for (let i = x - 1; i >= 0; i--) {
              let d = $(i, t, w);
              if (d < 0) continue;
              let u = t * x + i;
              (l
                ? (j[u] = d)
                : j[u] !== d && e - g[u] >= 95 + 60 * v(t, i) && ((j[u] += j[u] < d ? 1 : -1), (g[u] = e)),
                b < 0 && (b = i));
              let m = Math.round(n - (i + 1) * o) + c;
              ((a.globalAlpha = y[j[u]] * p * r), a.fillRect(m + 1, s, o - 2, h));
            }
            if (b < 0) continue;
            let k = Math.round(n - (b + 1) * o) + c;
            ((a.globalAlpha = 0.22 * p * r),
              a.beginPath(),
              a.moveTo(k, s),
              a.lineTo(n + c + o, s),
              a.lineTo(n + c + o + m, s - f),
              a.lineTo(k + m, s - f),
              a.closePath(),
              a.fill());
          }
          ((a.globalAlpha = 1), !l && s && (r = requestAnimationFrame(F)));
        },
        R = () => {
          r || ((k = 0), (r = requestAnimationFrame(F)));
        };
      A();
      let P = new ResizeObserver(() => {
        (A(), R());
      });
      P.observe(t);
      let S = new IntersectionObserver(([e]) => {
        (s = e.isIntersecting) && R();
      });
      return (
        S.observe(t),
        R(),
        () => {
          (cancelAnimationFrame(r), P.disconnect(), S.disconnect());
        }
      );
    }, [l]),
    (<canvas ref={e} className="hb-fall" aria-hidden="true" />)
  );
}
function w({ items: e }) {
  let [l, s] = React.useState(0),
    [n, i] = React.useState(false),
    c = React.useRef(null),
    o = React.useRef(null),
    h = Hooks.useReducedMotion();
  return (
    React.useEffect(() => {
      let t = e.map((e) => document.getElementById(e.id)),
        a = 0,
        l = () => {
          a = 0;
          let e = 0.36 * window.innerHeight,
            l = 0;
          (t.forEach((t, a) => {
            t && t.getBoundingClientRect().top <= e && (l = a);
          }),
            s(l));
          let r = o.current?.getBoundingClientRect(),
            n = (c.current && parseFloat(getComputedStyle(c.current).top)) || 0;
          r && i(r.top < n - 0.5);
        },
        r = () => {
          a || (a = requestAnimationFrame(l));
        };
      return (
        l(),
        window.addEventListener("scroll", r, {
          passive: true,
        }),
        window.addEventListener("resize", r),
        () => {
          (cancelAnimationFrame(a),
            window.removeEventListener("scroll", r),
            window.removeEventListener("resize", r));
        }
      );
    }, [e]),
    (
      <JSX.Fragment>
        <span className="ent3-nav-mark" ref={o} aria-hidden="true" />
        <nav className={`ent3-nav${n ? " is-stuck" : ""}`} aria-label="The three solutions" ref={c}>
          <div className="ent3-nav-row">
            <div
              className="ent3-nav-switch"
              style={{
                "--on": l,
                "--of": e.length,
              }}
            >
              <span className="ent3-nav-track" aria-hidden="true" />
              <span className="ent3-nav-key" aria-hidden="true" />
              {e.map((e, a) => (
                <a
                  key={e.id}
                  href={`#${e.id}`}
                  className="ent3-nav-tab"
                  aria-current={a === l ? "true" : void 0}
                  onClick={(t) =>
                    ((e, t) => {
                      let a = document.getElementById(t);
                      if (a) {
                        (e.preventDefault(),
                          a.scrollIntoView({
                            behavior: h ? "instant" : "smooth",
                            block: "start",
                          }));
                        try {
                          window.history.replaceState(window.history.state, "", `#${t}`);
                        } catch {}
                      }
                    })(t, e.id)
                  }
                >
                  <span className="ent3-nav-n" aria-hidden="true">
                    {e.n}
                  </span>
                  <span className="ent3-nav-name">{e.name}</span>
                  <span className="ent3-nav-short" aria-hidden="true">
                    {e.short}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </nav>
      </JSX.Fragment>
    )
  );
}
let k = Array.from(
    {
      length: 48,
    },
    (e, t) => {
      var a;
      let l, r;
      return Math.max(
        5,
        Math.min(
          17,
          ((r = Math.max(0, Math.sin((Math.PI * ((a = t) - 11)) / 29))),
          Math.round(
            20 * (0.36 + 0.42 * (a >= 11 && a <= 40 ? Math.pow(r, 0.85) : 0)) +
              ((l = 43758.5453 * Math.sin(127.1 * a)) - Math.floor(l) - 0.5) * 1.4,
          )),
        ),
      );
    },
  ),
  A = 15.5 / 48;
function $() {
  let e = React.useRef(null),
    l = Hooks.useInView(e, {
      once: false,
      threshold: 0.1,
      rootMargin: "0px",
    }),
    s = Hooks.useReducedMotion(),
    n = React.useRef(0);
  return (
    React.useEffect(() => {
      let t = e.current,
        a = t?.getContext("2d");
      if (!a || !t) return;
      let r = getComputedStyle(t).color,
        i = () => {
          let e = t.width,
            l = t.height;
          if (!e || !l) return;
          let i = s ? 9.16 : n.current % 10.76,
            c = Math.max(1, Math.round(e / 420));
          (a.clearRect(0, 0, e, l), (a.fillStyle = r));
          for (let t = 0; t < 48; t++) {
            let r = Math.round((t * e) / 48),
              s = Math.round(((t + 1) * e) / 48) - c,
              n = i - 0.17 * t,
              o = k[t],
              h = t ? k[t - 1] : o;
            for (let e = 0; e < 20; e++) {
              let t = Math.round(l - (e * l) / 20),
                i = Math.round(l - ((e + 1) * l) / 20) + c,
                d = 0.07;
              (n >= 0 &&
                (d =
                  e < o ? (e >= h && n < 0.42 ? 0.76 : 1) : e < 18 ? (e < h && n < 0.42 ? 0.3 : 0.52) : 0.1),
                (a.globalAlpha = d),
                a.fillRect(r, i, Math.max(1, s - r), Math.max(1, t - i)));
            }
          }
          a.globalAlpha = 1;
        },
        c = () => {
          let e = Math.min(devicePixelRatio || 1, 2);
          ((t.width = Math.round(t.clientWidth * e)), (t.height = Math.round(t.clientHeight * e)), i());
        },
        o = new ResizeObserver(c);
      if ((o.observe(t), c(), s || !l)) return () => o.disconnect();
      let h = 0,
        d = 0,
        u = (e) => {
          ((h = requestAnimationFrame(u)),
            (d && e - d < 32) || ((n.current += d ? Math.min(0.06, (e - d) / 1e3) : 0), (d = e), i()));
        };
      return (
        (h = requestAnimationFrame(u)),
        () => {
          (cancelAnimationFrame(h), o.disconnect());
        }
      );
    }, [l, s]),
    (
      <div className="ent3-art">
        <div className="ent3-art-in ent3-day">
          <div className="ent3-day-top">
            <p className="ent3-art-k">{"Example GPU schedule"}</p>
            <ul className="ent3-day-legend">
              <li className="k-prio">{"Training"}</li>
              <li className="k-job">{"Evaluation"}</li>
              <li className="k-idle">{"Idle"}</li>
            </ul>
          </div>
          <div className="ent3-day-marks">
            <span
              style={{
                left: `${100 * A}%`,
              }}
            >
              {"train"}
            </span>
            <span
              style={{
                left: `${78.125}%`,
              }}
            >
              {"evaluate"}
            </span>
          </div>
          <div className="ent3-day-chart">
            <canvas ref={e} />
          </div>
          <ol className="ent3-day-axis">
            {["00:00", "06:00", "12:00", "18:00", "24:00"].map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ol>
        </div>
      </div>
    )
  );
}
let F = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }),
  R = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }),
  P = [
    {
      key: "gpus",
      label: "GPUs in the fleet",
      min: 8,
      max: 5e3,
      step: 8,
      show: (e) => F.format(e),
    },
    {
      key: "today",
      label: "Utilized today",
      min: 20,
      max: 90,
      step: 1,
      show: (e) => `${e}%`,
    },
    {
      key: "withFluid",
      label: "Proposed utilization",
      min: 25,
      max: 98,
      step: 1,
      show: (e) => `${e}%`,
    },
    {
      key: "price",
      label: "Price per GPU-hour",
      min: 0,
      max: 10,
      step: 0.1,
      show: (e) => (e > 0 ? `$${e.toFixed(2)}` : "not set"),
    },
  ];
function S() {
  let e = React.useId(),
    [l, r] = React.useState({
      gpus: 1e3,
      today: 60,
      withFluid: 90,
      price: 0,
    }),
    s = Math.max(l.withFluid, l.today),
    n = (730 * l.gpus * (s - l.today)) / 100,
    i = l.today > 0 ? Math.round(((s - l.today) / l.today) * 100) : 0,
    c = Math.round((l.today / 100) * 40),
    o = Math.round((s / 100) * 40) - c,
    { calc: h } = Benchmarks.f.spot;
  return (
    <div className="ent3-calc" data-reveal={true}>
      <div className="ent3-calc-head">
        <h3 className="ent3-h3" id={`${e}-h`}>
          {h.title}
        </h3>
        <p className="ent3-calc-lead">{h.lead}</p>
      </div>
      <form className="ent3-calc-in" aria-labelledby={`${e}-h`} onSubmit={(e) => e.preventDefault()}>
        {P.map((e) => {
          let a = "withFluid" === e.key ? s : l[e.key];
          return (
            <label key={e.key} className="ent3-calc-field">
              <span className="ent3-calc-label">{e.label}</span>
              <span className="ent3-calc-value">{e.show(a)}</span>
              <input
                type="range"
                min={e.min}
                max={e.max}
                step={e.step}
                value={a}
                aria-valuetext={e.show(a)}
                style={{
                  "--at": (a - e.min) / (e.max - e.min),
                }}
                onChange={(t) => {
                  let a, l;
                  return (
                    (a = e.key),
                    (l = Number(t.target.value)),
                    r((e) => {
                      let t = {
                        ...e,
                        [a]: l,
                      };
                      return (
                        "today" === a && t.withFluid < l && (t.withFluid = l),
                        "withFluid" === a && t.today > l && (t.today = l),
                        t
                      );
                    })
                  );
                }}
              />
            </label>
          );
        })}
      </form>
      <output className="ent3-calc-out" aria-live="polite">
        <span className="ent3-calc-big">
          <strong>
            {"+"}
            {i}
            {"%"}
          </strong>
          <span>{"increase in planned GPU usage"}</span>
        </span>
        <span className="ent3-calc-big">
          <strong>{F.format(n)}</strong>
          <span>{"additional GPU-hours per month"}</span>
        </span>
        <span className="ent3-calc-big">
          <strong>{l.price > 0 ? R.format(n * l.price) : "—"}</strong>
          <span>
            {l.price > 0
              ? "additional monthly cost at that price"
              : "additional monthly cost, once you set a price"}
          </span>
        </span>
      </output>
      <div className="ent3-calc-bars" aria-hidden="true">
        {[
          {
            name: "Today",
            a: c,
            b: 0,
            pct: l.today,
          },
          {
            name: "With Fluid",
            a: c,
            b: o,
            pct: s,
          },
        ].map((e) => (
          <p key={e.name} className="ent3-calc-bar">
            <span className="ent3-calc-name">{e.name}</span>
            <span className="ent3-calc-cells">
              {Array.from(
                {
                  length: 40,
                },
                (a, l) => (
                  <span key={l} className={l < e.a ? "is-prio" : l < e.a + e.b ? "is-job" : void 0} />
                ),
              )}
            </span>
            <span className="ent3-calc-pct">
              {e.pct}
              {"%"}
            </span>
          </p>
        ))}
      </div>
      <p className="ent3-calc-note">{h.note}</p>
    </div>
  );
}
function C({ id: e, n: a, name: l, title: r, lead: s, specs: n, more: i, art: o }) {
  return (
    <header className={`hb-phd ent3-phd is-${e}`}>
      <div className="hb-phd-text" data-reveal={true}>
        <p className="hb-phd-eyebrow">
          <span className="ent3-phd-n">{a}</span>
          {l}
        </p>
        <h2 className="hb-h2" id={`ent3-${e}-h`}>
          {r}
        </h2>
        <p className="hb-phd-lead">{s}</p>
        <dl className="hb-phd-specs">
          {n.map((e) => (
            <div key={e.k}>
              <dt>{e.k}</dt>
              <dd>{e.v}</dd>
            </div>
          ))}
        </dl>
        <div className="hb-phd-cta">
          <Layout.TextLink href={i.href}>{i.label}</Layout.TextLink>
        </div>
      </div>
      <div className="hb-phd-art" data-reveal={true} aria-hidden="true">
        {o}
      </div>
    </header>
  );
}
let G = {
    pause: ["##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##"],
    rewind: ["...2...2", "..32..32", ".#32.#32", "##32##32", ".#32.#32", "..32..32", "...2...2"],
    fork: ["#.....#", "#.....#", ".#...#.", "..#.#..", "...#...", "...#...", "...#..."],
    swap: [
      "...........",
      "..#.....#..",
      ".##.....##.",
      "###########",
      ".##.....##.",
      "..#.....#..",
      "...........",
    ],
    grow: ["......##", "......##", "......##", "...33.##", "...33.##", "22.33.##", "22.33.##"],
  },
  D = {
    1: 0.3,
    2: 0.52,
    3: 0.76,
  };
function U({ id: e }) {
  let a = G[e],
    l = a[0].length,
    r = a.length,
    s = new Map();
  return (
    a.forEach((e, t) =>
      [...e].forEach((e, a) => {
        "." !== e && s.set(e, `${s.get(e) ?? ""}M${a} ${t}h1v1h-1z`);
      }),
    ),
    (
      <span className="hb-sbxa-mark" aria-hidden="true">
        <svg
          className="hb-sbxa-ico"
          viewBox={`0 0 ${l} ${r}`}
          style={{
            "--w": l,
            "--h": r,
          }}
          shapeRendering="crispEdges"
          focusable="false"
        >
          {[...s.entries()].map(([e, a]) => (
            <path key={e} d={a} fillOpacity={D[e]} />
          ))}
        </svg>
      </span>
    )
  );
}
Enterprise = {
  default: function () {
    let e = Hooks.useReducedMotion(),
      i = Motion.useMediaQuery(Motion.desktop),
      o = React.useRef(null);
    (Motion.useScrollReveals(o, !e), Motion.useScrollRefresh(o));
    let f = Hooks.routes(),
      { hero: p, spot: x, sandboxes: b, cloud: y, close: M } = Benchmarks.f,
      { team: N } = Content.enterprise,
      [v, k, A] = Benchmarks.f.index;
    return (
      <div className={`hb ent ent3 ${FontClasses.geist}`} ref={o}>
        <Layout.Header page="enterprise" />
        <main className="hb-main" id="content">
          <div className="hb-split is-mirror is-flowtop is-field ent3-top">
            {i && (
              <div className="hb-split-visual is-field">
                <div className="hb-sticky">{JSX.jsx(g, {})}</div>
              </div>
            )}
            <section className="hb-hero is-clean" aria-labelledby="hb-h1">
              <div className="hb-hero-text">
                <Layout.YcBadge />
                <h1 className="hb-h1 is-long" id="hb-h1">
                  <Layout.TwoLines text={p.headline} split={p.split} />
                </h1>
                <p className="hb-hero-sub">{p.sub}</p>
                <div className="hb-hero-cta">
                  <Layout.Btn href={Content.links.meet}>{p.primary}</Layout.Btn>
                  <Layout.Btn href={Content.links.paper} tone="grey">
                    {p.secondary}
                  </Layout.Btn>
                </div>
              </div>
            </section>
          </div>
          <div className="ent3-chapters">
            {JSX.jsx(w, {
              items: Benchmarks.f.index,
            })}
            <section className="ent3-ch" id="spot" aria-labelledby="ent3-spot-h">
              <C
                id="spot"
                n={v.n}
                name={x.name}
                title={x.title}
                lead={x.lead}
                specs={x.specs}
                more={{
                  label: x.more,
                  href: "#benchmarks",
                }}
                art={<$ />}
              />
              <S />
            </section>
            <section className="ent3-ch" id="sandboxes" aria-labelledby="ent3-sandboxes-h">
              <C
                id="sandboxes"
                n={k.n}
                name={b.name}
                title={b.title}
                lead={b.lead}
                specs={b.specs}
                more={{
                  label: b.more,
                  href: `${f.compute}#sandboxes`,
                }}
                art={
                  <div className="hp-training-diagram">
                    <ol aria-label="Training package inputs and output">
                      <li>Dataset version</li>
                      <li>Base model revision</li>
                      <li>Training recipe</li>
                      <li>Adapter artifact</li>
                    </ol>
                  </div>
                }
              />
              <ul className="hb-sbxa-feats ent3-feats">
                {b.features.map((e) => (
                  <li key={e.id} className="hb-sbxa-feat" data-reveal={true}>
                    <U id={e.id} />
                    <h3 className="hb-sbxa-title">
                      {e.title}
                      {e.status && (
                        <span className={`ent3-status is-${e.status.toLowerCase()}`}>{e.status}</span>
                      )}
                    </h3>
                    <p className="hb-sbxa-body">{e.body}</p>
                  </li>
                ))}
              </ul>
              <p className="ent-ask ent3-ask" data-reveal={true}>
                <span>
                  <strong>
                    {b.close.title}
                    {"."}
                  </strong>{" "}
                  {b.close.body}
                </span>
              </p>
            </section>
            <section className="ent3-ch" id="cloud" aria-labelledby="ent3-cloud-h">
              <C
                id="cloud"
                n={A.n}
                name={y.name}
                title={y.title}
                lead={y.lead}
                specs={y.specs}
                more={{
                  label: y.more,
                  href: "#benchmarks",
                }}
                art={JSX.jsx(j, {})}
              />
              <ul className="ent3-uses">
                {y.uses.map((e) => (
                  <li key={e.title} data-reveal={true}>
                    <h3 className="hb-sbxa-title">{e.title}</h3>
                    <p className="hb-sbxa-body">{e.body}</p>
                  </li>
                ))}
              </ul>
              <ul className="ent3-facts" data-reveal={true}>
                {y.facts.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </section>
          </div>
          <div id="benchmarks" className="ent3-bench">
            {JSX.jsx(h, {
              aside: null,
              label: "Illustration",
            })}
          </div>
          <section className="ent-cta" aria-labelledby="ent-cta-h">
            <div className="ent-cta-in" data-reveal={true}>
              <h2 className="ent-cta-h" id="ent-cta-h">
                {M.title}
              </h2>
              <div className="ent-cta-side">
                <p className="ent-cta-body">{M.body}</p>
                <div className="ent-cta-actions">
                  <Layout.Btn href={Content.links.meet} className="ent-cta-btn">
                    {M.primary}
                  </Layout.Btn>
                  <Layout.Btn to={Content.links.contact} className="ent-cta-btn is-quiet">
                    {M.secondary}
                  </Layout.Btn>
                </div>
                <p className="ent-cta-note">{Content.booking.length}</p>
              </div>
            </div>
            <p className="ent-cta-team">
              {N.line} <Transition.SwitchLink href={f.about}>{N.cta}</Transition.SwitchLink>
            </p>
          </section>
          <Layout.Footer page="enterprise" />
        </main>
      </div>
    );
  },
};

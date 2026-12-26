import { ResearchResults } from "./Benefits.jsx";
import * as JSX from "react/jsx-runtime";
import * as React from "react";
import { Brand } from "./Brand.jsx";
import { PixelField } from "./PixelField.jsx";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Motion } from "./Motion.jsx";
import { Layout } from "./Layout.jsx";
import { Pixels } from "./Brand.jsx";
import { Console } from "./Terminal.jsx";
import { Clouds } from "./PixelField.jsx";
import { Transition } from "./Transition.jsx";
import { Scroll } from "./Motion.jsx";
import { Icons } from "./Icons.jsx";
import { FaqContent } from "./Markdown.jsx";
import { SceneText } from "./SceneText.jsx";
export let Home;
let t, n;
let f = [0.3, 0.52, 0.76, 1],
  m = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e)),
  x = {
    rows: [
      "......AAAAAA......",
      ".....AAAAAAAA.....",
      ".....A.AAAAAA.....",
      ".....AAAAAAAA.....",
      ".....AAAAAAAA.....",
      "..AAAAAAAAAAA.BB..",
      ".AAAAAAAAAAAA.BBB.",
      "AAAAAAAAAAAAA.BBBB",
      "AAAAAAAAAAAAA.BBBB",
      "AAAAAAAAAAAA..BBBB",
      "AAAAA........BBBBB",
      "AAAA..BBBBBBBBBBBB",
      "AAAA.BBBBBBBBBBBBB",
      "AAAA.BBBBBBBBBBBBB",
      ".AAA.BBBBBBBBBBBB.",
      "..AA.BBBBBBBBBBB..",
      ".....BBBBBBBB.....",
      ".....BBBBBBBB.....",
      ".....BBBBBB.B.....",
      ".....BBBBBBBB.....",
      "......BBBBBB......",
    ],
    inks: {
      A: 1,
      B: f[0],
    },
  },
  p = [
    {
      rows: [
        "........A........",
        ".......AA........",
        "......AAA........",
        ".....AAAA........",
        "....AAAA...AA....",
        "....AAA....AA....",
        "...AAA...........",
        "..AAA........AA..",
        ".AAA.........AAA.",
        ".AAA.........AAA.",
        "AAA...........AAA",
        "AAA...........AAA",
        "AA.............AA",
        "AA.............AA",
        "AA.............AA",
        "AA.............AA",
        "AAA...........AAA",
        "AAA...........AAA",
        ".AAA.........AAA.",
        ".AAA.........AAA.",
        "..AAAA.....AAAA..",
        "...AAAAAAAAAAA...",
        "....AAAAAAAAA....",
        "......AAAAA......",
      ],
      inks: {
        A: 1,
      },
    },
    {
      rows: [
        ".............jjjxxxX..xxxX.",
        ".............jjjxxxX..xxxX.",
        "............jjjxxxXXXxxxXXX",
        "............jjjAAAXXXxxxXXX",
        "...........jjjAAAAAXXXxXXX.",
        "...........jjjAAAAAXXXxXXX.",
        "..........jjjAAA.AAAXXXXX..",
        "..........jjjAAA.AAAXXXXX..",
        ".........jjjAAA...AAAXXX...",
        "...jjj...jjjaaaaaaAAAXXX...",
        "..jjjJJ.jjjaaaaaaAAAXXXXX..",
        "..jjjJJ.jjjaaaaaaAAAXXXXX..",
        ".jjjjjjjjjAAAAAAAAAXXXxXXX.",
        ".jjjjjjjjjAAAAAAAAAXXXxXXX.",
        "jjjjjjjjjAAAAAAAAAXXXxxxXXX",
        "JJJJJJJJJAAA...AAAXXXxxxXXX",
        ".JJJJJJJJJA.....AAAX..xxxX.",
        ".JJJJJJJJJA.....AAAX..xxxX.",
      ],
      inks: {
        j: f[1],
        J: f[2],
        A: 1,
        a: f[2],
        X: f[2],
        x: f[0],
      },
    },
    {
      rows: [
        ".......L.R.......",
        "......LL.RR......",
        "....LLLL.RRRR....",
        "...LLLLL.RRRRR...",
        ".LLLLLLL.RRRRRRR.",
        "LLLLLLLL.RRRRRRRR",
        "LLLLLLLL.RRRRRRRR",
        "LLLL.LLL.RRR.RRRR",
        "LLL..LLL.RRR..RRR",
        "L....LLL.RRR....R",
        ".....LLL.RRRRR...",
        ".....LLL.RRRRRR..",
        ".....LLL.RRRRRR..",
        ".....LLL.RRRRRR..",
        ".....LLL.RRR.RR..",
        ".....LLL.RRR.....",
        ".....LLL.RRR.....",
        ".....LLL.RRR.....",
        ".....LLL.RRR.....",
        ".....LLL.RRR.....",
        "......LL.RR......",
        ".......L.R.......",
      ],
      inks: {
        L: 1,
        R: f[2],
      },
    },
  ];
function A(e, t, n) {
  let r = Math.round(t - (4 * e.rows[0].length) / 2),
    s = Math.round(n - (3.5 * e.rows.length) / 2),
    a = [],
    i = [];
  return (
    e.rows.forEach((t, n) => {
      let l = null;
      ([...t].forEach((t, o) => {
        let c = e.inks[t] ?? 0,
          h = r + 4 * o,
          d = s + 3.5 * n;
        (c &&
          a.push({
            x: h,
            y: d,
            i: o,
            j: n,
            o: c,
          }),
          l && c === l.o
            ? (l.w += 4)
            : (l && i.push(l),
              (l = c
                ? {
                    x: h,
                    y: d,
                    w: 4,
                    o: c,
                  }
                : null)));
      }),
        l && i.push(l));
    }),
    {
      cells: a,
      runs: i,
    }
  );
}
let b = 137,
  w = 13,
  j = 122,
  v = 98,
  y = A(x, 66, 62.5),
  g = p.map((e) => A(e, 198, 62.5)),
  M = x.rows[0].length + (3.5 * x.rows.length) / 4,
  R = {
    x: 18,
    y: 144,
    w: 14,
    h: 20,
  },
  B = {
    x: 230,
    y: 144,
    cols: 4,
    rows: 6,
  },
  L = {
    x: 80,
    y: 129,
    w: 108,
    h: 46,
  },
  N = [
    [0.12, 11],
    [0.3, 19],
    [0.5, 27],
    [0.7, 20],
    [0.87, 12],
  ],
  E = {
    x: 109,
    y: 144,
    w: 50,
    h: 20,
  },
  X = [E.x + 11, E.x + 29],
  k = (() => {
    let { w: e, h: t } = L,
      n = t - 14,
      r = (r, s) => {
        if (r < 0 || s < 0 || r >= e || s >= t) return false;
        let a = r + 0.5,
          i = s + 0.5,
          l = Math.min(Math.max(a, 7), e - 7);
        return (
          (a - l) ** 2 + (i - (t - 7)) ** 2 < 49 ||
          N.some(([t, r]) => (a - t * e) ** 2 + (i - n) ** 2 < r * r)
        );
      };
    return Array.from(
      {
        length: t,
      },
      (t, n) =>
        Array.from(
          {
            length: e,
          },
          (e, t) => (r(t, n) ? (r(t - 1, n) && r(t + 1, n) && r(t, n - 1) && r(t, n + 1) ? 2 : 1) : 0),
        ),
    );
  })(),
  $ = k[154 - L.y],
  F = L.x + $.indexOf(1),
  C = L.x + $.lastIndexOf(1),
  S = [R.x + R.w + 3, F - 3],
  T = [C + 4, B.x - 4],
  H = 3.2 * p.length,
  P = 0.12 + (S[1] - S[0] + 8) / 92,
  q = P + 0.95,
  J = q + 0.15,
  I = q + (T[1] - T[0]) / 92,
  V = q + 0.2;
function O(e, t) {
  let n = e / 66,
    r = n * (Pixels.h / Pixels.D),
    s = t / r;
  return {
    cw: n,
    p: n / 4,
    y0: Math.max(0, Math.round((s - 28) / 2)) * r + (t - Math.floor(s) * r) / 2 + (n / 4) * 8,
  };
}
function U(e, t) {
  let n = (n, r, s, a, i) => {
      if (i <= 0 || s <= 0 || a <= 0) return;
      let l = Math.round(n * t.p),
        o = Math.round(t.y0 + r * t.p);
      ((e.globalAlpha = Math.min(1, i)),
        e.fillRect(
          l,
          o,
          Math.max(1, Math.round((n + s) * t.p) - l),
          Math.max(1, Math.round(t.y0 + (r + a) * t.p) - o),
        ));
    },
    r = (t, r) => {
      ((e.globalCompositeOperation = t ? "destination-out" : "source-over"),
        r(n),
        (e.globalCompositeOperation = "source-over"));
    };
  return {
    fill: n,
    cut: (e, t, n, s, a) => r(true, (r) => r(e, t, n, s, a)),
    batch: r,
    clip: (n, r, s, a, i) => {
      (e.save(), e.beginPath());
      let l = Math.round(n * t.p),
        o = Math.round(t.y0 + r * t.p);
      (e.rect(l, o, Math.round((n + s) * t.p) - l, Math.round(t.y0 + (r + a) * t.p) - o),
        e.clip(),
        i(),
        e.restore());
    },
  };
}
function z(e, t, n, r, s, a, i = true) {
  let l = +!!i;
  (e.fill(t + l, n, r - 2 * l, 1, a),
    e.fill(t + l, n + s - 1, r - 2 * l, 1, a),
    e.fill(t, n + l, 1, s - 2 * l, a),
    e.fill(t + r - 1, n + l, 1, s - 2 * l, a));
}
function G(e, t, n, r, s, a = false) {
  let i = a ? -1 : 1;
  for (let a = Math.floor(n - r); a < Math.ceil(n + r); a++) {
    let l = a + 0.5 - n,
      o = Math.sqrt(Math.max(0, r * r - l * l)),
      c = Math.ceil(t - o - 0.5),
      h = Math.floor(t + o - 0.5);
    if (h < c) continue;
    e.cut(c, a, h - c + 1, 1, 1);
    let d = c,
      u = -1;
    for (let n = c; n <= h + 1; n++) {
      let o = -1;
      if (n <= h) {
        let e = n + 0.5 - t,
          a = Math.hypot(e, l);
        ((o = 0.13),
          a > r - 1.2
            ? (o = f[2])
            : a < 0.3 * r
              ? (o = 1)
              : ((((5 * (i * (Math.atan2(l, e) + (a / r) * 1.5) + s)) / (2 * Math.PI)) % 1) + 1) % 1 < 0.4 &&
                (o = 1));
      }
      o !== u && (u > 0 && e.fill(d, a, n - d, 1, u), (d = n), (u = o));
    }
  }
  e.cut(t - 1, n - 1, 2, 2, 0.85);
}
function D(e, t) {
  (e.fill(t + 124, 6, 2, 108, 0.32),
    e.fill(t + 2, 112, 122, 2, 0.32),
    e.fill(t, 4, 124, 9, 1),
    z(e, t, 4, 124, 108, 1),
    e.cut(t, 4, 1, 1, 1),
    e.cut(t + 124 - 1, 4, 1, 1, 1));
  for (let n = 0; n < 3; n++) e.cut(t + 4 + 4 * n, 7, 2, 2, 0.6);
}
let Y = (e) => ((e + 2 - b) / j) * 0.5;
function W(e, [t, n], r) {
  e.batch(false, (e) => {
    [1, f[2], f[1]].forEach((s, a) => {
      let i = Math.round(t + r - 4 * a);
      i >= t && i <= n - 3 && e(i, 153, 3, 3, s);
    });
  });
}
function Z(e, t, n) {
  return f[
    m(
      Math.round(
        0.4 +
          1.4 * (t / (B.cols - 1) + n / (B.rows - 1)) +
          (((e, t = 0) => {
            let n = 43758.5453 * Math.sin(127.1 * e + 311.7 * t);
            return n - Math.floor(n);
          })(37 * e + 7 * t + n, 3) -
            0.5) *
            1.7,
      ),
      0,
      3,
    )
  ];
}
let illustrations = {
  sandboxes: GpuHeaderArt,
  jobs: function () {
    let e = React.useRef(null),
      t = Hooks.useInView(e, {
        once: false,
        threshold: 0.1,
        rootMargin: "0px",
      }),
      n = Hooks.useReducedMotion(),
      a = React.useRef(0),
      i = React.useRef(0.3);
    return (
      React.useEffect(() => {
        let r = e.current,
          s = r?.getContext("2d");
        if (!s || !r) return;
        let l = getComputedStyle(r).color,
          o = document.createElement("canvas"),
          c = O(1, 1),
          h = () => {
            var e, t, h;
            let d, u, m, x, A;
            r.width &&
              r.height &&
              ((e = c),
              (t = n ? V : a.current),
              (h = i.current),
              (s.globalAlpha = 1),
              (s.globalCompositeOperation = "source-over"),
              s.clearRect(0, 0, s.canvas.width, s.canvas.height),
              s.drawImage(o, 0, 0),
              (s.fillStyle = l),
              (d = U(s, e)),
              (u = 1e3 * p.length + Math.floor(t / 3.2)),
              (m = t - 3.2 * Math.floor(t / 3.2)),
              (function (e, t) {
                let n = (t - 3.2 - 1.1) / 1.4;
                if (n <= 0 || n >= 1)
                  return e.batch(false, (e) => y.runs.forEach((t) => e(t.x, t.y, t.w, 3.5, t.o)));
                let r = -3 + n * (M + 6);
                e.batch(false, (e) =>
                  y.cells.forEach((t) => {
                    let n = 1.6 > Math.abs(t.i + (3.5 * t.j) / 4 - r);
                    e(t.x, t.y, 4, 3.5, n ? (1 === t.o ? f[2] : f[1]) : t.o);
                  }),
                );
              })(d, t % H),
              (x = g[u % g.length]),
              (A = g[(u + g.length - 1) % g.length]),
              m >= 1.11 + 0.36 + 0.28
                ? d.batch(false, (e) => x.runs.forEach((t) => e(t.x, t.y, t.w, 3.5, t.o)))
                : d.clip(b, w, j, v, () => {
                    d.batch(false, (e) =>
                      x.cells.forEach((t) => {
                        let n = m - Y(t.x) - 0.16 - 0.012 * t.j;
                        n >= 0 && e(t.x, t.y, 4, 3.5, Math.min(t.o, f[Math.min(3, Math.floor(n / 0.07))]));
                      }),
                    );
                    let e = (e) => {
                      let t = (m - Y(e.x)) / 0.45;
                      return t <= 0 ? 0 : t >= 1 ? -1 : 3.5 * Math.floor(t * t * (v / 3.5));
                    };
                    (d.batch(true, (t) =>
                      A.cells.forEach((n) => {
                        let r = e(n);
                        r > 0 && t(n.x, n.y + r, 4, 3.5, 1);
                      }),
                    ),
                      d.batch(false, (t) =>
                        A.cells.forEach((n) => {
                          let r = e(n);
                          r >= 0 && t(n.x, n.y + r, 4, 3.5, n.o);
                        }),
                      ));
                  }),
              (function (e, t, n) {
                var r;
                let { x: s, y: a, w: i, h: l } = E;
                (e.cut(s - 3, a - 2, 3, l + 4, 1), e.cut(s, a, i, l, 1), e.cut(s + 31, a - 2, 8, 2, 1));
                let o =
                  ((r = t >= P && t < J + 0.3 ? 1 : f[2]),
                  {
                    fill: (t, n, s, a, i) => e.fill(t, n, s, a, i * r),
                    cut: e.cut,
                    batch: (t, n) => e.batch(t, (e) => n(t ? e : (t, n, s, a, i) => e(t, n, s, a, i * r))),
                    clip: e.clip,
                  });
                (o.fill(s - 3, a - 2, 3, l + 4, 1),
                  o.fill(s, a, i, l, f[0]),
                  z(o, s, a, i, l, 1),
                  G(o, X[0], 154, 8, n),
                  G(o, X[1], 154, 8, n + 0.6, true));
                for (let e = 0; e < 3; e++) o.fill(s + 41 + 2 * e, a + 4, 1, l - 8, f[2]);
                (o.fill(s + 31, a - 2, 8, 2, 1), t >= P && t < J && e.cut(s - 2, a + 1, 1, 3, 1));
              })(d, m, h),
              m >= 0.12 && W(d, S, (m - 0.12) * 92),
              m >= q && W(d, T, (m - q) * 92),
              (function (e, t, n) {
                let { x: r, y: s, cols: a, rows: i } = B,
                  l = 4 * a,
                  o = 3.5 * i;
                for (let t = 0; t < l; t += 2)
                  (e.fill(r + t, s, 1, 1, f[0]), e.fill(r + t, s + o - 1, 1, 1, f[0]));
                for (let t = 2; t < o - 1; t += 2)
                  (e.fill(r, s + t, 1, 1, f[0]), e.fill(r + l - 1, s + t, 1, 1, f[0]));
                let c = [];
                for (let e = 0; e < a; e++)
                  for (let r = 0; r < i; r++)
                    if (n < 0.32) {
                      let s = 3 - Math.floor(n / 0.08);
                      s >= 0 && c.push([e, r, Math.min(Z(t - 1, e, r), f[s])]);
                    } else if (n >= I) {
                      let s = n - I - 0.06 * e;
                      s >= 0 && c.push([e, r, Math.min(Z(t, e, r), f[Math.min(3, Math.floor(s / 0.07))])]);
                    }
                (e.batch(true, (e) => c.forEach(([t, n]) => e(r + 4 * t, s + 3.5 * n, 4, 3.5, 1))),
                  e.batch(false, (e) => c.forEach(([t, n, a]) => e(r + 4 * t, s + 3.5 * n, 4, 3.5, a))));
              })(d, u, m),
              (s.globalAlpha = 1));
          },
          d = () => {
            let e = Math.min(devicePixelRatio || 1, r.clientWidth < 600 ? 3 : 2);
            if (
              ((r.width = Math.round(r.clientWidth * e)),
              (r.height = Math.round(r.clientHeight * e)),
              !r.width || !r.height)
            )
              return;
            ((c = O(r.width, r.height)), (o.width = r.width), (o.height = r.height));
            let t = o.getContext("2d");
            (t &&
              (function (e, t, n) {
                ((e.globalAlpha = 1),
                  (e.globalCompositeOperation = "source-over"),
                  e.clearRect(0, 0, e.canvas.width, e.canvas.height),
                  (e.fillStyle = n));
                let r = U(e, t);
                for (let [e, t] of (D(r, 4),
                D(r, 136),
                k.forEach((e, t) => {
                  let n = 0;
                  for (; n < e.length;) {
                    let s = e[n],
                      a = n;
                    for (; n < e.length && e[n] === s;) n++;
                    s && r.fill(L.x + a, L.y + t, n - a, 1, 1 === s ? f[2] : 0.13);
                  }
                }),
                [S, T])) {
                  for (let n = e; n <= t - 3; n += 2) r.fill(n, 154, 1, 1, f[1]);
                  for (let [e, n] of [
                    [-2, -2],
                    [-1, -1],
                    [0, 0],
                    [-1, 1],
                    [-2, 2],
                  ])
                    r.fill(t + e, 154 + n, 1, 1, f[2]);
                }
                (!(function (e) {
                  let { x: t, y: n, w: r, h: s } = R;
                  (e.fill(t + 1, n + 1, r - 2, s - 2, f[0]),
                    e.cut(t + r - 5, n, 5, 5, 1),
                    e.fill(t + 1, n, r - 5 - 1, 1, 1),
                    e.fill(t, n + 1, 1, s - 2, 1),
                    e.fill(t + 1, n + s - 1, r - 2, 1, 1),
                    e.fill(t + r - 1, n + 5, 1, s - 5 - 1, 1));
                  for (let s = 0; s < 5; s++) e.fill(t + r - 5 + s, n + s, 1, 1, 1);
                  for (let [s, a, i] of (e.fill(t + r - 5, n + 1, 1, 4, f[2]),
                  e.fill(t + r - 5 + 1, n + 5 - 1, 3, 1, f[2]),
                  [
                    [3, 6, 5],
                    [3, 9, 7],
                    [5, 12, 5],
                    [5, 15, 6],
                  ]))
                    e.fill(t + s, n + a, i, 1, 1);
                })(r),
                  (e.globalAlpha = 1));
              })(t, c, l),
              h());
          },
          u = new ResizeObserver(d);
        if ((u.observe(r), d(), n || !t)) return () => u.disconnect();
        let x = 0,
          A = 0,
          N = (e) => {
            if (((x = requestAnimationFrame(N)), A && e - A < 32)) return;
            let t = A ? Math.min(0.06, (e - A) / 1e3) : 0;
            ((A = e),
              (a.current = (a.current + t) % (1e3 * H)),
              (i.current +=
                1.6 *
                t *
                (function (e) {
                  if (e < P) return 0;
                  if (e < J) {
                    let t;
                    return (t = m((e - P) / 0.5)) * t * (3 - 2 * t);
                  }
                  return (1 - m((e - J) / 0.9)) ** 2;
                })(a.current % 3.2)),
              h());
          };
        return (
          (x = requestAnimationFrame(N)),
          () => {
            (cancelAnimationFrame(x), u.disconnect());
          }
        );
      }, [t, n]),
      (<canvas className="hp-phd-canvas" aria-hidden="true" ref={e} />)
    );
  },
};
function ProductHeader({ product: e, id: t, title: n, lead: s, specs: a, primary: i, docs: o }) {
  let c = illustrations[e],
    h = Content.solutions.items.find((t) => t.id === e)?.name;
  return (
    <header className={`hp-phd is-${e}`}>
      <div className="hp-phd-text" data-reveal={true}>
        <p className="hp-phd-eyebrow">{h}</p>
        <h2 className="hp-h2" id={t}>
          {n}
        </h2>
        <p className="hp-phd-lead">{s}</p>
        <dl className="hp-phd-specs">
          {a.map((e) => (
            <div key={e.k}>
              <dt>{e.k}</dt>
              <dd>
                {"string" == typeof e.v ? (
                  e.v
                ) : (
                  <ul className="hp-phd-tags">
                    {e.v.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <div className="hp-phd-cta">
          <Layout.Btn href={i.href}>{i.label}</Layout.Btn>
          <Layout.TextLink href={o.href}>{o.label}</Layout.TextLink>
        </div>
      </div>
      <div className="hp-phd-art" data-reveal={true} aria-hidden="true">
        {JSX.jsx(c, {})}
      </div>
    </header>
  );
}
let ee = 0.93 + 0.02,
  et = [
    {
      from: 0,
      to: 0.4,
    },
    {
      from: 0.4,
      to: 0.62,
    },
    {
      from: 0.62,
      to: 0.84,
    },
    {
      from: 0.84,
      to: 0.97,
    },
  ],
  en = (e) => Math.min(1, Math.max(0, e)),
  er = (e, t, n) => e + (t - e) * n,
  es = (e, t, n) => en((e - t) / (n - t)),
  ea = (e) => Math.round(e).toLocaleString("en-US"),
  ei = (e) => 1.18 + 2.05 * Math.exp(-e / 2700),
  el = Content.compute.run.command,
  eo =
    ((t = [
      {
        v: 0.085,
        kind: "fluid",
        text: "example run · inspection review",
      },
      {
        v: 0.1,
        kind: "fluid",
        text: "environment: python 3.12, 3 requirements from requirements.txt",
      },
      {
        v: 0.115,
        kind: "fluid",
        text: "on A100 40GB in US East",
      },
    ]),
    (n = (e, n, r, s, a) => {
      for (let i of e)
        t.push({
          v: er(n, r, (i - s) / (a - s)),
          kind: "out",
          text: `step ${ea(i).padStart(5)}  loss ${ei(i).toFixed(3)}`,
        });
    })([1200, 2400, 3600, 4800], 0.13, 0.39, 0, 4812),
    t.push(
      {
        v: 0.395,
        kind: "event",
        text: "checkpoint: writing adapter and training summary",
      },
      {
        v: 0.44,
        kind: "event",
        text: "saved checkpoint · ready for evaluation",
      },
      {
        v: 0.47,
        kind: "fluid",
        text: `recorded training step ${ea(4812)}`,
      },
    ),
    n([6e3, 7200, 8400, 9600], 0.5, 0.93, 4812, 9600),
    t.push({
      v: ee,
      kind: "ok",
      text: `done \xb7 ${ea(9600)} steps \xb7 2 h 02 min`,
    }),
    t.sort((e, t) => e.v - t.v));
function GpuMeter({ part: e = 0, play: t = null }) {
  let n = React.useRef(null),
    a = Hooks.useReducedMotion(),
    i = (function (e, t, n) {
      let { from: r, to: a } = et[e] ?? et[0],
        [i, l] = React.useState({
          play: null,
          v: 0,
        });
      return (React.useEffect(() => {
        if (null === t || n) return;
        let e = 0,
          s = performance.now(),
          i = (a - r) * 18e3,
          o = (n) => {
            let c = en((n - s) / i);
            (l({
              play: t,
              v: er(r, a, c),
            }),
              c < 1 && (e = requestAnimationFrame(o)));
          };
        return ((e = requestAnimationFrame(o)), () => cancelAnimationFrame(e));
      }, [r, a, t, n]),
      n)
        ? a
        : null !== t && i.play === t
          ? i.v
          : r;
    })(e, t, a),
    l =
      i < 0.13
        ? 0
        : i < 0.39
          ? er(0, 4812, es(i, 0.13, 0.39))
          : i < 0.5
            ? 4812
            : er(4812, 9600, es(i, 0.5, 0.93)),
    c = i >= 0.39 && i < 0.47,
    h = i >= ee,
    d = i >= 0.13 && !c && !h,
    u =
      i < 0.115
        ? "finding an A100 40GB"
        : i < 0.39
          ? "A100 40GB · US East"
          : c
            ? "saving · moving"
            : "A100 40GB · US Central",
    f = i < 0.115 ? "starting" : c ? "moving" : h ? "done" : `step ${ea(l)}`,
    m = el.slice(0, Math.round(es(i, 0.01, 0.075) * el.length)),
    x = React.useMemo(() => eo.filter((e) => e.v <= i), [i]).slice(-9),
    p = React.useRef(0);
  return (
    React.useEffect(() => {
      p.current = +!!d;
    }, [d]),
    React.useEffect(() => {
      let e = n.current;
      if (!e) return;
      let t = e.getContext("2d");
      if (!t) return;
      let r = Console.makeGrid(17).cols,
        s = 0,
        i = 0,
        l = 0,
        o = 0,
        c = false,
        h = "#1db6ca",
        d = 1,
        u = () => {
          let t = e.clientWidth,
            n = Math.min(2, window.devicePixelRatio || 1),
            s = Math.max(3, t / r);
          ((e.width = Math.round(t * n)),
            (e.height = Math.round(1.75 * s * 17 * n)),
            (e.style.height = `${Math.round(1.75 * s * 17)}px`),
            (h = getComputedStyle(e).color || h),
            (d = s * n));
        };
      u();
      let f = (n) => {
          l = 0;
          let r = o ? Math.min(0.1, (n - o) / 1e3) : 0;
          ((o = n),
            (i += (p.current - i) * Math.min(1, 2.5 * r)),
            a || (s += 2.6 * r * i),
            t.clearRect(0, 0, e.width, e.height),
            Console.drawGrid(t, Console.makeGrid(17, s), 0, 0, d, h),
            c && !a && (l = requestAnimationFrame(f)));
        },
        m = new ResizeObserver(() => {
          (u(), l || (l = requestAnimationFrame(f)));
        });
      m.observe(e);
      let x = new IntersectionObserver(([e]) => {
        ((c = e.isIntersecting), (o = 0), c && !l && (l = requestAnimationFrame(f)));
      });
      return (
        x.observe(e),
        (l = requestAnimationFrame(f)),
        () => {
          (cancelAnimationFrame(l), m.disconnect(), x.disconnect());
        }
      );
    }, [a]),
    (
      <div className="hp-tm">
        <div
          className="hp-tm-win"
          role="img"
          aria-label={`Example of ${el}. Illustration of a fine-tuning run and its final adapter.`}
        >
          <div className="hp-tm-bar-top" aria-hidden="true">
            <span className="hp-tm-title">{"~/train"}</span>
            <span className="hp-tm-where">{"hp"}</span>
          </div>
          <div className="hp-tm-mon" aria-hidden="true">
            <canvas ref={n} className="hp-tm-gpu" />
            <p className="hp-tm-gpu-line">
              <span>{u}</span>
              <span className={d ? "hp-tm-num" : "hp-tm-hot"}>{f}</span>
            </p>
          </div>
          <div className="hp-tm-log" aria-hidden="true">
            <p className="hp-tm-line is-cmd">
              <span className="hp-tm-ps">{"$"}</span> <span className="hp-tm-bin">{m.slice(0, 5)}</span>
              {m.slice(5)}
              {i < eo[0].v && <span className="hp-tm-cursor" />}
            </p>
            {x.map((e) => (
              <p key={e.text} className={`hp-tm-line is-${e.kind}`}>
                {e.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    )
  );
}
let ed = [
    {
      id: "spot",
      name: "Review a run",
      title: Content.compute.spot.title,
      body: Content.compute.spot.body,
      Figure: Clouds.SpotTable,
    },
    {
      id: "clouds",
      name: "Execution providers",
      title: Content.compute.capacity.title,
      body: Content.compute.capacity.body,
      Figure: Clouds.ProviderGrid,
    },
    {
      id: "run",
      name: "What you can run",
      title: Content.compute.support.title,
      body: Content.compute.support.body,
      Figure: Clouds.MachineTable,
    },
    {
      id: "byoc",
      name: "Compute options",
      title: Content.compute.byoc.title,
      body: Content.compute.byoc.body,
      Figure: Clouds.OwnCloud,
    },
  ],
  eu = [
    {
      k: "GPUs",
      v: "Configured runtime",
    },
    {
      k: "Runs",
      v: "Supervised fine-tuning",
    },
    {
      k: "Price",
      v: "Prepaid workspace credit",
    },
  ],
  ef = {
    spot: "M-30,-30 H30 V30 H-30 Z M-10,-10 H10 V10 H-10 Z M-14,-30 V-46 M14,-30 V-46 M-14,30 V46 M14,30 V46 M-30,-14 H-46 M-30,14 H-46 M30,-14 H46 M30,14 H46",
    clouds:
      "M44,0 A44,44 0 1 1 -44,0 A44,44 0 1 1 44,0 M-44,0 H44 M0,-44 C-26,-24 -26,24 0,44 M0,-44 C26,-24 26,24 0,44",
    run: "M-42,-30 L-12,0 L-42,30 M4,32 H44",
    byoc: "M-30,28 H30 A18,18 0 0 0 28,-8 A24.5,24.5 0 0 0 -20,-10 A19,19 0 0 0 -30,28 Z",
  };
function JobTabIcon({ id: e }) {
  return (
    <svg viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">
      <path d={ef[e]} />
    </svg>
  );
}
function JobsSection() {
  let e = React.useRef(null),
    t = React.useRef([]),
    n = Hooks.useReducedMotion(),
    a = Hooks.useBookingLink(),
    [i, c] = React.useState(0),
    [h, d] = React.useState(0),
    [u, f] = React.useState(false),
    [m, x] = React.useState(false),
    [p, A] = React.useState(true),
    [b, w] = React.useState(false);
  React.useEffect(() => {
    let t = e.current;
    if (!t) return;
    let n = new IntersectionObserver(
      ([e]) => {
        (f(e.isIntersecting), e.isIntersecting && x(true));
      },
      {
        threshold: 0.45,
      },
    );
    return (n.observe(t), () => n.disconnect());
  }, []);
  let j = (e, t) => {
      (c(e), d((e) => e + 1), t && A(false));
    },
    v = p && !n;
  return (
    <section
      className={`hp-wt${v ? " is-auto" : ""}${v && m && u && !b ? " is-live" : ""}`}
      aria-labelledby="hp-jobs-h"
    >
      <ProductHeader
        product="jobs"
        id="hp-jobs-h"
        title={Content.compute.jobs.sub}
        lead={Content.compute.jobs.lead}
        specs={eu}
        primary={a}
        docs={{
          label: Content.compute.hero.secondary,
          href: Content.links.docs,
        }}
      />
      <div className="hp-wt-term" ref={e} data-reveal={true}>
        <GpuMeter part={i} play={m ? `${i}.${h}` : null} />
      </div>
      <div
        className="hp-wt-tabs"
        role="tablist"
        aria-label="One job's run, in four parts"
        onKeyDown={(e) => {
          let n = ed.length,
            r =
              "ArrowRight" === e.key
                ? (i + 1) % n
                : "ArrowLeft" === e.key
                  ? (i + n - 1) % n
                  : "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? n - 1
                      : -1;
          r < 0 || (e.preventDefault(), j(r, true), t.current[r]?.focus());
        }}
        onPointerEnter={() => w(true)}
        onPointerLeave={() => w(false)}
        onFocus={() => w(true)}
        onBlur={() => w(false)}
        data-reveal={true}
      >
        {ed.map((e, n) => (
          <button
            key={e.id}
            ref={(e) => {
              t.current[n] = e;
            }}
            type="button"
            role="tab"
            id={`hp-wt-tab-${e.id}`}
            aria-selected={n === i}
            aria-controls={`hp-wt-panel-${e.id}`}
            tabIndex={n === i ? 0 : -1}
            className={`hp-wt-tab${n === i ? " is-on" : n < i ? " is-past" : ""}`}
            onClick={() => j(n, true)}
          >
            <span
              className="hp-wt-bar"
              aria-hidden="true"
              onAnimationEnd={() => {
                v && n === i && j((i + 1) % ed.length, false);
              }}
            />
            <span className="hp-wt-icon">
              <JobTabIcon id={e.id} />
            </span>
            <span className="hp-wt-name">{e.name}</span>
          </button>
        ))}
      </div>
      <div className="hp-wt-panels" data-reveal={true}>
        {ed.map(({ id: e, title: t, body: n, Figure: s }, a) => (
          <div
            key={e}
            role="tabpanel"
            id={`hp-wt-panel-${e}`}
            aria-labelledby={`hp-wt-tab-${e}`}
            className={`hp-wt-panel${a === i ? " is-on" : ""}`}
            inert={a !== i}
          >
            <h3 className="hp-h2 hp-wt-h2" id={`hp-wt-h-${e}`}>
              {t}
            </h3>
            <p className="hp-wt-body">{n}</p>
            {JSX.jsx(s, {})}
          </div>
        ))}
      </div>
    </section>
  );
}
let eA = [
    "                                      1111112",
    "                                   1111111111111",
    "                                 11111111111111111",
    "                                1111111111111111111",
    "                              11111111111111111111212",
    "                             1111111111111111111111112",
    "                             1111111111111111111112122",
    "                            111111111111111111111112121",
    "                           11111111111111111112121212222",
    "                 11111111  11111111111111111111112121223",
    "               111111111111111111111111121212121212122323",
    "             11111111111111111111111111111111212121212233",
    "            11111111111111111111111121212121212122223232323",
    "           11111111111111111111111111112121212121212232322122323233",
    "          111111111111111111112121212121212122222232323222223232323344",
    "          1111111111111111111111121212121212121222232323122222232323344",
    "         1111111111111111121212121212122222222323232323222223232323343435",
    "         11111111111111111121212121212122222222323232322221222232323343445",
    "        111111111111112121212221212222323232323232333332323232323343434455",
    "      111111111111111111121212121212222223232323232323222222232323343434454",
    "    11111111111121212121212222212232323232323233333232323232323333434444546",
    "   1111111111111111212121212221212232323232323233322232222232323333434444545",
    "   1111111112121212121212232322122323232333333433232323232323333434344545455",
    "  11111111111112121212122223221212232323233333232323232323232333343444454556",
    "  21111121212121212222223232322232323333434342323232323232333343434454545566",
    " 111111111121212121222222323222223232333343323232323232323233334344445454556",
    " 111212121212222323232323232323232323343433232323233333333434343445454556566",
    " 211111212121222222322222223222323232333332323232323333333343434444545455656",
    " 121212122223232323232223232323232334343433333333343434343434444545455656566",
    " 212121212222323232222222323232323333434333333333333343334343444454545565666",
    " 22122223232323232323232323333333343434343434343434343434344445454556565666",
    "  1212222323232323232323232333233334343434343434343434343444454545555656666",
    "  323232323233434232323333434343434344444343434343444444445454555565656666",
    "   22323232333343323232333343434343434444434343434344444444545455556566666",
    "   3434343434454544343444454545454545555545454545454555555656566666666666",
    "    3534343444454434343444454445454545555545454545455555555656566666666",
    "      4454545455 45454545454545454556565655555555565656565656666666666",
    "        465656     555555656555556565666665656565656666666666666666",
  ],
  eb = [0, 0.105, 0.23, 0.4, 0.59, 0.76, 1];
function ew(e, t, n, r) {
  let s = e.canvas.width,
    a = s / 100;
  function i(t, n, r, s, i) {
    let l = Math.round(a * t),
      o = Math.round(a * n);
    ((e.globalAlpha = i), e.fillRect(l, o, Math.round(a * (t + r)) - l, Math.round(a * (n + s)) - o));
  }
  for (let [n, r] of (e.clearRect(0, 0, s, e.canvas.height), (e.fillStyle = t), eA.entries()))
    for (let e = 0; e < r.length; e++) " " !== r[e] && i(11 + e, n, 1, 1, eb[Number(r[e])]);
  for (let [e, t] of [2, 5, 1, 4, 0, 3, 6].entries())
    for (let s = 0; s < 7; s++) {
      let a = (s - t + 7 * (r ? 1 + n : 2 - n)) % 7;
      i(25 + 8 * e, 40 + 2.65 * s, 1.05, 1.7, 0.13 + 0.58 * Math.max(0, 1 - Math.min(a, 7 - a) / 2));
    }
  let l = Console.makeGrid(s < 285 ? 15 : 21, n * Math.PI * 0.8),
    o = s / l.cols;
  Console.drawGrid(e, l, 0, 60 * a, o, t);
}
function FaqArtwork({ pulse: e, flow: t = "down" }) {
  let n = React.useRef(null),
    a = Hooks.useInView(n, {
      once: false,
      threshold: 0.1,
      rootMargin: "0px",
    }),
    i = Hooks.useReducedMotion(),
    l = "up" === t;
  return (
    React.useEffect(() => {
      let e = n.current,
        t = e?.getContext("2d");
      if (!t || !e || !a) return;
      let r = getComputedStyle(e).color,
        s = () => {
          ((e.width = Math.round(e.clientWidth * Math.min(devicePixelRatio, 2))),
            (e.height = Math.round((104 * e.width) / 100)),
            ew(t, r, 0, l));
        },
        o = new ResizeObserver(s);
      (o.observe(e), s());
      let c = 0,
        h = performance.now(),
        d = (e) => {
          let n = Math.min(1, Math.max(0, (e - h) / 1600));
          (ew(t, r, n * n * (3 - 2 * n), l), n < 1 && (c = requestAnimationFrame(d)));
        };
      return (
        i || (c = requestAnimationFrame(d)),
        () => {
          (cancelAnimationFrame(c), o.disconnect());
        }
      );
    }, [a, i, e, l]),
    (<canvas className="hp-faq-art" aria-hidden="true" ref={n} />)
  );
}
function ExpandIcon() {
  return (
    <span className="hp-faq-plus" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}
async function ey(e) {
  let t = e.getAnimations({
    subtree: true,
  });
  if ((await Promise.allSettled(t.map((e) => e.finished)), !e.open || !e.isConnected)) return;
  let { top: n, bottom: r } = e.getBoundingClientRect();
  (n >= 80 && r <= window.innerHeight) ||
    e.scrollIntoView({
      block: n < 80 || r - n > window.innerHeight - 120 ? "start" : "nearest",
      behavior: "instant",
    });
}
function WhyHyperparameter({ headingId }) {
  const comparisonTitle = `${headingId}-comparison`;
  return (
    <section className="hypr-home-why" id={headingId} aria-labelledby={comparisonTitle}>
      <h2 className="hp-h2" id={comparisonTitle}>Why Hyperparameter over Claude or GPT?</h2>
      <p>Use a general model for open-ended work and test a specialist for a job your team does over and over. Hyperparameter brings the training, comparison, and app together.</p>
      <ul className="hypr-why-reasons" role="list">
        <li><h3><strong className="hp-key-point">Teach the task your way.</strong></h3><p>An investment firm can teach a model how its analysts compare two filings. Show it the figures to check, how to handle an unknown, and what a useful brief looks like.</p></li>
        <li><h3><strong className="hp-key-point">Measure what it costs to finish.</strong></h3><p>Count model calls, retries, and analyst time. If a smaller model produces a usable brief for less, the difference can add up with volume. Include the cost of preparing examples and training.</p><a href="/pricing#cost-of-work">Try a cost example</a></li>
        <li><h3><strong className="hp-key-point">Use a fair test.</strong></h3><p>Give the trained model and your current Claude or GPT workflow the same new filings. Check wrong figures, missed risks, and the time it takes a person to review the brief. Keep the option that meets your standard.</p></li>
        <li><h3><strong className="hp-key-point">Control who can put it to work.</strong></h3><p>Workspace roles and approvals govern paid runs and model releases. Review where files and requests go, then use the approved version in Studio or your own app.</p><a href="/enterprise#data-and-security">See data and access controls</a></li>
      </ul>
    </section>
  );
}
function Questions({ product: e = "jobs" }) {
  let [t, n] = React.useState(0),
    a = `hp-faq-h-${e}`;
  return (
    <section className="hp-faq" id={`${e}-questions`} aria-labelledby={a}>
      <div className="hp-faq-head" data-reveal={true}>
        <h2 className="hp-h2" id={a}>
          {Content.faq.title}
        </h2>
        <p className="hp-faq-more">
          {Content.faq.more.line}{" "}
          <Transition.SwitchLink href={Content.faq.more.href}>{Content.faq.more.cta}</Transition.SwitchLink>
        </p>
        <FaqArtwork pulse={t} flow={"sandboxes" === e ? "up" : "down"} />
      </div>
      <div className="hp-faq-list" data-reveal={true}>
        {Content.faq[e].items.map((t) => (
          <details
            key={t.q}
            className="hp-faq-item"
            name={`hp-faq-${e}`}
            onToggle={(e) => {
              e.currentTarget.open && (n((e) => e + 1), ey(e.currentTarget));
            }}
          >
            <summary>
              <span>{t.q}</span>
              <ExpandIcon />
            </summary>
            <div className="hp-faq-answer">
              <p>{t.a}</p>
              <div className="hp-faq-sources">
                <Layout.TextLink href={t.href}>{t.label}</Layout.TextLink>
                {t.related && <Layout.TextLink href={t.related.href}>{t.related.label}</Layout.TextLink>}
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
let eR = Content.solutions.items,
  productFromHash = (e) => eR.find((t) => `#${t.id}` === e)?.id ?? null,
  eL = () => () => {};
function eN(e) {
  let t = document.getElementById(e);
  return t
    ? Math.max(
        0,
        (function (e) {
          let t = 0;
          for (let n = e; n; n = n.offsetParent) t += n.offsetTop;
          return t;
        })(t) - (parseFloat(getComputedStyle(t).scrollMarginTop) || 0),
      )
    : null;
}
function eE(e, t) {
  let n = eN(e);
  null !== n &&
    window.scrollTo({
      top: n,
      behavior: t,
    });
}
let eX = 4 / 7,
  ek = [0, 0.5, 0.75],
  e$ = [0.3, 0.52, 0.76, 1];
function ProductTabs({ sandboxes: e, jobs: t }) {
  let n,
    a,
    i = Hooks.useReducedMotion(),
    l = React.useSyncExternalStore(
      eL,
      () => false,
      () => true,
    ),
    c = React.useRef(l),
    h = !l,
    [d, u] = React.useState("sandboxes"),
    [f, m] = React.useState(null),
    [x, p] = React.useState(null),
    A = React.useRef("sandboxes"),
    b = React.useRef(null),
    w = React.useRef([]),
    j = React.useRef(null),
    v = React.useRef(null),
    y = React.useRef(null),
    g = React.useRef([]),
    M =
      ((n = React.useRef(null)),
      (a = React.useRef(null)),
      React.useEffect(() => {
        a.current?.();
      }, [d]),
      React.useEffect(() => {
        let e = v.current,
          t = n.current;
        if (i || !e || !t || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        let r = null,
          s = 2,
          l = 3,
          o = 1,
          c = 1,
          h = [],
          d = new Uint8Array(0),
          u = 1,
          f = true,
          m = 0,
          x = 0,
          p = false,
          A = {
            x: 0,
            y: 0,
            on: false,
          },
          b = {
            x: 0,
            light: 0,
            k0: -1,
            k1: -1,
            was: -1,
            until: 0,
          },
          w = (n) => {
            let a, i, j;
            m = 0;
            let v = x ? Math.min(50, n - x) : 16.7;
            x = n;
            let g = (e) => 1 - Math.pow(1 - e, v / 16.7);
            f &&
              ((f = false),
              (r ??= t.getContext("2d")),
              (a = e.clientWidth),
              (i = e.clientHeight),
              (t.width = Math.round(a * (u = Math.min(2, window.devicePixelRatio || 1)))),
              (t.height = Math.round(i * u)),
              (p = false),
              (s = 2 * Math.max(2, Math.round(a / 2 / ((c = i / (l = 3)) * eX)))),
              (o = a / s),
              (d = new Uint8Array(s * l)),
              (j = getComputedStyle(e).getPropertyValue("--accent-rgb").trim() || "8 112 135"),
              (h = e$.map((e) => `rgb(${j} / ${e})`)));
            let M = e.getBoundingClientRect(),
              R = y.current?.getBoundingClientRect();
            ((b.k0 = R ? R.left - M.left : -1), (b.k1 = R ? R.right - M.left : -1));
            let B = n < b.until || (b.was >= 0 && Math.abs(b.k0 - b.was) > 0.25);
            b.was = b.k0;
            let L = A.x - M.left,
              N = A.y - M.top,
              E = A.on && L >= 0 && N >= 0 && L <= M.width && N <= M.height,
              X = +!!E;
            (E && (b.x = b.light < 0.01 ? L : b.x + (L - b.x) * g(0.28)),
              (b.light += (X - b.light) * g(X > b.light ? 0.2 : 0.075)),
              0.004 > Math.abs(X - b.light) && (b.light = X),
              (() => {
                if (!r || (p && r.clearRect(0, 0, t.width, t.height), (p = false), b.light < 0.002)) return;
                let e = 8 * o,
                  n = 1 - b.light;
                for (let t = 0; t < l; t++) {
                  let r = ek[l - 1 - t] ?? 1;
                  for (let a = 0; a < s; a++) {
                    let i = (a + 0.5) * o,
                      l = Math.abs(i - b.x) / e + r + n;
                    d[t * s + a] = l >= 1 || (i >= b.k0 && i <= b.k1) ? 0 : 4 - Math.floor(4 * l);
                  }
                }
                for (let e = 1; e <= 4; e++) {
                  r.beginPath();
                  let t = false;
                  for (let n = 0; n < l; n++) {
                    let a = Math.round(n * c * u),
                      i = Math.round((n + 1) * c * u);
                    for (let l = 0; l < s; l++) {
                      if (d[n * s + l] !== e) continue;
                      let c = Math.round(l * o * u);
                      (r.rect(c, a, Math.round((l + 1) * o * u) - c, i - a), (t = true));
                    }
                  }
                  t && ((r.fillStyle = h[e - 1]), r.fill(), (p = true));
                }
              })(),
              (E && Math.abs(L - b.x) > 0.25) || b.light !== X || (B && b.light > 0)
                ? (m = requestAnimationFrame(w))
                : ((x = 0), (b.was = -1), E || ((t.width = 0), (t.height = 0), (p = false), (f = true))));
          },
          j = () => {
            m || (m = requestAnimationFrame(w));
          };
        a.current = () => {
          b.light <= 0 || ((b.until = performance.now() + 700), j());
        };
        let g = () => j(),
          M = (e) => {
            "mouse" === e.pointerType &&
              ((A.x = e.clientX),
              (A.y = e.clientY),
              A.on ||
                window.addEventListener("scroll", g, {
                  passive: true,
                }),
              (A.on = true),
              j());
          },
          R = () => {
            A.on && ((A.on = false), window.removeEventListener("scroll", g), j());
          },
          B = (e) => {
            "mouse" === e.pointerType && R();
          },
          L = new ResizeObserver(() => {
            ((f = true), b.light > 0 && j());
          });
        return (
          L.observe(e),
          e.addEventListener("pointermove", M, {
            passive: true,
          }),
          e.addEventListener("pointerleave", B, {
            passive: true,
          }),
          window.addEventListener("blur", R),
          () => {
            (L.disconnect(),
              e.removeEventListener("pointermove", M),
              e.removeEventListener("pointerleave", B),
              window.removeEventListener("blur", R),
              window.removeEventListener("scroll", g),
              cancelAnimationFrame(m),
              (a.current = null),
              r?.clearRect(0, 0, t.width, t.height));
          }
        );
      }, [v, y, i]),
      n),
    R = React.useCallback((e, { fade: t, rise: n, hold: r }) => {
      let s = A.current;
      e !== s &&
        ((A.current = e),
        (b.current = r ? (v.current?.getBoundingClientRect().top ?? null) : null),
        w.current.forEach((e) => window.clearTimeout(e)),
        (w.current = []),
        u(e),
        m(t ? s : null),
        p(n ? e : null),
        t && w.current.push(window.setTimeout(() => m(null), 240)),
        n && w.current.push(window.setTimeout(() => p(null), 760)));
    }, []);
  (React.useLayoutEffect(() => {
    let e = productFromHash(window.location.hash);
    if (!e) return;
    R(e, {
      fade: false,
      rise: c.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      hold: false,
    });
    let t = performance.getEntriesByType?.("navigation")[0];
    if (c.current && t && "navigate" !== t.type) return;
    let n = false,
      r = () => {
        n = true;
      },
      s = {
        passive: true,
        once: true,
      };
    (window.addEventListener("wheel", r, s),
      window.addEventListener("touchstart", r, s),
      window.addEventListener("keydown", r, s));
    let a = () => {
        n || eE(e, "instant");
      },
      i = requestAnimationFrame(() => {
        (a(), (i = requestAnimationFrame(a)));
      });
    document.fonts?.ready.then(a, () => {});
    let l = window.setTimeout(a, 700);
    return () => {
      (cancelAnimationFrame(i),
        window.clearTimeout(l),
        (n = true),
        window.removeEventListener("wheel", r),
        window.removeEventListener("touchstart", r),
        window.removeEventListener("keydown", r));
    };
  }, [R]),
    React.useEffect(() => {
      let e = () => {
          let e = productFromHash(window.location.hash);
          if (!e) {
            "" === window.location.hash &&
              R("sandboxes", {
                fade: !i,
                rise: !i,
                hold: true,
              });
            return;
          }
          if (!window.history.state?.__NA)
            try {
              window.history.replaceState(null, "", window.location.href);
            } catch {}
          (R(e, {
            fade: !i,
            rise: !i,
            hold: false,
          }),
            i
              ? ((j.current = null), eE(e, "instant"))
              : ((j.current = {
                  id: e,
                  until: performance.now() + 2e3,
                }),
                eE(e, "smooth"),
                t.forEach((e) => window.clearTimeout(e)),
                (t = [450, 900, 1500].map((e) => window.setTimeout(n, e)))));
        },
        t = [],
        n = () => {
          let e = j.current;
          if (!e || performance.now() > e.until) return;
          let t = eN(e.id);
          null !== t && Math.abs(window.scrollY - t) > 1 && eE(e.id, "smooth");
        },
        r = () => {
          j.current = null;
        };
      return (
        window.addEventListener("hashchange", e),
        Scroll.trigger.addEventListener("refresh", n),
        window.addEventListener("wheel", r, {
          passive: true,
        }),
        window.addEventListener("touchstart", r, {
          passive: true,
        }),
        window.addEventListener("keydown", r),
        () => {
          (t.forEach((e) => window.clearTimeout(e)),
            window.removeEventListener("hashchange", e),
            Scroll.trigger.removeEventListener("refresh", n),
            window.removeEventListener("wheel", r),
            window.removeEventListener("touchstart", r),
            window.removeEventListener("keydown", r));
        }
      );
    }, [R, i]),
    React.useLayoutEffect(() => {
      let e = b.current;
      if (((b.current = null), null === e)) return;
      let t = v.current?.getBoundingClientRect().top;
      (void 0 !== t &&
        Math.abs(t - e) > 0.5 &&
        window.scrollBy({
          top: t - e,
          behavior: "instant",
        }),
        Scroll.trigger.refresh());
    }, [d]),
    React.useEffect(() => () => w.current.forEach((e) => window.clearTimeout(e)), []));
  let B = (e) => {
      if (
        (R(e, {
          fade: !i,
          rise: !i,
          hold: true,
        }),
        window.location.hash !== `#${e}`)
      )
        try {
          window.history.replaceState(window.history.state, "", `#${e}`);
        } catch {}
    },
    L = {
      sandboxes: e,
      jobs: t,
    };
  return (
    <div className={`hp-pt${h ? " is-ready" : ""}`} data-on={d}>
      <div className="hp-pt-head">
        <div className="hp-pt-row">
          <div
            className="hp-pt-switch"
            role="tablist"
            aria-label="Hyperparameter workflows"
            ref={v}
            onKeyDown={(e) => {
              let t = eR.findIndex((e) => e.id === d),
                n = eR.length,
                r =
                  "ArrowRight" === e.key || "ArrowDown" === e.key
                    ? (t + 1) % n
                    : "ArrowLeft" === e.key || "ArrowUp" === e.key
                      ? (t + n - 1) % n
                      : "Home" === e.key
                        ? 0
                        : "End" === e.key
                          ? n - 1
                          : -1;
              r < 0 || (e.preventDefault(), B(eR[r].id), g.current[r]?.focus());
            }}
          >
            <span className="hp-pt-track" aria-hidden="true" />
            <canvas className="hp-pt-cells" ref={M} aria-hidden="true" />
            <span className="hp-pt-thumb" ref={y} aria-hidden="true" />
            {eR.map((e, t) => (
              <button
                key={e.id}
                ref={(e) => {
                  g.current[t] = e;
                }}
                type="button"
                role="tab"
                id={e.id}
                className={`hp-pt-tab is-${e.id}`}
                aria-selected={e.id === d}
                aria-controls={`hp-pt-panel-${e.id}`}
                tabIndex={e.id === d ? 0 : -1}
                onClick={() => B(e.id)}
              >
                <span className="hp-pt-name">{e.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={`hp-pt-panels${f ? " is-swapping" : ""}`}>
        {eR.map((e) => (
          <div
            key={e.id}
            role="tabpanel"
            id={`hp-pt-panel-${e.id}`}
            aria-labelledby={e.id}
            className={`hp-pt-panel is-${e.id}${f === e.id ? " is-leaving" : ""}${x === e.id ? " is-entering" : ""}`}
            hidden={e.id !== d && e.id !== f}
            inert={e.id === f}
          >
            {L[e.id]}
          </div>
        ))}
      </div>
    </div>
  );
}
let manualCopyMessage = "Selected. Press ⌘C or Ctrl+C to copy the project brief.",
  eT = [
    {
      by: "agent",
      text: "open a training project",
    },
    {
      by: "you",
      text: "add your training data",
    },
    {
      by: "you",
      text: "review the training plan",
    },
    {
      by: "you",
      text: "approve the training run",
    },
  ],
  eH = [0.1, 0.18, 0.3],
  eP = [0.18, 0.3, 0.52],
  eq = [1, 1, 0.76, 0.76, 0.76, 0.52, 0.52, 0.52, 0.3, 0.3, 0.3, 0.3];
function frameSegments(e, t) {
  let n = Math.max(1, Math.round((t + 1) / 10)),
    r = (t - (n - 1)) / n;
  return Array.from(
    {
      length: n,
    },
    (t, n) => ({
      at: e + n * (r + 1),
      len: r,
    }),
  );
}
let eI = {
  burst: () => {},
};
function selectPrompt(e) {
  let t = e && window.getSelection();
  if (!e || !t) return false;
  let n = document.createRange();
  return (n.selectNodeContents(e), t.removeAllRanges(), t.addRange(n), true);
}
function SetupPrompt() {
  let e,
    t,
    n,
    a,
    i,
    c,
    h = Hooks.useReducedMotion(),
    [d, u] = Hooks.useCopy(2600),
    [f, m] = React.useState(""),
    [x, p] = React.useState(false),
    A = React.useRef(null),
    b = React.useRef(null),
    w = React.useRef(null),
    j = React.useRef(false),
    v = React.useRef(0),
    y = React.useId(),
    g = React.useId(),
    {
      stage: M,
      body: R,
      frame: B,
      shade: L,
      gloss: N,
      light: E,
    } = ((e = React.useRef(null)),
    (t = React.useRef(null)),
    (n = React.useRef(null)),
    (a = React.useRef(null)),
    (i = React.useRef(null)),
    (c = React.useRef(eI)),
    React.useEffect(() => {
      let r = e.current,
        s = t.current,
        l = n.current,
        o = a.current,
        d = i.current,
        u = l?.getContext("2d");
      if (!r || !s || !l || !o || !d || !u) return;
      let f = !h && window.matchMedia("(hover: hover) and (pointer: fine)").matches,
        m = getComputedStyle(s).getPropertyValue("--accent").trim() || "#087087",
        x = f ? eH : eP,
        p = [],
        A = new Float32Array(0),
        b = 1,
        w = [],
        j = 0,
        v = 0,
        y = false,
        g = {
          x: 0,
          y: 0,
          on: false,
        },
        M = {
          lx: 0,
          ly: 0,
          light: 0,
          tx: 0,
          ty: 0,
          vx: 0,
          vy: 0,
          lift: 0,
        },
        R = {
          x: 0,
          y: 0,
          w: 0,
          h: 0,
        },
        B = (e) => {
          ((R.x = e.left + window.scrollX),
            (R.y = e.top + window.scrollY),
            (R.w = e.width),
            (R.h = e.height));
        },
        L = (e) => {
          (u.setTransform(1, 0, 0, 1, 0, 0), u.clearRect(0, 0, l.width, l.height), (u.fillStyle = m));
          let t = p.length,
            n = A.slice();
          if (M.light > 0.002) {
            let e = 1 / 10368;
            for (let r = 0; r < t; r++) {
              let t = p[r],
                s = t.x + t.w / 2 - M.lx,
                a = t.y + t.h / 2 - M.ly;
              n[r] += (1 - n[r]) * M.light * Math.exp(-(s * s + a * a) * e);
            }
          }
          w = w.filter((r) => {
            let s = Math.floor((e - r.t0) / 9);
            if (s > r.cells + eq.length) return false;
            for (let e = 0; e < eq.length; e++) {
              let a = s - e;
              if (a < 0 || a > r.cells) continue;
              let i = (((r.from + r.dir * a) % t) + t) % t;
              n[i] = Math.max(n[i], eq[e]);
            }
            return true;
          });
          for (let e = 0; e < t; e++) {
            let t = p[e],
              r = Math.round(t.x * b),
              s = Math.round(t.y * b);
            ((u.globalAlpha = n[e]),
              u.fillRect(r, s, Math.round((t.x + t.w) * b) - r, Math.round((t.y + t.h) * b) - s));
          }
          u.globalAlpha = 1;
        },
        N = (e) => {
          j = 0;
          let t = v ? Math.min(50, e - v) : 16.7;
          v = e;
          let n = (e) => 1 - Math.pow(1 - e, t / 16.7),
            a = r.getBoundingClientRect();
          B(a);
          let i = g.x - a.left,
            l = g.y - a.top,
            c = Math.hypot(Math.max(0, -i, i - a.width), Math.max(0, -l, l - a.height)),
            h = f && g.on ? Math.max(0, 1 - c / 120) : 0,
            u = f && g.on && 0 === c ? 1 : 0;
          (h > 0 &&
            (M.light < 0.01
              ? ((M.lx = i), (M.ly = l))
              : ((M.lx += (i - M.lx) * n(0.3)), (M.ly += (l - M.ly) * n(0.3)))),
            (M.light += (h - M.light) * n(h > M.light ? 0.22 : 0.07)),
            0.004 > Math.abs(h - M.light) && (M.light = h));
          let m = u ? Math.max(-1, Math.min(1, (i / a.width) * 2 - 1)) : 0,
            x = u ? Math.max(-1, Math.min(1, (l / a.height) * 2 - 1)) : 0;
          ((M.vx = (M.vx + (m - M.tx) * 0.075) * 0.78),
            (M.vy = (M.vy + (x - M.ty) * 0.075) * 0.78),
            (M.tx += M.vx),
            (M.ty += M.vy));
          let p = Math.abs(m - M.tx) + Math.abs(x - M.ty) + Math.abs(M.vx) + Math.abs(M.vy) > 0.002;
          (p || ((M.tx = m), (M.ty = x), (M.vx = 0), (M.vy = 0)),
            (M.lift += (u - M.lift) * n(0.14)),
            0.004 > Math.abs(u - M.lift) && (M.lift = u));
          let A = h > 0 && Math.abs(i - M.lx) + Math.abs(l - M.ly) > 0.5,
            b = !p && 0 === M.tx && 0 === M.ty && 0 === M.lift;
          ((s.style.transform = b
            ? ""
            : `perspective(1100px) translateZ(${(10 * M.lift).toFixed(2)}px) rotateX(${(-(6 * M.ty)).toFixed(3)}deg) rotateY(${(2.4 * M.tx).toFixed(3)}deg)`),
            (s.style.willChange = b ? "" : "transform"),
            (o.style.transform = `translate3d(${(-(10 * M.tx)).toFixed(2)}px, ${(8 + 5 * M.lift - 6 * M.ty).toFixed(2)}px, 0) scale(${(1 + 0.03 * M.lift).toFixed(4)})`),
            (o.style.opacity = (0.3 + 0.7 * M.lift).toFixed(3)),
            (d.style.transform = `translate3d(${(M.lx - 5 - 170).toFixed(1)}px, ${(M.ly - 5 - 170).toFixed(1)}px, 0)`),
            (d.style.opacity = (0.85 * M.lift).toFixed(3)),
            L(e),
            p || A || M.light !== h || M.lift !== u || w.length ? (j = requestAnimationFrame(N)) : (v = 0));
        },
        E = () => {
          j || (j = requestAnimationFrame(N));
        },
        X = () => {
          if (j || M.light > 0 || M.lift > 0 || 0 !== M.tx || 0 !== M.ty) return E();
          let e = g.x + window.scrollX,
            t = g.y + window.scrollY;
          168 > Math.hypot(Math.max(0, R.x - e, e - R.x - R.w), Math.max(0, R.y - t, t - R.y - R.h)) && E();
        },
        k = (e) => {
          "mouse" === e.pointerType && ((g.x = e.clientX), (g.y = e.clientY), (g.on = true), X());
        },
        $ = () => {
          g.on && X();
        },
        F = (e) => {
          e.relatedTarget || ((g.on = false), E());
        },
        C = () => {
          ((g.on = false), E());
        },
        S = (e) => {
          e !== y &&
            ((y = e),
            e
              ? (document.addEventListener("pointermove", k, {
                  passive: true,
                }),
                document.addEventListener("pointerout", F, {
                  passive: true,
                }),
                window.addEventListener("scroll", $, {
                  passive: true,
                }),
                window.addEventListener("blur", C))
              : (document.removeEventListener("pointermove", k),
                document.removeEventListener("pointerout", F),
                window.removeEventListener("scroll", $),
                window.removeEventListener("blur", C)));
        },
        T = (e) => {
          if ("mouse" === e.pointerType) return;
          let t = r.getBoundingClientRect();
          ((M.lx = e.clientX - t.left), (M.ly = e.clientY - t.top), (M.light = 1), E());
        },
        H = () => {
          let e,
            t,
            n = s.offsetWidth + 10,
            a = s.offsetHeight + 10;
          ((l.width = Math.round(n * (b = Math.min(2, window.devicePixelRatio || 1)))),
            (l.height = Math.round(a * b)),
            (e = frameSegments(6, n - 10 - 2)),
            (t = frameSegments(6, a - 10 - 2)),
            (p = [
              {
                x: 0,
                y: 0,
                w: 5,
                h: 5,
              },
              ...e.map((e) => ({
                x: e.at,
                y: 0,
                w: e.len,
                h: 5,
              })),
              {
                x: n - 5,
                y: 0,
                w: 5,
                h: 5,
              },
              ...t.map((e) => ({
                x: n - 5,
                y: e.at,
                w: 5,
                h: e.len,
              })),
              {
                x: n - 5,
                y: a - 5,
                w: 5,
                h: 5,
              },
              ...[...e].reverse().map((e) => ({
                x: e.at,
                y: a - 5,
                w: e.len,
                h: 5,
              })),
              {
                x: 0,
                y: a - 5,
                w: 5,
                h: 5,
              },
              ...[...t].reverse().map((e) => ({
                x: 0,
                y: e.at,
                w: 5,
                h: e.len,
              })),
            ]),
            (A = Float32Array.from(p, (e) => {
              let t;
              return (t = (e.x + e.w / 2) / n / 2 + (e.y + e.h / 2) / a / 2) < 0.5
                ? x[0]
                : t < 0.78
                  ? x[1]
                  : x[2];
            })),
            B(r.getBoundingClientRect()),
            L(performance.now()));
        },
        P = new ResizeObserver(H);
      P.observe(s);
      let q = new IntersectionObserver(([e]) => {
        (B(e.boundingClientRect),
          f && S(e.isIntersecting),
          !e.isIntersecting && g.on && ((g.on = false), E()));
      });
      return (
        q.observe(r),
        h ||
          (r.addEventListener("pointerdown", T, {
            passive: true,
          }),
          (c.current = {
            burst: (e) => {
              let t = p.length,
                n = 0,
                r = 1 / 0;
              p.forEach((t, s) => {
                if (t.x < l.width / b - 5 - 0.5) return;
                let a = Math.abs(t.y + t.h / 2 - (e + 5));
                a < r && ((r = a), (n = s));
              });
              let s = performance.now();
              ((w = [
                {
                  from: n,
                  dir: 1,
                  t0: s,
                  cells: Math.ceil(t / 2),
                },
                {
                  from: n,
                  dir: -1,
                  t0: s,
                  cells: Math.floor(t / 2),
                },
              ]),
                E());
            },
          })),
        H(),
        (l.dataset.on = ""),
        () => {
          (P.disconnect(),
            q.disconnect(),
            S(false),
            r.removeEventListener("pointerdown", T),
            cancelAnimationFrame(j),
            (c.current = eI),
            (s.style.transform = ""),
            (s.style.willChange = ""),
            (o.style.transform = ""),
            (o.style.opacity = ""),
            (d.style.transform = ""),
            (d.style.opacity = ""));
        }
      );
    }, [h]),
    {
      stage: e,
      body: t,
      frame: n,
      shade: a,
      gloss: i,
      light: c,
    });
  (React.useEffect(() => {
    j.current = d;
  }, [d]),
    React.useEffect(() => () => window.clearTimeout(v.current), []),
    React.useEffect(() => {
      if ("copied" !== f) return;
      let e = window.setTimeout(() => m(""), 2600);
      return () => window.clearTimeout(e);
    }, [f]));
  let X = () => {
      let e =
        selectPrompt(w.current) &&
        (function () {
          try {
            return document.execCommand("copy");
          } catch {
            return false;
          }
        })();
      (e || selectPrompt(w.current), m(e ? "copied" : "selected"));
    },
    k = () => {
      (p(true), m(""));
      let e = b.current;
      (e && E.current.burst(e.offsetTop + e.offsetHeight / 2 + (A.current?.offsetTop ?? 0)),
      window.clearTimeout(v.current),
      window.isSecureContext && navigator.clipboard?.writeText)
        ? ((j.current = false),
          u(Content.agentSetup.line),
          (v.current = window.setTimeout(() => {
            j.current || X();
          }, 700)))
        : X();
    },
    $ = d || "copied" === f,
    F = "selected" === f ? manualCopyMessage : Content.agentSetup.setup.next;
  return (
    <div className={`sp${x ? " is-open" : ""}${$ ? " is-copied" : ""}`} role="group" aria-labelledby={y}>
      <p className="sp-title" id={y}>
        <Icons.Icon name="agent" size={16} />
        {Content.agentSetup.setup.title}
      </p>
      <div className="sp-stage" ref={M}>
        <div className="sp-shade" ref={L} aria-hidden="true" />
        <div className="sp-key" ref={R}>
          <canvas className="sp-frame" ref={B} aria-hidden="true" />
          <div className="sp-gloss" aria-hidden="true">
            <i ref={N} />
          </div>
          <div
            className="sp-bar"
            ref={A}
            onClick={(e) => {
              let t = window.getSelection();
              (t && !t.isCollapsed && e.currentTarget.contains(t.anchorNode)) || k();
            }}
          >
            <span className="sp-glyph" aria-hidden="true">
              {"›"}
            </span>
            <code className="sp-line" id={g}>
              <span className="sp-text" ref={w}>
                {Content.agentSetup.line}
              </span>
              <span className="sp-cover" aria-hidden="true" />
            </code>
            <button
              type="button"
              className="sp-copy"
              ref={b}
              aria-describedby={g}
              onClick={(e) => {
                (e.stopPropagation(), k());
              }}
            >
              <Icons.Icon name={$ ? "check" : "copy"} size={16} />
              <span>{$ ? Content.agentSetup.setup.copied : Content.agentSetup.setup.copy}</span>
            </button>
          </div>
          {x && (
            <div className="sp-term">
              <p className="sp-note" aria-hidden="true">
                {F}
              </p>
              <ol className="sp-steps" aria-label="What happens after you paste it">
                {eT.map((e, t) => (
                  <li
                    key={e.text}
                    className={`sp-step is-${e.by}`}
                    style={{
                      "--i": t,
                    }}
                  >
                    <Icons.Icon name={"agent" === e.by ? "check" : "arrow"} size={14} />
                    <span>{e.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
      <div className="sp-works">
        <span>{"Works with"}</span>
        <ul>
          {Content.agentSetup.works.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </div>
      <p className="hp-sr" role="status">
        {$ ? Content.agentSetup.setup.next : "selected" === f ? manualCopyMessage : ""}
      </p>
    </div>
  );
}
let ez = FaqContent.sandboxes.specs.map((e) => ({
    k: e.k,
    v: "GPUs" === e.k ? FaqContent.sandboxes.gpus : "Price" === e.k ? FaqContent.sandboxes.price.from : e.v,
  })),
  eG =
    "5,3 6,2 7,1 8,0 9,0 10,0 11,1 11,2 11,3 11,4 10,5 9,5 8,5 7,4 6,3 5,2 4,1 3,0 2,0 1,0 0,1 0,2 0,3 0,4 1,5 2,5 3,5 4,4".split(
      " ",
    ),
  featurePixels = {
    pause: {
      ink: ["##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##"],
      turn: () => 0,
    },
    never: {
      ink: [".###....###.", "#...#..#...#", "#....##....#", "#....##....#", "#...#..#...#", ".###....###."],
      turn: (e, t) => eG.indexOf(`${e},${t}`),
    },
    fork: {
      ink: ["#.....#", "#.....#", ".#...#.", "..#.#..", "...#...", "...#...", "...#..."],
      turn: (e, t) => 6 - t,
    },
    rewind: {
      ink: ["...2...2", "..32..32", ".#32.#32", "##32##32", ".#32.#32", "..32..32", "...2...2"],
      turn: (e) => 7 - e,
    },
  },
  eY = {
    1: 0.3,
    2: 0.52,
    3: 0.76,
  };
function FeatureIcon({ id: e }) {
  let { ink: t } = featurePixels[e],
    n = t[0].length,
    s = t.length;
  return (
    <span className="hp-sbxa-mark" aria-hidden="true">
      <svg
        className={`hp-sbxa-ico is-${e}`}
        viewBox={`0 0 ${n} ${s}`}
        style={{
          "--w": n,
          "--h": s,
        }}
        shapeRendering="crispEdges"
        focusable="false"
      >
        {(function (e) {
          let { ink: t, turn: n } = featurePixels[e],
            r = new Map();
          return (
            t.forEach((e, t) =>
              [...e].forEach((e, s) => {
                if ("." === e) return;
                let a = n(s, t),
                  i = `${a}${e}`,
                  l = r.get(i) ?? {
                    turn: a,
                    shade: eY[e],
                    d: "",
                  };
                ((l.d += `M${s} ${t}h1v1h-1z`), r.set(i, l));
              }),
            ),
            [...r.entries()]
          );
        })(e).map(([e, t]) => (
          <g
            key={e}
            style={{
              "--i": t.turn,
            }}
          >
            <path d={t.d} fillOpacity={t.shade} />
          </g>
        ))}
      </svg>
    </span>
  );
}
function FeatureCard({ feature: e }) {
  let t = React.useRef(null),
    n = Hooks.useInView(t, {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0,
    });
  return (
    <li ref={t} className={`hp-sbxa-feat${n ? " is-seen" : ""}`} data-reveal={true}>
      <FeatureIcon id={e.id} />
      <h3 className="hp-sbxa-title">{e.title}</h3>
      <p className="hp-sbxa-body">{e.body}</p>
      <p className="hp-sbxa-metric">{e.metric}</p>
    </li>
  );
}
function SandboxesSection() {
  let e = Hooks.useBookingLink();
  return (
    <section className="hp-sbxa" aria-labelledby="hp-sbxa-h">
      <ProductHeader
        product="sandboxes"
        id="hp-sbxa-h"
        title="Prepare your data and choose a base model"
        lead="Start with your task and examples. Review dataset quality and model tradeoffs before you approve training."
        specs={ez}
        primary={e}
        docs={{
          label: FaqContent.sandboxes.cta.secondary,
          href: FaqContent.sandboxes.cta.docs,
        }}
      />
      <ul className="hp-sbxa-feats">
        {FaqContent.sandboxes.features.map((e) => (
          <FeatureCard key={e.id} feature={e} />
        ))}
      </ul>
    </section>
  );
}
let sandboxFeatures = FaqContent.sandboxes.features,
  e1 = {
    pause: "M-13,-26 V26 M13,-26 V26",
    never: "M0,0 C16,-30 50,-30 50,0 C50,30 16,30 0,0 C-16,-30 -50,-30 -50,0 C-50,30 -16,30 0,0",
    fork: "M-46,0 H-10 M-10,0 C14,0 18,-30 46,-30 M-10,0 H46 M-10,0 C14,0 18,30 46,30",
    rewind: "M34,0 A34,34 0 1 1 0,-34 M-12,-46 L1,-34 L-12,-22 M0,-16 V0 H14",
  };
function SceneTabIcon({ id: e }) {
  return (
    <svg viewBox="-60 -60 120 120" aria-hidden="true" focusable="false">
      <path d={e1[e]} />
    </svg>
  );
}
function GpuPoster({ className }) {
  return (
    <svg className={className} viewBox="0 0 500 270" aria-hidden="true" focusable="false">
      <g transform="translate(250 130) rotate(-12) translate(-250 -130)">
        <path style={{ fill: "#10282f" }} d="M53 64 434 64 458 87 458 170 432 197 53 197Z" />
        <path style={{ fill: "#29454e" }} d="M53 64 434 64 447 80 432 179 53 179Z" />
        <path style={{ fill: "#b8cbd0" }} d="M39 51H53V203H39Z" />
        <path style={{ fill: "#d4a753" }} d="M112 179H229V194H112Z" />
        <path style={{ stroke: "#b8cbd0", strokeWidth: 3 }} d="M65 70H429 M65 173H429" />
        {[125, 244, 363].map(x => (
          <g key={x} transform={`translate(${x} 121)`}>
            <circle r="47" style={{ fill: "#17292e", stroke: "#a6bdc5", strokeWidth: 3 }} />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} transform={`rotate(${i * 45})`} style={{ fill: "#4b626c", stroke: "none" }}
                d="M8 -4Q20 -24 38 -19Q45 -12 39 0Q22 -10 8 5Z" />
            ))}
            <circle r="10" style={{ fill: "#b8cbd0", stroke: "none" }} />
          </g>
        ))}
        <path style={{ stroke: "#81e2ee", strokeWidth: 4 }} d="M418 92H435" />
      </g>
    </svg>
  );
}
function GpuHeaderArt() {
  return <GpuPoster className="hp-phd-canvas" />;
}
function SandboxShowcase() {
  let t = React.useRef(null),
    n = React.useRef(null),
    a = React.useRef(null),
    i = React.useRef([]),
    l = React.useRef([]),
    c = React.useRef(null),
    d = React.useRef(() => {}),
    u = React.useRef(false),
    [f, m] = React.useState(0),
    [x, p] = React.useState(false),
    [A, b] = React.useState("still"),
    w = Hooks.useReducedMotion(),
    j = Motion.useMediaQuery(Motion.desktop),
    v = React.useRef(0);
  (React.useEffect(() => {
    let e = t.current;
    if (!e || x) return;
    let n = new IntersectionObserver(
      ([e]) => {
        e.isIntersecting && (p(true), n.disconnect());
      },
      {
        rootMargin: "700px 0px",
      },
    );
    return (n.observe(e), () => n.disconnect());
  }, [x]),
    React.useEffect(() => {
      let r = t.current,
        s = n.current,
        l = a.current;
      if (!x || !r || !s || !l) return;
      let o = document.createElement("canvas");
      ((o.className = "hp-sbl-canvas"), s.prepend(o));
      let h = false,
        f = null,
        p = 0,
        A = false,
        j = 0,
        y = 0,
        g = 0,
        M = (e, t) => {
          let n = i.current[e];
          n && (n.style.transform = `scaleX(${t.toFixed(4)})`);
        },
        R = (e) => {
          if (((p = 0), !f || !A || document.hidden)) return;
          let t = j ? Math.min(0.05, (e - j) / 1e3) : 0;
          ((j = e),
            (y += 1),
            w ||
              (f.advance(t),
              (!f.software || y % 2 == 0) &&
                (f.draw(),
                M(f.feature(), f.progress()),
                (g = t > 0.03 && t < 0.4 ? g + 1 : 0) >= 24 && ((g = 0), f.degrade())),
              (p = requestAnimationFrame(R))));
        },
        B = () => {
          if (f) {
            if (w) return void f.draw();
            p || !A || document.hidden || ((j = 0), (p = requestAnimationFrame(R)));
          }
        };
      d.current = B;
      let L = () => {
          if (!f) return;
          let e = s.getBoundingClientRect();
          (f.resize(e.width, e.height, u.current), (w || !p) && f.draw());
        },
        N = new ResizeObserver(L),
        E = new IntersectionObserver(
          ([e]) => {
            (A = e.isIntersecting) ? B() : p && (cancelAnimationFrame(p), (p = 0));
          },
          {
            rootMargin: "80px 0px",
          },
        ),
        X = (e) => {
          (e.preventDefault(), b("failed"));
        };
      return (
        import("./GpuScene.js").then(
            ({ createGpuScene: e }) => {
              if (h) return;
              (f = e(o, {
                onFeature: (e) => {
                  ((v.current = e),
                    m(e),
                    i.current.forEach((t, n) => {
                      n !== e && M(n, 0);
                    }));
                },
                onFade: (e) => {
                  s.style.opacity = e.toFixed(3);
                },
              }))
                ? ((c.current = f),
                  w ? f.still(v.current) : f.jump(v.current),
                  L(),
                  N.observe(s),
                  E.observe(r),
                  document.addEventListener("visibilitychange", B),
                  o.addEventListener("webglcontextlost", X),
                  document.fonts?.ready.then(
                    () => {
                      !h && f && (w || !p) && f.draw();
                    },
                    () => {},
                  ),
                  b("ready"))
                : b("failed");
            },
            () => !h && b("failed"),
          ),
        () => {
          ((h = true),
            p && cancelAnimationFrame(p),
            (d.current = () => {}),
            N.disconnect(),
            E.disconnect(),
            document.removeEventListener("visibilitychange", B),
            o.removeEventListener("webglcontextlost", X),
            f?.dispose(),
            (c.current = null),
            o.remove(),
            r.style.removeProperty("--sbl-ground"),
            s.style.removeProperty("opacity"));
        }
      );
    }, [x, w]),
    React.useEffect(() => {
      u.current = j;
      let e = c.current,
        t = n.current;
      if (!e || !t) return;
      let r = t.getBoundingClientRect();
      (e.resize(r.width, r.height, j), w && e.draw());
    }, [j, w]));
  let y = (e) => {
      ((v.current = e),
        m(e),
        i.current.forEach((e) => {
          e && (e.style.transform = "scaleX(0)");
        }));
      let t = c.current;
      t && (w ? (t.still(e), t.draw()) : (t.jump(e), d.current()));
    },
    g = (e) => c.current?.hold(e),
    M = sandboxFeatures[f];
  return (
    <section ref={t} className={`hp-sbl is-${A}${w ? " is-reduced" : ""}`} aria-labelledby="hp-sbl-h">
      <div className="hp-sbl-stage">
        <GpuPoster className="hp-sbl-poster" />
        <div className="hp-sbl-gl" ref={n} aria-hidden="true">
          <div className="hp-sbl-hud" ref={a} />
        </div>
      </div>
      <div className="hp-sbl-panel">
        <div className="hp-sbl-head">
          <h2 className="hp-h2 hp-sbl-h2" id="hp-sbl-h">
            {SceneText.labels.heading}
          </h2>
        </div>
        <div
          className="hp-sbl-tabs"
          role="tablist"
          aria-label={SceneText.labels.tabsLabel}
          aria-orientation={j ? "vertical" : "horizontal"}
          onKeyDown={(e) => {
            let t = sandboxFeatures.length,
              n =
                "ArrowRight" === e.key || "ArrowDown" === e.key
                  ? (f + 1) % t
                  : "ArrowLeft" === e.key || "ArrowUp" === e.key
                    ? (f + t - 1) % t
                    : "Home" === e.key
                      ? 0
                      : "End" === e.key
                        ? t - 1
                        : -1;
            n < 0 || (e.preventDefault(), y(n), l.current[n]?.focus());
          }}
          onPointerEnter={() => g(true)}
          onPointerLeave={() => g(false)}
          onFocus={() => g(true)}
          onBlur={() => g(false)}
        >
          {sandboxFeatures.map((e, t) => (
            <button
              key={e.id}
              ref={(e) => {
                l.current[t] = e;
              }}
              type="button"
              role="tab"
              id={`hp-sbl-tab-${e.id}`}
              aria-selected={t === f}
              aria-controls="hp-sbl-panel"
              tabIndex={t === f ? 0 : -1}
              className={`hp-sbl-tab${t === f ? " is-on" : ""}`}
              onClick={() => y(t)}
            >
              <span
                className="hp-sbl-bar"
                aria-hidden="true"
                ref={(e) => {
                  i.current[t] = e;
                }}
              />
              <span className="hp-sbl-icon">
                <SceneTabIcon id={e.id} />
              </span>
              <span className="hp-sbl-title">{e.title.replace(/-/g, "‑")}</span>
            </button>
          ))}
        </div>
        <div
          className="hp-sbl-detail"
          role="tabpanel"
          id="hp-sbl-panel"
          aria-labelledby={`hp-sbl-tab-${M.id}`}
        >
          <p key={M.id} className="hp-sbl-body">
            {M.body}
          </p>
          <p className="hp-sbl-metric">{M.metric}</p>
        </div>
      </div>
    </section>
  );
}
Home = {
  default: function () {
    let reducedMotion = Hooks.useReducedMotion(),
      desktop = Motion.useMediaQuery(Motion.desktop),
      pageRef = React.useRef(null),
      fieldRef = React.useRef(null);
    return (
      Motion.useScrollReveals(pageRef, !reducedMotion),
      Motion.useScrollRefresh(pageRef),
      (
        <div className={`hp ${FontClasses.geist}`} ref={pageRef}>
          <Layout.Header page="compute" logo={false} />
          <main className="hp-main" id="content">
            <div className="hp-split is-mirror is-flowtop is-field hp-home-hero" ref={fieldRef}>
              {desktop && (
                <div className="hp-split-visual is-field">
                  <div className="hp-sticky">
                    <PixelField.FallingPixels track={fieldRef} drain={true} />
                  </div>
                </div>
              )}
              <section className="hp-hero is-clean" aria-labelledby="hp-h1">
                <div className="hp-hero-text">
                  <p className="hp-hero-lockup">
                    <Brand.Lockup size="1em" />
                    <span className="hp-sr">{"Hyperparameter"}</span>
                  </p>
                  <h1 className="hp-h1 is-tagline" id="hp-h1">
                    <Layout.TwoLines text={Content.compute.hero.headlines.hyperbolic} split={2} />
                  </h1>
                  <p className="hp-hero-sub">{Content.compute.hero.lead}</p>
                  <Layout.YcBadge />
                  <div className="hp-home-comparison"><Layout.Btn href="/comparison" tone="grey">See comparison</Layout.Btn></div>
                  <div className="hp-hero-setup">
                    <SetupPrompt />
                  </div>
                </div>
              </section>
            </div>
            <ProductTabs
              sandboxes={
                <JSX.Fragment>
                  <SandboxesSection />
                  <SandboxShowcase />
                  <ResearchResults id="public-model-results" />
                  <WhyHyperparameter headingId="hypr-home-why-heading" />
                  <Questions product="sandboxes" />
                </JSX.Fragment>
              }
              jobs={
                <JSX.Fragment>
                  <JobsSection />
                  <ResearchResults id="public-model-results-jobs" />
                  <WhyHyperparameter headingId="hypr-home-why-jobs-heading" />
                  <Questions product="jobs" />
                </JSX.Fragment>
              }
            />
            <Layout.Footer page="compute" />
            <div className="hp-band-wrap">
              <PixelField.FooterBand />
            </div>
          </main>
        </div>
      )
    );
  },
};

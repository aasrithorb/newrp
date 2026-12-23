import * as React from "react";
import { Pixels } from "./Brand.jsx";
import { Hooks } from "./Hooks.jsx";
export let Console, Terminal;
let t;
let n = {
    "░": 0.3,
    "▒": 0.52,
    "▓": 0.76,
  },
  i = {
    "─": "rl",
    "│": "ud",
    "┌": "rd",
    "┐": "dl",
    "└": "ur",
    "┘": "ul",
    "├": "urd",
    "┤": "udl",
    "┬": "rdl",
    "┴": "url",
    "┼": "urdl",
  };
class o {
  cols;
  height;
  rows;
  under;
  constructor(e, t) {
    ((this.cols = e),
      (this.height = t),
      (this.rows = Array.from(
        {
          length: t,
        },
        () => Array(e).fill(" "),
      )),
      (this.under = Array.from(
        {
          length: t,
        },
        () => Array(e).fill(" "),
      )));
  }
  set(e, t, l) {
    e >= 0 && t >= 0 && e < this.cols && t < this.height && (this.rows[t][e] = l);
  }
  fill(e, t, l, r, a) {
    for (let n = t; n <= r; n++) for (let t = e; t <= l; t++) this.set(t, n, a);
  }
  box(e, t, l, r) {
    for (let a = e + 1; a < l; a++) (this.set(a, t, "─"), this.set(a, r, "─"));
    for (let a = t + 1; a < r; a++) (this.set(e, a, "│"), this.set(l, a, "│"));
    (this.set(e, t, "┌"), this.set(l, t, "┐"), this.set(e, r, "└"), this.set(l, r, "┘"));
  }
  art() {
    return {
      cols: this.cols,
      rows: this.rows,
      under: this.under,
    };
  }
}
let s = ["░", "▒", "▓", "█"];
function h(e, t, l, r, n) {
  let i = 0.26 * r,
    o = r - 1.1 * Pixels.D;
  !(function (e, t, l, r, n) {
    let i = Math.ceil(r / Pixels.D) + 1,
      o = Math.ceil(r / Pixels.h) + 1;
    for (let r = Math.floor(l - o); r <= Math.ceil(l + o); r++)
      for (let o = Math.floor(t - i); o <= Math.ceil(t + i); o++) {
        let i = 0;
        for (let e = 0; e < 7; e++)
          for (let s = 0; s < 4; s++)
            i += n(
              (o - t) * Pixels.D + (s + 0.5) * 1.5 - Pixels.D / 2,
              (r - l) * Pixels.h + (e + 0.5) * 1.5 - Pixels.h / 2,
            );
        let h = Math.round((i / 28) * 4);
        h > 0 && e.set(o, r, s[h - 1]);
      }
  })(e, t, l, r + Pixels.D, (e, t) => {
    let l = Math.hypot(e, t);
    return l <= i
      ? 1
      : l > o
        ? 0
        : Math.max(
            +((((((Math.atan2(t, e) + (l / r) * 1.9 + n) * 5) / (2 * Math.PI)) % 1) + 1) % 1 < 0.46),
            0.3,
          );
  });
}
function u(e, t, l, r, o, s, h = 1) {
  let c = o / Pixels.D;
  e.fillStyle = s;
  let f = (t, a, n, i, o) => {
    if (o <= 0 || n <= 0 || i <= 0) return;
    e.globalAlpha = o * h;
    let s = Math.round(l + t * c),
      u = Math.round(r + a * c);
    e.fillRect(
      s,
      u,
      Math.max(1, Math.round(l + (t + n) * c) - s),
      Math.max(1, Math.round(r + (a + i) * c) - u),
    );
  };
  for (let e of [t.under, t.rows])
    e.forEach((e, t) =>
      e.forEach((e, l) => {
        if (" " === e) return;
        let r = l * Pixels.D,
          o = t * Pixels.h;
        if ("█" === e) return f(r, o, Pixels.D, Pixels.h, 1);
        if ("▀" === e) return f(r, o, Pixels.D, Pixels.h / 2, 1);
        if ("▄" === e) return f(r, o + Pixels.h / 2, Pixels.D, Pixels.h / 2, 1);
        let s = n[e];
        if (s) return f(r, o, Pixels.D, Pixels.h, s);
        let h = i[e];
        h &&
          (f(r + 3, o + 4.5, 1.5, 1.5, 1),
          h.includes("u") && f(r + 3, o, 1.5, 4.5, 1),
          h.includes("d") && f(r + 3, o + 4.5 + 1.5, 1.5, Pixels.h - 4.5 - 1.5, 1),
          h.includes("l") && f(r, o + 4.5, 3, 1.5, 1),
          h.includes("r") && f(r + 3 + 1.5, o + 4.5, Pixels.D - 3 - 1.5, 1.5, 1));
      }),
    );
  e.globalAlpha = 1;
}
Console = {
  drawGrid: u,
  makeGrid: function (e, t = 0) {
    let l = e - 3,
      r = ((l - 1) / 2 - 0.9) * Pixels.h,
      n = Math.ceil(r / Pixels.D),
      i = 6 + n,
      s = i + 2 * n + 3,
      u = s + n + 4,
      c = u + 12 + 3,
      f = new o(c + 2, e);
    (f.fill(1, 0, 1, e - 1, "█"), f.fill(1, 0, 3, 0, "▀"), f.box(4, 1, c, l));
    let d = (1 + l) / 2;
    (h(f, i, d, r, t), h(f, s, d, r, -t + 0.6));
    for (let e = 0; e < 7; e++) f.fill(u + 2 * e, 3, u + 2 * e, l - 2, "│");
    let m = c - 4,
      p = 4 + Math.round(0.09 * m),
      M = 4 + Math.round(0.55 * m),
      b = p + Math.round((M - p) * 0.2);
    for (let e = p; e <= M; e++) e !== b && f.set(e, l + 1, "▀");
    let x = Math.max(4, Math.round(0.11 * m));
    return (f.fill(c - 4 - x, 0, c - 4, 0, "▄"), f.art());
  },
};
let f = [0.3, 0.52, 0.76, 1],
  d = (e, t = 0, l = 1) => Math.min(l, Math.max(t, e)),
  m = (e) => e * e * (3 - 2 * e),
  p = (e, t = 0) => {
    let l = 43758.5453 * Math.sin(127.1 * e + 311.7 * t);
    return l - Math.floor(l);
  },
  M = (e, t) => e[Math.floor(p(t, 7) * e.length)],
  b = 7.1 - 3.7,
  x = 11.5 - (7.1 - 3.7),
  g = 1 / 13,
  y = 1 / 48,
  v = 0.3 + (1 / 13) * 18 + 0.25,
  w = 0.3 + (1 / 13) * 18 + 0.25 + 0.45,
  j = 0.3 + (1 / 13) * 18 + 0.25 + 0.45 + 0.1,
  N = 0.3 + (1 / 13) * 18 + 0.25 + 0.45 + 0.1 + 3.4 + 0.15,
  A = 0.3 + (1 / 13) * 18 + 0.25 + 0.45 + 0.1 + 3.4 + 0.15 + 0.45,
  P = [
    [6, 8, 2],
    [5, 9, 2],
    [6, 5, 5],
    [3, 6, 7],
  ],
  R = [
    [7, 3, 9],
    [5, 11],
    [4, 6, 2, 5],
    [9, 4, 3],
  ],
  $ = [
    [1, 4, 5, 3],
    [1, 6, 4],
    [1, 3, 8],
  ],
  S = {
    x: 168,
    y: 12,
    w: 88,
    h: 110,
  },
  F = {
    cols: 64,
    rows: [Array(64).fill("░")],
    under: [Array(64).fill(" ")],
  },
  G = {
    cols: 17,
    rows: [Array(17).fill("▒"), Array(17).fill("▒")],
    under: [Array(17).fill(" "), Array(17).fill(" ")],
  },
  k = {
    cols: 34,
    rows: [
      (t = Array.from(
        {
          length: 34,
        },
        (e, t) => (0 === t ? "└" : 33 === t ? "┘" : t % 9 == 3 ? "┴" : "─"),
      )),
    ],
    under: [t.map(() => " ")],
  };
function C(e, t) {
  let l = e / 66,
    r = l * (Pixels.h / Pixels.D),
    n = t / r;
  return {
    cw: l,
    p: l / 4,
    y0: Math.max(0, Math.round((n - 28) / 2)) * r + (t - Math.floor(n) * r) / 2 + (l / 4) * 5,
  };
}
function H(e, t, l, r, a, n, i = true) {
  let o = +!!i;
  (e.fill(t + o, l, r - 2 * o, 1, n),
    e.fill(t + o, l + a - 1, r - 2 * o, 1, n),
    e.fill(t, l + o, 1, a - 2 * o, n),
    e.fill(t + r - 1, l + o, 1, a - 2 * o, n));
}
function D(e, t, l, r, a, n = false) {
  let i = n ? -1 : 1;
  for (let n = Math.floor(l - r); n < Math.ceil(l + r); n++) {
    let o = n + 0.5 - l,
      s = Math.sqrt(Math.max(0, r * r - o * o)),
      h = Math.ceil(t - s - 0.5),
      u = Math.floor(t + s - 0.5);
    if (u < h) continue;
    e.cut(h, n, u - h + 1, 1, 1);
    let c = h,
      d = -1;
    for (let l = h; l <= u + 1; l++) {
      let s = -1;
      if (l <= u) {
        let e = l + 0.5 - t,
          n = Math.hypot(e, o);
        ((s = 0.13),
          n > r - 1.2
            ? (s = f[2])
            : n < 0.3 * r
              ? (s = 1)
              : ((((5 * (i * (Math.atan2(o, e) + (n / r) * 1.5) + a)) / (2 * Math.PI)) % 1) + 1) % 1 < 0.4 &&
                (s = 1));
      }
      s !== d && (d > 0 && e.fill(c, n, l - c, 1, d), (c = l), (d = s));
    }
  }
  e.cut(t - 1, l - 1, 2, 2, 0.85);
}
function O(e, t, l, r, a, n, i = n) {
  let o = 0;
  t.forEach((t, s) => {
    let h = Math.min(t, a - o);
    (h > 0 && e.cut(l + 4 * o, r + 2, 4 * h - 1, 3, 0 === s ? i : n), (o += t + 1));
  });
}
function I(e, t, l) {
  let r = Math.floor(e / 4),
    a = e % 4;
  return r < t
    ? 2 === a
      ? 1
      : 99
    : r > t
      ? 0
      : 0 === a
        ? Math.floor(d((l - 0.3) / g, 0, 18))
        : 1 === a
          ? Math.floor(Math.max(0, (l - v) / y))
          : 2 === a
            ? d((l - j) / 3.4)
            : Math.floor(Math.max(0, (l - N) / y));
}
function U(e) {
  return e < 3.7 + 0.4 || e >= 7.1
    ? 1
    : f[Math.round(3 * (0.5 + 0.5 * Math.cos((2 * Math.PI * (e - 3.7 - 0.4)) / 1.6)))];
}
function E(e, t, l, r) {
  if (!(r <= 0)) {
    (e.fill(t, 156, 24, 14, r), e.cut(t + 1, 157, 22, 11, 1), e.fill(t + 1, 157, 22, 11, r * f[2]));
    for (let r = 0; r < 3; r++) e.cut(t + 3, 159 + 3 * r, 5 + Math.round(12 * p(l, r)), 1, 1);
    (e.fill(t + 11, 170, 2, 2, r), e.fill(t + 8, 172, 8, 1, r));
  }
}
function _(e, t, l) {
  if (!(l <= 0)) {
    for (let r = 0; r < 24; r += 2) (e.fill(t + r, 156, 1, 1, l), e.fill(t + r, 169, 1, 1, l));
    for (let r = 2; r < 13; r += 2) (e.fill(t, 156 + r, 1, 1, l), e.fill(t + 24 - 1, 156 + r, 1, 1, l));
  }
}
Terminal = {
  SandboxComputer: function () {
    let e = React.useRef(null),
      t = Hooks.useInView(e, {
        once: false,
        threshold: 0.1,
        rootMargin: "0px",
      }),
      a = Hooks.useReducedMotion(),
      n = React.useRef(0),
      i = React.useRef({
        gpu: 0.3,
        rear: 1.1,
      });
    return (
      React.useEffect(() => {
        let l = e.current,
          r = l?.getContext("2d");
        if (!r || !l) return;
        let o = getComputedStyle(l).color,
          s = C(1, 1),
          h = () => {
            l.width &&
              l.height &&
              (function (e, t, l, r, a) {
                let n;
                ((e.globalAlpha = 1),
                  (e.globalCompositeOperation = "source-over"),
                  e.clearRect(0, 0, e.canvas.width, e.canvas.height),
                  (e.fillStyle = l));
                let i = {
                    fill: (n = (l, r, a, n, i) => {
                      if (i <= 0 || a <= 0 || n <= 0) return;
                      let o = Math.round(l * t.p),
                        s = Math.round(t.y0 + r * t.p);
                      ((e.globalAlpha = Math.min(1, i)),
                        e.fillRect(
                          o,
                          s,
                          Math.max(1, Math.round((l + a) * t.p) - o),
                          Math.max(1, Math.round(t.y0 + (r + n) * t.p) - s),
                        ));
                    }),
                    cut: (t, l, r, a, i) => {
                      ((e.globalCompositeOperation = "destination-out"),
                        n(t, l, r, a, i),
                        (e.globalCompositeOperation = "source-over"));
                    },
                    art: (r, a, n, i) => {
                      u(e, r, a * t.p, t.y0 + n * t.p, t.cw, l, i);
                    },
                  },
                  o = 1e3 + Math.floor(r / 11.5),
                  s = r - 11.5 * Math.floor(r / 11.5);
                (i.fill(4, 126, 256, 1, f[0]),
                  i.fill(4, 140, 256, 1, 1),
                  i.art(F, 4, 141, 0.13 / f[0]),
                  H(i, 26, 129, 88, 9, 1));
                for (let e = 0; e < 21; e++)
                  (i.fill(28 + 4 * e, 131, 3, 2, f[1]),
                    (e < 6 || e > 14) && i.fill(28 + 4 * e, 134, 3, 2, f[1]));
                (i.fill(52, 134, 35, 2, f[1]),
                  H(i, 120, 129, 7, 10, 1),
                  i.fill(121, 130, 5, 8, f[0]),
                  i.cut(123, 130, 1, 3, 1),
                  i.fill(164, 56, 4, 4, 1),
                  i.fill(160, 57, 4, 1, f[2]),
                  i.fill(159, 58, 1, 1, f[2]),
                  i.fill(158, 59, 1, 63, f[2]),
                  i.fill(157, 122, 1, 1, f[2]),
                  i.fill(100, 123, 57, 1, f[2]),
                  (function (e, t, l) {
                    for (let [t, l] of (e.fill(76, 92, 8, 28, f[2]),
                    e.fill(72, 119, 16, 3, f[2]),
                    e.fill(59, 122, 42, 4, f[2]),
                    e.fill(58, 123, 1, 3, f[2]),
                    e.fill(101, 123, 1, 3, f[2]),
                    e.fill(8, 7, 144, 85, 1),
                    [
                      [8, 7],
                      [151, 7],
                      [8, 91],
                      [151, 91],
                    ]))
                      e.cut(t, l, 1, 1, 1);
                    e.cut(12, 11, 136, 75, 1);
                    let r =
                      l < 3.7 + 0.2
                        ? f[2]
                        : l < 4.15 || (l >= 4.74 && l < 4.9)
                          ? f[1]
                          : l < 7.1
                            ? f[0]
                            : l < 7.1 + 0.14
                              ? f[1]
                              : f[2];
                    (e.fill(12, 11, 136, 75, r),
                      !(function (e, t, l, r) {
                        let a = {
                            ...e,
                            cut: (t, l, a, n, i) => e.cut(t, l, a, n, i * r),
                          },
                          n = t * x + l;
                        a.cut(106, 14, 1, 69, 0.3);
                        let i =
                          l < v
                            ? 4 * t
                            : l < w
                              ? 4 * t + 1
                              : l < N
                                ? 4 * t + 2
                                : l < A
                                  ? 4 * t + 3
                                  : 4 * t + 4;
                        for (let e = 0; e < 10; e++) {
                          let r = i - 9 + e,
                            n = 14 + 7 * e,
                            o = I(r, t, l),
                            s = r % 4;
                          if (0 === s) {
                            for (let [e, t] of [
                              [0, 1],
                              [1, 2],
                              [2, 3],
                              [1, 4],
                              [0, 5],
                            ])
                              a.cut(16 + e, n + t, 1, 1, 1);
                            O(a, M(P, r), 24, n, o, 1);
                          } else
                            1 === s
                              ? O(a, M(R, r), 16, n, o, 0.55)
                              : 2 === s
                                ? (function (e, t, l, r) {
                                    O(e, [3], 16, l, 3, 0.55);
                                    let a = 14.2 * r;
                                    for (let t = 0; t < 12; t++) {
                                      let r = a - t,
                                        n =
                                          r >= 2.2
                                            ? 1
                                            : r <= 0
                                              ? 0.16
                                              : f[Math.min(2, Math.floor((r / 2.2) * 3))];
                                      e.cut(16 + (4 + t) * 4, l + 1, 3, 5, n);
                                    }
                                    O(e, [2 + Math.floor(2 * p(t, 3))], 84, l, 3, 0.55);
                                  })(a, r, n, o)
                                : O(a, M($, r), 16, n, o, 0.55, 1);
                        }
                        if (i % 4 == 0) {
                          let e = I(i, t, l);
                          ((Math.floor(i / 4) === t && l >= 0.3 && e < 18) || (1.1 * n) % 1 < 0.55) &&
                            a.cut(16 + (2 + e) * 4, 78, 3, 5, 1);
                        }
                        O(a, [3, 2], 112, 14, 6, 0.55, 1);
                        let o = Math.floor(n / 0.3);
                        for (let e = 0; e < 8; e++) {
                          let t =
                            8 *
                            (function (e) {
                              let t = (((0.3 * e) % x) + x) % x;
                              return t >= j && t < j + 3.4 ? 0.7 + 0.28 * p(e, 5) : 0.06 + 0.16 * p(e, 5);
                            })(o - (7 - e));
                          for (let l = 0; l < 8; l++) {
                            let r = t - l,
                              n = r >= 1 ? 0.62 : r > 0 ? 0.62 * f[Math.min(2, Math.floor(3 * r))] : 0.1;
                            a.cut(112 + 4 * e, 14 + 7 * (9 - l) + 1, 3, 5, n);
                          }
                        }
                      })(e, t, l < 3.7 ? l : l < 7.1 ? 3.7 : l - b, r === f[2] ? 1 : r === f[1] ? 0.7 : 0.45),
                      e.cut(140, 88, 3, 1, U(l)));
                    let a =
                      l < 3.7 || l >= 7.3
                        ? 0
                        : l < 7.1
                          ? f[Math.min(3, Math.floor((l - 3.7) / 0.06))]
                          : f[Math.max(0, 2 - Math.floor((l - 7.1) / 0.07))];
                    (e.fill(71, 37, 6, 24, a), e.fill(83, 37, 6, 24, a));
                  })(i, o, s),
                  (function (e, t, l) {
                    let { x: r, y: a, w: n, h: i } = S;
                    for (let [t, l] of (e.fill(r, a, 244 - r, i, f[0]),
                    e.fill(244, a, r + n - 244, i, 1),
                    H(e, r, a, n, i, 1),
                    [
                      [r, a],
                      [r + n - 1, a],
                      [r, a + i - 1],
                      [r + n - 1, a + i - 1],
                    ]))
                      e.cut(t, l, 1, 1, 1);
                    (e.fill(r + 4, a + i, 12, 4, 1), e.fill(r + n - 16, a + i, 12, 4, 1));
                    for (let t = -3; t <= 3; t++)
                      for (let l = -3; l <= 3; l++) {
                        let r = Math.hypot(l, t);
                        r >= 1.8 && r <= 3.2 && e.cut(250 + l, 20 + t, 1, 1, 0.8);
                      }
                    e.cut(249, 27, 2, 2, U(t));
                    for (let t = 34; t < a + i - 6; t += 3) e.cut(247, t, 6, 1, 0.38);
                    for (let t = 0; t < 3; t++)
                      for (let l = 0; l < 7; l++) e.fill(177 + 9 * l, 106 + 4 * t, 6, 1, f[2]);
                    (e.cut(172, 17, 68, 84, 1),
                      e.fill(198, 19, 40, 64, 0.13),
                      H(e, 177, 21, 20, 20, f[2], false),
                      D(e, 187, 31, 9, l.rear),
                      e.fill(202, 22, 16, 2, 1));
                    for (let t = 0; t < 8; t++) e.fill(203 + 2 * t, 24, 1, 16, f[2]);
                    e.fill(206, 40, 8, 2, f[1]);
                    for (let t = 0; t < 4; t++)
                      (e.fill(222 + 4 * t, 22, 2, 19, f[1]), e.fill(222 + 4 * t, 22, 2, 1, 1));
                    (e.fill(175, 46, 3, 33, 1),
                      e.fill(178, 49, 58, 26, f[0]),
                      H(e, 178, 49, 58, 26, 1),
                      D(e, 191, 62, 11, l.gpu),
                      D(e, 215, 62, 11, l.gpu + 0.6, true));
                    for (let t = 0; t < 3; t++) e.fill(229 + 2 * t, 53, 1, 18, f[2]);
                    (e.fill(220, 46, 10, 3, 1),
                      e.art(G, 172, 87, 1),
                      e.fill(172, 86, 68, 1, 1),
                      H(e, 172, 17, 68, 84, 1));
                    for (let t = 0; t < 14; t++) e.cut(232 - t, 18 + t, 1, 1, 0.55);
                    for (let t = 0; t < 7; t++) e.cut(237 - t, 18 + t, 1, 1, 0.55);
                  })(i, s, a),
                  (function (e, t, l) {
                    e.art(k, 10, 175, f[0]);
                    let r = d((l - 9.5) / 0.3),
                      a = m(d((l - 9.5 - 0.3) / 0.7)),
                      n = d((l - 9.5 - 0.3 - 0.7) / 0.3),
                      i = Math.round(36 * a),
                      o = +(a >= 0.5);
                    for (let a = 0; a < 4; a++) {
                      let n = 12 + 36 * a - i,
                        s = t - (3 - a);
                      0 === a
                        ? E(e, n, s, r < 0.5 ? f[0] : 0.13 * (r < 1))
                        : a < 3
                          ? E(e, n, s, f[a - o])
                          : l < 5.65
                            ? _(e, n, f[0])
                            : E(e, n, s, f[Math.max(0, Math.min(3, Math.floor((l - 5.65) / 0.1)) - o)]);
                    }
                    n > 0 && _(e, 120, n < 0.5 ? 0.13 : f[0]);
                  })(i, o, s),
                  (function (e, t) {
                    let l = 68,
                      r = (t - 4.9) / 0.3;
                    if (r > 0 && r < 1) {
                      let t = m(r),
                        a = (e, l) => Math.round(e + (l - e) * t),
                        n = a(12, 120),
                        i = a(11, l);
                      H(e, n, i, a(148, 144) - n, a(86, l + 14) - i, 1, false);
                      return;
                    }
                    let a = (t - 4.9 - 0.3) / 0.45;
                    if (a < 0 || a >= 1.25) return;
                    let n = (e) => Math.round(l + (156 - l) * e * e);
                    for (let [t, l] of [
                      [0.24, f[0]],
                      [0.12, f[1]],
                    ]) {
                      let r = a - t;
                      r > 0 && r < 1 && H(e, 120, n(r), 24, 14, l, false);
                    }
                    if (a < 1) {
                      let t = n(a);
                      (e.fill(120, t, 24, 14, 1),
                        e.cut(121, t + 1, 22, 11, 1),
                        e.fill(121, t + 1, 22, 11, f[2]));
                    }
                  })(i, s),
                  (e.globalAlpha = 1));
              })(r, s, o, a ? 3.55 : n.current, i.current);
          },
          c = () => {
            let e = Math.min(devicePixelRatio || 1, 2);
            ((l.width = Math.round(l.clientWidth * e)),
              (l.height = Math.round(l.clientHeight * e)),
              l.width && l.height && ((s = C(l.width, l.height)), h()));
          },
          g = new ResizeObserver(c);
        if ((g.observe(l), c(), a || !t)) return () => g.disconnect();
        let y = 0,
          L = 0,
          T = (e) => {
            var t;
            if (((y = requestAnimationFrame(T)), L && e - L < 32)) return;
            let l = L ? Math.min(0.06, (e - L) / 1e3) : 0;
            ((L = e), (n.current = (n.current + l) % 11500));
            let r =
              1.4 *
              l *
              ((t = n.current % 11.5) < 3.7
                ? 1
                : t < 4.7
                  ? (1 - (t - 3.7) / 1) ** 2
                  : t < 7.1
                    ? 0
                    : m(d((t - 7.1) / 0.8)));
            ((i.current.gpu += r), (i.current.rear += r), h());
          };
        return (
          (y = requestAnimationFrame(T)),
          () => {
            (cancelAnimationFrame(y), g.disconnect());
          }
        );
      }, [t, a]),
      (<canvas className="hb-phd-canvas" aria-hidden="true" ref={e} />)
    );
  },
};

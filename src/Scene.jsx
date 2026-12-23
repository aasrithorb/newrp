import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  MeshStandardMaterial,
  Mesh,
  TorusGeometry,
  Group,
  EdgesGeometry,
  BoxGeometry,
  CylinderGeometry,
  CanvasTexture,
  SRGBColorSpace,
  PlaneGeometry,
  CircleGeometry,
  MeshBasicMaterial,
  BufferGeometry,
  Float32BufferAttribute,
  LineSegments,
  LineBasicMaterial,
  ShadowMaterial,
} from "three";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { SceneText } from "./SceneText.jsx";
export let Scene;
let palette = {
    ground: 0x087087,
    face: 0xe2f5f9,
    faceDeep: 0x125664,
    mid: 0x29a8c1,
    white: 0xffffff,
    lilac: 0x1db6ca,
    ink: 0x09292f,
  },
  saturate = (e) => Math.max(0, Math.min(1, e)),
  lerp = (e, t, i) => e + (t - e) * i,
  smoothstep = (e) => e * e * (3 - 2 * e),
  hj = (e) => 1 - Math.pow(1 - e, 5),
  hq = (e) => (e < 0.5 ? 16 * e ** 5 : 1 - Math.pow(-2 * e + 2, 5) / 2),
  hY = (e) => 1 + 2.4 * Math.pow(e - 1, 3) + 1.4 * Math.pow(e - 1, 2),
  smootherstep = (e) => (e = saturate(e)) * e * e * (e * (6 * e - 15) + 10),
  lerpVector = (e, t, i) => [e[0] + (t[0] - e[0]) * i, e[1] + (t[1] - e[1]) * i, e[2] + (t[2] - e[2]) * i],
  hK = (e, t) => {
    let i = Math.imul(0 | e, 0x165667b1) ^ Math.imul(0 | t, 0x27d4eb2f);
    return (((i = Math.imul(i ^ (i >>> 13), 0x4bf19f61)) ^ (i >>> 16)) >>> 0) / 0x100000000;
  },
  h$ = (e) => {
    let t = 43758.5453 * Math.sin(127.1 * e + 311.7);
    return t - Math.floor(t);
  };
function hQ(e, t, i) {
  let n = Math.atan2(e[2], e[0]),
    r = Math.atan2(t[2], t[0]) - n;
  r > Math.PI ? (r -= 2 * Math.PI) : r < -Math.PI && (r += 2 * Math.PI);
  let a = n + r * i,
    s = Math.hypot(e[0], e[2]) + (Math.hypot(t[0], t[2]) - Math.hypot(e[0], e[2])) * i;
  return [s * Math.cos(a), e[1] + (t[1] - e[1]) * i, s * Math.sin(a)];
}
let h0 = {
  reach: 0.55,
  down: 0.28,
  close: 0.14,
  lift: 0.3,
  carry: 0.62,
  lower: 0.3,
  open: 0.12,
  away: 0.26,
};
function h1(e, t, i = [2.2, 2.25, 0.6]) {
  let n = e.map((e) => e.slice()),
    r = 0,
    a = i;
  return {
    start: e,
    steps: t.map((e) => {
      r += e.wait || 0;
      let t = n[e.b].slice(),
        i = [e.to[0], e.to[1] + (e.drop || 0), e.to[2]],
        s = {},
        o = r;
      for (let t of Object.keys(h0)) ((s[t] = o), (o += h0[t] * (e.slow || 1)));
      let l = {
        ...e,
        src: t,
        rel: i,
        from: a,
        t0: r,
        k: s,
        end: o,
        fall: Math.sqrt((2 * (e.drop || 0)) / 13),
      };
      return ((r = o), (a = [i[0], 2.25, i[2]]), (n[e.b] = e.to.slice()), l);
    }),
    home: i,
    end: r,
  };
}
function sampleArm(e, t) {
  let i = e.start.map((e) => e.slice()),
    n = e.home,
    r = 0,
    a = -1;
  return (
    e.steps.forEach((e) => {
      if (t < e.t0) return;
      let s = (e) => [e[0], 2.25, e[2]],
        o = (t) => h0[t] * (e.slow || 1),
        l = e.k;
      if (t < l.down) ((n = lerpVector(e.from, s(e.src), smootherstep((t - l.reach) / o("reach")))), (r = 0));
      else if (t < l.close)
        ((n = lerpVector(s(e.src), e.src, smootherstep((t - l.down) / o("down")))), (r = 0));
      else if (t < l.lift) ((n = e.src), (r = smootherstep((t - l.close) / o("close"))));
      else if (t < l.carry)
        ((n = lerpVector(e.src, s(e.src), smootherstep((t - l.lift) / o("lift")))), (r = 1), (a = e.b));
      else if (t < l.lower) {
        let i = smootherstep((t - l.carry) / o("carry"));
        ((n = lerpVector(s(e.src), s(e.rel), i)), (n[1] += 0.35 * Math.sin(Math.PI * i)), (r = 1), (a = e.b));
      } else
        t < l.open
          ? ((n = lerpVector(s(e.rel), e.rel, smootherstep((t - l.lower) / o("lower")))), (r = 1), (a = e.b))
          : (t < l.away
              ? ((n = e.rel), (r = 1 - smootherstep((t - l.open) / o("open"))))
              : ((n = lerpVector(e.rel, s(e.rel), smootherstep((t - l.away) / o("away")))), (r = 0)),
            (a = -1));
      if (t >= l.open) {
        let n = t - l.open,
          r = Math.min(n, e.fall),
          a = e.toss || [0, 0];
        i[e.b] = [e.rel[0] + a[0] * r, Math.max(e.to[1], e.rel[1] - 6.5 * n * n), e.rel[2] + a[1] * r];
      } else t >= l.lift && (i[e.b] = n.slice());
    }),
    a >= 0 && (i[a] = n.slice()),
    {
      tip: n,
      grip: r,
      pos: i,
      held: a,
    }
  );
}
let durations = [7.2, 7, 7, 7.2],
  stillTimes = [3.5, 4.7, 5.4, 4.05],
  h6 = new THREE.Color(0x0b414c),
  h8 = new THREE.Color(0x0a3a44),
  h9 = new THREE.Color(0x2ba6bf);
Scene = {
  createLiveScene: function (e, t, i) {
    let n,
      r,
      a,
      s,
      o,
      l,
      h,
      u,
      c,
      d,
      p,
      m,
      g,
      v,
      _,
      x,
      y,
      S,
      M,
      b,
      w,
      T,
      E,
      A,
      R,
      C,
      P,
      I,
      L,
      N,
      D,
      U,
      O,
      F,
      B,
      z,
      G,
      k,
      V,
      H,
      W,
      X,
      j,
      q,
      Y,
      Z,
      J,
      K,
      $,
      Q,
      ee,
      et,
      ei,
      en,
      er,
      ea,
      es,
      eo,
      el,
      eh,
      eu,
      ec,
      ed,
      ep,
      ef,
      em,
      eg,
      ev,
      e_,
      ex,
      ey,
      eS,
      eM,
      eb,
      ew,
      eT,
      eE,
      eA,
      eR,
      eC,
      eP,
      eI,
      eL,
      eN,
      eD,
      eU,
      eO,
      eF,
      eB,
      ez,
      eG,
      ek,
      eV,
      eH,
      eX,
      ej,
      eq,
      eY,
      eZ,
      eJ,
      eK,
      e$,
      eQ,
      e0,
      e1,
      e2,
      e3;
    try {
      let t = e.getContext("webgl2", {
        alpha: false,
        antialias: true,
        powerPreference: "low-power",
      });
      if (!t) return null;
      n = new THREE.WebGLRenderer({
        canvas: e,
        context: t,
        antialias: true,
      });
    } catch {
      return null;
    }
    let e4 = n.getContext(),
      e5 = e4.getExtension("WEBGL_debug_renderer_info"),
      e6 = /swiftshader|llvmpipe|software|basic render/i.test(
        String(e5 ? e4.getParameter(e5.UNMASKED_RENDERER_WEBGL) : ""),
      );
    ((n.outputColorSpace = THREE.SRGBColorSpace),
      (n.toneMapping = THREE.NoToneMapping),
      (n.shadowMap.enabled = true),
      (n.shadowMap.type = THREE.PCFShadowMap),
      (n.shadowMap.autoUpdate = false));
    let e8 = (function (e) {
        let t = new Map(),
          i = [],
          n = 1,
          r = [];
        function a(e, i) {
          let n = t.get(e);
          return (n || ((n = i()), t.set(e, n)), n);
        }
        let s = (e = palette.white, t = 2.4, r = 1, s = null) =>
            a(`l${e}/${t}/${r}/${s}`, () => {
              let a = new LineMaterial({
                color: e,
                linewidth: t * n,
                transparent: r < 1,
                opacity: r,
                dashed: !!s,
                dashSize: s ? s[0] : 1,
                gapSize: s ? s[1] : 1,
              });
              return (
                i.push({
                  m: a,
                  w: t,
                }),
                a
              );
            }),
          o = (e = palette.face, t = {}) => {
            let i = e === palette.faceDeep || e === palette.ink;
            return new MeshStandardMaterial({
              color: e,
              roughness: t.rough ?? (i ? 0.42 : 0.5),
              metalness: t.metal ?? (i ? 0.35 : 0.04),
              emissive: t.glow ? (t.glowColor ?? e) : 0,
              emissiveIntensity: t.glow ?? 0,
              transparent: (t.opacity ?? 1) < 1,
              opacity: t.opacity ?? 1,
            });
          },
          l = (e = palette.face, t = 1, i = {}) =>
            a(`f${e}/${t}/${i.glow ?? 0}/${i.rough ?? ""}/${i.metal ?? ""}`, () =>
              o(e, {
                ...i,
                opacity: t,
              }),
            ),
          h = (e, t, i, n) => (e.position.set(t, i, n), e),
          u = (e, t, i = true) => {
            let n = new Mesh(e, t);
            return ((n.castShadow = i), (n.receiveShadow = true), n);
          },
          c = (e, t, i) => u(new TorusGeometry(e, t, 12, 56), i, false);
        function d(e, t = {}) {
          let i = new Group(),
            n = t.faceGeo ?? e;
          if (!t.wire) {
            let e = t.edge === palette.lilac && void 0 === t.face,
              r = new Mesh(
                n,
                t.mat ??
                  l(t.face ?? (e ? palette.lilac : palette.face), t.faceOp ?? 1, {
                    glow: t.glow ?? 0.45 * !!e,
                    rough: t.rough,
                    metal: t.metal,
                  }),
              );
            ((r.castShadow = false !== t.shadow), (r.receiveShadow = true), i.add(r));
          }
          if (t.wire || t.outline) {
            let n = new EdgesGeometry(e, t.angle ?? 28),
              r = new LineSegmentsGeometry().fromEdgesGeometry(n);
            n.dispose();
            let a = new LineSegments2(r, s(t.edge ?? palette.white, t.lw ?? 2.4, t.op ?? 1, t.dash ?? null));
            (t.dash && a.computeLineDistances(), i.add(a));
          }
          return ((t.wire || n !== e) && e.dispose(), i);
        }
        let p = (e, t, i, n = {}) => {
            let r = Math.min(e, t, i),
              a = new BoxGeometry(e, t, i);
            return d(a, {
              ...n,
              faceGeo:
                n.wire || r < 0.035 ? a : new RoundedBoxGeometry(e, t, i, 3, n.r ?? Math.min(0.05, 0.24 * r)),
            });
          },
          m = (e, t, i = {}, n = 40) => d(new CylinderGeometry(e, e, t, n), i);
        function g(e, t, i) {
          let n = document.createElement("canvas");
          ((n.width = e), (n.height = t));
          let a = new CanvasTexture(n);
          ((a.colorSpace = SRGBColorSpace), (a.anisotropy = 4), r.push(a));
          let s = () => {
            let r = n.getContext("2d");
            r && (i(r, e, t), (a.needsUpdate = true));
          };
          return (s(), document.fonts?.ready.then(s, () => {}), a);
        }
        return {
          lineMat: s,
          surface: o,
          faceMat: l,
          at: h,
          mesh: u,
          ring: c,
          solid: d,
          box: p,
          cyl: m,
          path: function (e, t = {}) {
            let i = new LineSegmentsGeometry(),
              n = new LineSegments2(i, s(t.color ?? palette.white, t.lw ?? 2.4, t.op ?? 1, t.dash ?? null));
            return (
              (n.frustumCulled = false),
              (n.update = (e) => {
                let r = [];
                for (let t = 0; t + 1 < e.length; t++) r.push(...e[t], ...e[t + 1]);
                (r.length && (i.setPositions(r), t.dash && n.computeLineDistances()),
                  (n.visible = r.length > 0));
              }),
              n.update(e),
              n
            );
          },
          drawn: g,
          machine: function () {
            let t = new Group(),
              i = {},
              n = [],
              r = (e, n, r, a, s) => (h(n, r, a, s), t.add(n), (i[e] = n), n),
              a = (e = palette.lilac, t = 2.2) => {
                let i = o(e, {
                  glow: t,
                  rough: 0.35,
                });
                return ((i.userData.glow = t), n.push(i), i);
              },
              s = {
                face: palette.faceDeep,
              },
              d = {
                face: palette.ink,
              },
              f = new Group();
            for (let [e, t] of (f.add(
              h(p(4.76, 0.08, 2, s), 0, 0.04, 0),
              h(p(4.76, 0.08, 2, s), 0, 4.64, 0),
              h(p(0.08, 4.6, 2, s), -2.34, 2.34, 0),
              h(p(0.08, 4.6, 2, s), 2.34, 2.34, 0),
              h(p(4.6, 4.6, 0.08, s), 0, 2.34, -0.96),
            ),
            [
              [-1.9, -0.6],
              [1.9, -0.6],
              [-1.9, 0.6],
              [1.9, 0.6],
            ]))
              f.add(h(m(0.2, 0.12, d, 24), e, -0.06, t));
            for (let e = 0; e < 9; e++) f.add(h(p(0.26, 0.02, 1.2, d), -1.5 + 0.375 * e, 4.69, 0));
            f.add(
              h(
                p(0.03, 4.3, 0.1, {
                  face: palette.lilac,
                  glow: 0.25,
                }),
                2.385,
                2.34,
                0.82,
              ),
            );
            let v = u(new CylinderGeometry(0.05, 0.05, 0.03, 24), a(palette.white, 1.5), false);
            ((v.rotation.z = Math.PI / 2), f.add(h(v, 2.39, 4.2, 0.45)));
            let _ = new Group(),
              x = h(c(0.62, 0.025, a(palette.lilac, 1.6)), 0, 0.03, 0);
            ((x.rotation.x = Math.PI / 2),
              _.add(u(new CylinderGeometry(0.62, 0.62, 0.05, 40), l(palette.ink), false), x),
              (_.rotation.z = Math.PI / 2),
              f.add(h(_, -2.28, 3.75, 0.1)),
              r("chassis", f, 0, 0.12, 0));
            let y = new Group();
            y.add(
              p(4, 3.5, 0.06, {
                face: 0x156170,
              }),
            );
            let S = g(512, 448, (e, t, i) => {
              ((e.fillStyle = "#156170"),
                e.fillRect(0, 0, t, i),
                (e.strokeStyle = "rgba(29,182,202,0.34)"),
                (e.lineWidth = 1.2));
              for (let n = 0; n < 46; n++) {
                let r = 20 + h$(n) * (t - 40),
                  a = 15 + h$(n + 50) * (i - 30),
                  s = 40 + 150 * h$(n + 9),
                  o = (h$(n + 3) - 0.5) * 60;
                (e.beginPath(),
                  e.moveTo(r, a),
                  e.lineTo(r + 0.5 * s, a),
                  e.lineTo(r + 0.5 * s + Math.abs(o), a + o),
                  e.lineTo(r + s, a + o),
                  e.stroke(),
                  (e.fillStyle = "rgba(29,182,202,0.5)"),
                  e.beginPath(),
                  e.arc(r, a, 2, 0, 7),
                  e.fill());
              }
              e.fillStyle = "#0c404a";
              for (let n = 0; n < 14; n++)
                e.fillRect(
                  30 + h$(n + 70) * (t - 100),
                  30 + h$(n + 90) * (i - 80),
                  18 + 35 * h$(n + 20),
                  13 + 20 * h$(n + 30),
                );
              ((e.strokeStyle = "rgba(255,255,255,0.2)"), (e.lineWidth = 1.5));
              for (let t = 0; t < 3; t++) e.strokeRect(65, 235 + 60 * t, 360, 13);
              e.strokeRect(80, 48, 115, 115);
            });
            (y.add(
              h(
                u(
                  new PlaneGeometry(3.94, 3.44),
                  new MeshStandardMaterial({
                    map: S,
                    roughness: 0.6,
                    metalness: 0.1,
                  }),
                  false,
                ),
                0,
                0,
                0.034,
              ),
            ),
              r("board", y, -0.1, 3, -0.84));
            let M = new Group();
            M.add(h(p(0.95, 0.95, 0.1, s), 0, 0, -0.26));
            for (let e = 0; e < 9; e++)
              M.add(
                h(
                  p(1.15, 0.045, 0.5, {
                    rough: 0.3,
                    metal: 0.55,
                  }),
                  0,
                  -0.5 + 0.125 * e,
                  0.04,
                ),
              );
            for (let e of [-0.36, 0.36])
              M.add(
                h(
                  m(
                    0.05,
                    1.12,
                    {
                      face: palette.lilac,
                      rough: 0.3,
                      metal: 0.5,
                    },
                    16,
                  ),
                  e,
                  0,
                  0.06,
                ),
              );
            (M.add(
              h(p(1.19, 1.12, 0.05, s), 0, 0, 0.31),
              h(u(new CircleGeometry(0.11, 24), a(palette.lilac, 1.8), false), 0, 0, 0.337),
            ),
              r("cpu", M, -1.05, 3.72, -0.5));
            let b = new Group();
            for (let e = 0; e < 4; e++)
              (b.add(
                h(p(0.07, 1.55, 0.42, s), 0.21 * e, 0, 0),
                h(
                  p(0.085, 1.2, 0.36, {
                    rough: 0.35,
                    metal: 0.4,
                  }),
                  0.21 * e,
                  0.02,
                  0.01,
                ),
              ),
                b.add(
                  h(u(new BoxGeometry(0.05, 1.5, 0.035), a(palette.lilac, 1.9), false), 0.21 * e, 0, 0.215),
                ));
            r("ram", b, 0.1, 3.7, -0.58);
            let w = new Group();
            (w.add(
              p(3.7, 1.3, 0.4, {
                r: 0.07,
              }),
            ),
              w.add(h(p(3.7, 1.3, 0.04, s), 0, 0, -0.215)),
              w.add(
                h(
                  p(0.06, 1.5, 0.5, {
                    rough: 0.3,
                    metal: 0.6,
                  }),
                  -1.9,
                  0,
                  0,
                ),
              ),
              w.add(h(p(0.5, 0.12, 0.2, d), 1.3, 0.69, 0)),
              w.add(
                h(u(new BoxGeometry(2.3, 0.045, 0.05), a(palette.lilac, 2.4), false), -0.35, 0.655, 0.12),
              ));
            let T = g(248, 120, (t, i, n) => {
              (t.clearRect(0, 0, i, n),
                (t.fillStyle = "#125664"),
                (t.font = `600 66px ${e.mono}`),
                (t.textAlign = "center"),
                (t.textBaseline = "middle"),
                t.fillText("GPU", i / 2, n / 2 + 4));
            });
            w.add(
              h(
                u(
                  new PlaneGeometry(0.62, 0.3),
                  new MeshBasicMaterial({
                    transparent: true,
                    map: T,
                  }),
                  false,
                ),
                0,
                0,
                0.203,
              ),
            );
            let E = [-1.05, 1.05].map((e) => {
              let t = new Group(),
                i = new Group(),
                n = u(new CylinderGeometry(0.58, 0.58, 0.05, 48), l(palette.ink), false);
              ((n.rotation.x = Math.PI / 2),
                t.add(n),
                t.add(h(c(0.58, 0.028, a(palette.lilac, 2.4)), 0, 0, 0.03)));
              for (let e = 0; e < 9; e++) {
                let t = p(0.4, 0.15, 0.02, {
                  face: palette.mid,
                  rough: 0.35,
                  shadow: false,
                });
                (t.position.set(0.31, 0, 0), (t.rotation.x = 0.55));
                let n = new Group();
                ((n.rotation.z = (e / 9) * Math.PI * 2), n.add(t), i.add(n));
              }
              let r = m(
                0.15,
                0.07,
                {
                  shadow: false,
                },
                24,
              );
              return (
                (r.rotation.x = Math.PI / 2),
                i.add(r),
                (i.position.z = 0.05),
                t.add(i),
                h(t, e, 0, 0.19),
                w.add(t),
                i
              );
            });
            r("gpu", w, -0.15, 1.72, 0.2);
            let A = new Group();
            A.add(p(1.55, 0.9, 1.6, s));
            for (let e = 0; e < 7; e++) A.add(h(p(1.1, 0.03, 0.02, d), 0, -0.27 + 0.09 * e, 0.81));
            r("psu", A, -1.5, 0.62, 0.05);
            let R = new Group();
            for (let e of [0, 0.4])
              (R.add(
                h(
                  p(1.5, 0.27, 1.15, {
                    rough: 0.32,
                    metal: 0.5,
                  }),
                  0,
                  e,
                  0,
                ),
                h(p(0.7, 0.14, 0.02, s), -0.25, e, 0.58),
              ),
                R.add(h(u(new CircleGeometry(0.035, 16), a(palette.lilac, 2.2), false), 0.58, e, 0.59)));
            return (
              r("disk", R, 1.45, 0.4, 0.1),
              {
                root: t,
                part: i,
                spin(e) {
                  E.forEach((t, i) => {
                    t.rotation.z = i ? -e : e;
                  });
                },
                live(e) {
                  for (let t of n) t.emissiveIntensity = t.userData.glow * (0.06 + 0.94 * e);
                },
              }
            );
          },
          monitor: function (e) {
            let t = new Group();
            return (
              t.add(
                h(
                  p(6.3, 3.9, 0.16, {
                    face: palette.ink,
                    r: 0.06,
                  }),
                  0,
                  3.35,
                  0,
                ),
              ),
              t.add(h(new Mesh(new PlaneGeometry(6, 3.56), e), 0, 3.35, 0.085)),
              t.add(
                h(
                  p(0.3, 1.3, 0.14, {
                    rough: 0.3,
                    metal: 0.6,
                  }),
                  0,
                  0.85,
                  -0.2,
                ),
                h(
                  p(2, 0.08, 1.1, {
                    rough: 0.3,
                    metal: 0.6,
                  }),
                  0,
                  0.04,
                  -0.1,
                ),
              ),
              t
            );
          },
          arm: function (e = {}) {
            let t = new Group(),
              i = {
                face: palette.faceDeep,
                shadow: e.shadow,
              },
              n = {
                shadow: e.shadow,
              },
              r = {
                face: palette.lilac,
                glow: 0.55,
                shadow: e.shadow,
              },
              a = h(
                c(
                  0.6,
                  0.02,
                  l(palette.lilac, 1, {
                    glow: 1.6,
                  }),
                ),
                0,
                0.165,
                0,
              );
            ((a.rotation.x = Math.PI / 2),
              t.add(h(m(0.66, 0.16, i), 0, 0.08, 0), h(m(0.56, 0.1, n), 0, 0.2, 0), a));
            let s = new Group();
            (t.add(s), s.add(h(m(0.4, 0.56, n), 0, 0.5, 0), h(m(0.42, 0.06, i), 0, 0.27, 0)));
            let o = h(new Group(), 0, 1.05, 0);
            s.add(o);
            let u = (e, t, i) => {
                let n = m(e, t, i, 36);
                return ((n.rotation.x = Math.PI / 2), n);
              },
              d = (e, t) => {
                let n = new Group();
                return (n.add(u(e, t, i), u(0.62 * e, t + 0.03, r)), n);
              };
            (o.add(d(0.34, 0.78)),
              o.add(
                h(
                  p(2.3, 0.34, 0.36, {
                    r: 0.1,
                    ...n,
                  }),
                  1.15,
                  0,
                  0,
                ),
                h(p(1.15, 0.05, 0.37, i), 1.15, 0, 0),
              ));
            let f = h(new Group(), 2.3, 0, 0);
            (o.add(f),
              f.add(d(0.27, 0.62)),
              f.add(
                h(
                  p(2.1, 0.27, 0.28, {
                    r: 0.08,
                    ...n,
                  }),
                  1.05,
                  0,
                  0,
                ),
                h(p(1.05, 0.04, 0.29, i), 1.05, 0, 0),
              ));
            let g = h(new Group(), 2.1, 0, 0);
            (f.add(g),
              g.add(d(0.2, 0.44)),
              g.add(h(p(0.16, 0.3, 0.16, i), 0, -0.2, 0), h(p(0.62, 0.1, 0.34, i), 0, -0.36, 0)));
            let v = [-1, 1].map((e) => {
              let t = new Group();
              return (
                t.add(p(0.07, 0.3, 0.26, i), h(p(0.02, 0.2, 0.2, r), -(0.04 * e), -0.03, 0)),
                h(t, 0.28 * e, -0.55, 0)
              );
            });
            g.add(...v);
            let _ = {
              root: t,
              pose(e, t = 0) {
                let i = Math.atan2(e[2], e[0]),
                  n = Math.hypot(e[0], e[2]),
                  r = e[1] + 0.62 - 1.05,
                  a = Math.min(Math.hypot(n, r), 4.4 - 0.02),
                  l =
                    Math.atan2(r, n) +
                    Math.acos(Math.max(-1, Math.min(1, (2.3 * 2.3 + a * a - 4.41) / (4.6 * a)))),
                  h = -(Math.PI - Math.acos(Math.max(-1, Math.min(1, (2.3 * 2.3 + 4.41 - a * a) / 9.66))));
                ((s.rotation.y = -i), (o.rotation.z = l), (f.rotation.z = h), (g.rotation.z = -(l + h)));
                let u = 0.31 - 0.085 * t;
                return ((v[0].position.x = -u), (v[1].position.x = u), _);
              },
            };
            return _.pose([2.4, 2, 0], 0);
          },
          block: (e = {}) =>
            p(0.42, 0.42, 0.42, {
              r: 0.045,
              ...e,
            }),
          feeder: function () {
            let e = new Group();
            return (
              e.add(
                h(
                  p(0.86, 0.52, 0.86, {
                    face: palette.faceDeep,
                    r: 0.06,
                  }),
                  0,
                  0.26,
                  0,
                ),
              ),
              e.add(
                h(
                  p(0.6, 0.02, 0.6, {
                    face: palette.ink,
                  }),
                  0,
                  0.526,
                  0,
                ),
              ),
              e.add(
                h(
                  p(0.9, 0.03, 0.9, {
                    face: palette.lilac,
                    glow: 0.9,
                  }),
                  0,
                  0.05,
                  0,
                ),
              ),
              e
            );
          },
          floor: function (e = 40, t = 1, i = 5, n = true) {
            let r = new Group(),
              a = [],
              s = [];
            for (let n = -e; n <= e; n += t)
              (Math.round(n / t) % i == 0 ? s : a).push(-e, 0, n, e, 0, n, n, 0, -e, n, 0, e);
            for (let [e, t] of [
              [a, 0.07],
              [s, 0.17],
            ]) {
              let i = new BufferGeometry();
              (i.setAttribute("position", new Float32BufferAttribute(e, 3)),
                r.add(
                  new LineSegments(
                    i,
                    new LineBasicMaterial({
                      color: palette.white,
                      transparent: true,
                      opacity: t,
                    }),
                  ),
                ));
            }
            if (n) {
              let t = new Mesh(
                new PlaneGeometry(2.5 * e, 2.5 * e),
                new ShadowMaterial({
                  color: 0x052930,
                  opacity: 0.5,
                }),
              );
              ((t.rotation.x = -Math.PI / 2), (t.position.y = -0.004), (t.receiveShadow = true), r.add(t));
            }
            return r;
          },
          setLineScale(e) {
            for (let { m: t, w: r } of ((n = e), i)) t.linewidth = r * e;
          },
          dispose() {
            (t.forEach((e) => e.dispose()), t.clear(), r.forEach((e) => e.dispose()));
          },
        };
      })({
        mono: i.mono,
      }),
      e9 = [],
      e7 = new THREE.Scene(),
      te = new THREE.Color(palette.ground);
    e7.background = te;
    let tt = new THREE.Fog(palette.ground, 30, 90);
    e7.fog = tt;
    let ti = new THREE.PMREMGenerator(n),
      tn = new RoomEnvironment(),
      tr = ti.fromScene(tn, 0.04);
    (tn.dispose(),
      ti.dispose(),
      e9.push(tr),
      (e7.environment = tr.texture),
      (e7.environmentIntensity = 0.32));
    let ta = new THREE.HemisphereLight(0xe6fbff, 0x1a7486, 1),
      ts = new THREE.DirectionalLight(0xffffff, 1.42);
    ts.castShadow = true;
    let to = e6 ? 1024 : 2048;
    (ts.shadow.mapSize.set(to, to),
      (ts.shadow.bias = -4e-4),
      (ts.shadow.normalBias = 0.035),
      (ts.shadow.radius = 4));
    let tl = new THREE.DirectionalLight(0xa8f0ff, 2);
    (tl.position.set(-9, 6.5, -10), e7.add(ta, ts, ts.target, tl));
    let th = e8.floor(60, 1, 5);
    e7.add(th);
    let tu = th.children
        .filter((e) => true === e.isLineSegments)
        .map((e) => ({
          m: e.material,
          op: e.material.opacity,
        })),
      tc = new THREE.Vector3(0.44, 0.78, 0.44),
      td = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 170),
      tp = 1,
      tf = 1,
      tm = 1,
      tg = {
        cx: 0.5,
        uw: 0.92,
        uh: 0.88,
      },
      tv = 20,
      t_ = (e, t) => {
        let i = Math.max(
          0.6,
          Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(26e5 / Math.max(1, e * t))) * tm,
        );
        return e6 ? Math.min(1, i) : i;
      },
      tx = new THREE.Vector3(),
      ty = (e, t, i) => (tx.set(e, t, i).project(td), [(0.5 * tx.x + 0.5) * tp, (-(0.5 * tx.y) + 0.5) * tf]),
      tS = new Map(),
      tM = (e, t, i = "") => {
        let n = document.createElement("div");
        return ((n.className = t), (n.innerHTML = i), e.appendChild(n), n);
      };
    function tb(e, t, i, n, r = 0.5, a = 0.5, s = 0) {
      let o = tS.get(e) ?? {
          a: "",
          t: "",
        },
        l = saturate(n).toFixed(3);
      if (
        (o.a !== l &&
          ((e.style.opacity = l), (e.style.visibility = n > 0.004 ? "visible" : "hidden"), (o.a = l)),
        n > 0.004)
      ) {
        let n = `translate3d(${t.toFixed(1)}px,${(i + s).toFixed(1)}px,0) translate(${-(100 * r)}%,${-(100 * a)}%)`;
        o.t !== n && ((e.style.transform = n), (o.t = n));
      }
      tS.set(e, o);
    }
    let tw = (e) => {
        let i = tM(t, `hb-sbl-layer is-${e}`);
        return ((i.hidden = true), i);
      },
      tT = (e, t, i, n, r, a) => {
        (e.beginPath(), "function" == typeof e.roundRect ? e.roundRect(t, i, n, r, a) : e.rect(t, i, n, r));
      },
      tE = [
        ((eT = new THREE.Group()),
        (eE = tw("pause")),
        (eA = e8.machine()),
        eT.add(eA.root),
        ((eR = document.createElement("canvas")).width = 704),
        (eR.height = Math.round(760 * 0.55)),
        ((eC = new THREE.CanvasTexture(eR)).colorSpace = THREE.SRGBColorSpace),
        (eC.anisotropy = 4),
        e9.push(eC),
        (eP = new THREE.MeshBasicMaterial({
          map: eC,
          toneMapped: false,
        })),
        (eI = e8.monitor(eP)),
        e8.at(eI, 7, 0, -0.3),
        (eI.rotation.y = -0.3),
        eT.add(eI),
        (eL = new THREE.WebGLRenderTarget(e6 ? 448 : 640, e6 ? 252 : 360, {
          samples: 4 * !e6,
        })),
        e9.push(eL),
        (eN = new THREE.MeshBasicMaterial({
          map: eL.texture,
          toneMapped: false,
        })),
        (eD = new THREE.Mesh(new THREE.PlaneGeometry(4.125, (496 / 760) * 3.56), eN)).position.set(
          -0.1375 * 6,
          (0.5 - 326 / 760) * 3.56 + 3.35,
          0.088,
        ),
        eI.add(eD),
        (eO = (eU = (e) => {
          let t = e8.drawn(256, 256, (t, i) => {
              let n = i / 2;
              (t.clearRect(0, 0, i, i),
                t.beginPath(),
                t.arc(n, n, 108, 0, 7),
                (t.fillStyle = "rgba(9,41,47,0.82)"),
                t.fill(),
                (t.strokeStyle = "rgba(255,255,255,0.92)"),
                (t.lineWidth = 6),
                t.stroke(),
                (t.fillStyle = "#fff"),
                "pause" === e
                  ? (tT(t, n - 40, n - 46, 25, 92, 6), t.fill(), tT(t, n + 15, n - 46, 25, 92, 6))
                  : (t.beginPath(),
                    t.moveTo(n - 28, n - 48),
                    t.lineTo(n + 50, n),
                    t.lineTo(n - 28, n + 48),
                    t.closePath()),
                t.fill());
            }),
            i = new THREE.MeshBasicMaterial({
              map: t,
              transparent: true,
              depthWrite: false,
              toneMapped: false,
            }),
            n = (0.14375 * 768) / 108,
            r = new THREE.Mesh(new THREE.PlaneGeometry(n, n), i);
          return (
            r.position.set(eD.position.x, eD.position.y, 0.094),
            (r.renderOrder = 2),
            (r.visible = false),
            eI.add(r),
            {
              mm: r,
              mat: i,
            }
          );
        })("pause")),
        (eF = eU("play")),
        ((eB = new THREE.Group()).position.z = -1e3),
        eT.add(eB),
        eB.add(e8.floor(16, 1, 4, false)),
        (ez = e8.arm({
          shadow: false,
        })),
        eB.add(ez.root),
        (ek = h1(
          (eG = [
            [2.9, 0.9],
            [2.9, 0.3],
            [2.9, -0.3],
            [3.45, 0.9],
            [3.45, 0.3],
            [3.45, -0.3],
          ].map(([e, t]) => [e, 0.22, t])),
          [0, 1, 2, 3, 4, 5].map((e) => ({
            b: e,
            to: e < 4 ? [-0.3, 0.22 + 0.42 * e, 2.9] : [0.45, 0.22 + 0.42 * (e - 4), 2.9 - 0.2],
          })),
        )),
        (eV = eG.map((e, t) => {
          let i = e8.block(
            t % 3 == 1
              ? {
                  edge: palette.lilac,
                  shadow: false,
                }
              : {
                  shadow: false,
                },
          );
          return (eB.add(i), i);
        })),
        eB.add(
          e8.at(
            e8.box(1.6, 0.02, 2.2, {
              wire: true,
              op: 0.6,
            }),
            3.18,
            0.01,
            0.3,
          ),
          e8.at(
            e8.box(0.9, 0.02, 0.9, {
              wire: true,
              edge: palette.lilac,
            }),
            -0.3,
            0.01,
            2.9,
          ),
        ),
        (eH = new THREE.PerspectiveCamera(30, 880 / 496, 0.1, 100)).position.set(8, 4.4, -990.4),
        eH.lookAt(1.25, 1.25, -998.7),
        eH.updateMatrixWorld(),
        (eX = new THREE.Color(0x115360)),
        (ej = new THREE.MeshBasicMaterial({
          color: new THREE.Color(palette.lilac).multiplyScalar(1.6),
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide,
          depthWrite: false,
          toneMapped: false,
        })),
        ((eq = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.9), ej)).rotation.y = Math.PI / 2),
        (eq.visible = false),
        eT.add(eq),
        (eY = eR.getContext("2d")),
        (eZ = SceneText.labels.screen),
        (eJ = (e, t, n, r, a, s, o = "left") => {
          ((eY.font = `${a} ${r}px ${i.mono}`),
            (eY.fillStyle = s),
            (eY.textAlign = o),
            (eY.textBaseline = "middle"),
            eY.fillText(e, t, n));
        }),
        (eK = (e) => 1 - Math.exp(-3.4 * e) + 0.05 * (hK(Math.floor(90 * e), 7) - 0.5) * (1 - 0.6 * e)),
        (e$ = tM(eE, "hb-sbl-chip", `<i aria-hidden="true"></i>${SceneText.labels.saved}`)),
        (eQ = ek.steps[2].k.carry + 0.42 * (ek.steps[2].k.lower - ek.steps[2].k.carry) - 2.4),
        (e0 = 0 / 0),
        (e1 = true),
        (e2 = -1),
        (e3 = ""),
        {
          group: eT,
          layer: eE,
          frame: {
            w: 13.8,
            h: 6.4,
            cy: 0.5,
          },
          shade: {
            c: [3.6, 0, 0],
            s: 8.5,
          },
          update(e, t) {
            let i = e < 2.4 ? e : e < 4.8 ? 2.4 : 2.4 + (e - 4.8),
              n = eQ + i,
              r = saturate((e - 2.4) / 0.25) * (1 - saturate((e - 4.8) / 0.3));
            if (n !== e0) {
              let e = sampleArm(ek, n);
              (ez.pose(e.tip, e.grip),
                eV.forEach((t, i) => t.position.set(...e.pos[i])),
                (e0 = n),
                (e1 = true));
            }
            let a = saturate((e - 2.4 + 0.25) / 0.3),
              s = saturate((e - 4.8 - 0.45) / 0.3),
              o = `${r > 0.5}`,
              l = (e) => e > 0 && e < 1;
            ((e < e2 || e - e2 >= 1 / 12 || l(a) || l(s) || o !== e3) &&
              (!(function (e) {
                (eY.setTransform(0.55, 0, 0, 0.55, 0, 0),
                  (eY.fillStyle = "#09292f"),
                  eY.fillRect(0, 0, 1280, 760),
                  (eY.fillStyle = "#0f434d"),
                  eY.fillRect(0, 0, 1280, 58));
                for (let e = 0; e < 3; e++)
                  ((eY.fillStyle = "rgba(255,255,255,0.22)"),
                    eY.beginPath(),
                    eY.arc(32 + 24 * e, 29, 6.5, 0, 7),
                    eY.fill());
                (eJ(eZ.file, 112, 30, 23, 500, "#e7fbff"),
                  eJ(eZ.run, 236, 30, 23, 400, "rgba(231,251,255,0.5)"));
                let t = e.paused > 0.5;
                (tT(eY, 1084, 13, 172, 32, 16),
                  (eY.fillStyle = t ? "rgba(255,255,255,0.12)" : "rgba(29,182,202,0.2)"),
                  eY.fill(),
                  t
                    ? ((eY.fillStyle = "#fff"),
                      eY.fillRect(1104, 21, 4.5, 16),
                      eY.fillRect(1113, 21, 4.5, 16))
                    : ((eY.fillStyle = "#1db6ca"), eY.beginPath(), eY.arc(1108, 29, 6, 0, 7), eY.fill()),
                  eJ(t ? eZ.paused : eZ.training, 1128, 30, 20, 500, t ? "#fff" : "#c8f6ff"),
                  tT(eY, 24, 78, 880, 496, 12),
                  (eY.fillStyle = "#115360"),
                  eY.fill(),
                  tT(eY, 924, 78, 332, 238, 12),
                  (eY.fillStyle = "#0d3c45"),
                  eY.fill(),
                  eJ(eZ.reward, 944, 104, 18, 400, "rgba(255,255,255,0.62)"),
                  (eY.strokeStyle = "rgba(255,255,255,0.08)"),
                  (eY.lineWidth = 1));
                for (let e = 1; e < 4; e++)
                  (eY.beginPath(), eY.moveTo(944, 130 + 40 * e), eY.lineTo(1236, 130 + 40 * e), eY.stroke());
                let i = (e) => 944 + 292 * e,
                  n = (e) => 292 - 146 * e;
                eY.beginPath();
                for (let t = 0; t <= 90; t++) {
                  let r = (t / 90) * e.run;
                  t ? eY.lineTo(i(r), n(eK(r))) : eY.moveTo(i(r), n(eK(r)));
                }
                ((eY.strokeStyle = "#1db6ca"),
                  (eY.lineWidth = 3),
                  (eY.lineJoin = "round"),
                  eY.stroke(),
                  (eY.fillStyle = "#fff"),
                  eY.beginPath(),
                  eY.arc(i(e.run), n(eK(e.run)), 6, 0, 7),
                  eY.fill(),
                  tT(eY, 924, 330, 332, 244, 12),
                  (eY.fillStyle = "#0d3c45"),
                  eY.fill(),
                  eJ(eZ.memory, 944, 358, 18, 400, "rgba(255,255,255,0.62)"));
                let r = Math.floor(1.6 * e.tau);
                for (let e = 0; e < 3; e++)
                  for (let t = 0; t < 10; t++) {
                    let i = [0.3, 0.52, 0.76, 1][
                      Math.floor(4 * hK(t + 13 * e, 3 + (0.3 > hK(t, e + 50) ? r : 0)))
                    ];
                    ((eY.fillStyle = `rgba(29,182,202,${i})`),
                      eY.fillRect(944 + 29.8 * t, 390 + 56 * e, 24, 46));
                  }
                (e.saved > 0 &&
                  ((eY.globalAlpha = e.saved),
                  tT(eY, 934, 380, 312, 182, 8),
                  (eY.strokeStyle = "#fff"),
                  (eY.lineWidth = 2.5),
                  eY.stroke(),
                  tT(eY, 1078, 342, 160, 32, 16),
                  (eY.fillStyle = "#fff"),
                  eY.fill(),
                  (eY.strokeStyle = "#087087"),
                  (eY.lineWidth = 3),
                  (eY.lineCap = "round"),
                  eY.beginPath(),
                  eY.moveTo(1094, 358),
                  eY.lineTo(1101, 365),
                  eY.lineTo(1113, 351),
                  eY.stroke(),
                  eJ(eZ.saved, 1124, 359, 17, 500, "#087087"),
                  (eY.globalAlpha = 1)),
                  eJ(eZ.progress, 26, 618, 18, 400, "rgba(255,255,255,0.62)"));
                if (
                  (tT(eY, 24, 652, 1232, 12, 6),
                  (eY.fillStyle = "rgba(255,255,255,0.12)"),
                  eY.fill(),
                  tT(eY, 24, 652, 1232 * e.run, 12, 6),
                  (eY.fillStyle = "#1db6ca"),
                  eY.fill(),
                  (eY.fillStyle = "#fff"),
                  eY.beginPath(),
                  eY.arc(24 + 1232 * e.run, 658, 11, 0, 7),
                  eY.fill(),
                  e.mark > 0)
                ) {
                  let t = 640;
                  ((eY.globalAlpha = e.mark),
                    (eY.strokeStyle = "#fff"),
                    (eY.lineWidth = 2.5),
                    eY.beginPath(),
                    eY.moveTo(t, 638),
                    eY.lineTo(t, 714),
                    eY.stroke(),
                    eJ(eZ.here, t + 16, 698, 25, 500, "#fff"),
                    (eY.globalAlpha = 1));
                }
                for (let e = 0; e <= 10; e++)
                  ((eY.fillStyle = "rgba(255,255,255,0.25)"),
                    eY.fillRect(24 + (1232 * e) / 10 - 1, 678, 2, e % 5 ? 8 : 14));
                (e.paused > 0 &&
                  ((eY.fillStyle = `rgba(5,26,30,${0.52 * e.paused})`), eY.fillRect(0, 58, 1280, 702)),
                  (eC.needsUpdate = true));
              })({
                tau: n,
                run: 0.5 + (i - 2.4) * 0.011,
                paused: r,
                saved: a,
                mark: s,
              }),
              (e2 = e),
              (e3 = o)),
              eP.color.setScalar(1 - 0.18 * r),
              eN.color.setScalar(1 - 0.5 * r));
            let h = (t) => 0.82 + 0.18 * hY(saturate((e - t) / 0.32)),
              u = e >= 2.4 && e < 4.8 ? saturate((e - 2.4) / 0.1) : 0;
            ((eO.mm.visible = u > 0), (eO.mat.opacity = u), eO.mm.scale.setScalar(h(2.4)));
            let c = e >= 4.8 ? saturate((e - 4.8) / 0.08) * (1 - saturate((e - 4.8 - 0.55) / 0.35)) : 0;
            ((eF.mm.visible = c > 0),
              (eF.mat.opacity = c),
              eF.mm.scale.setScalar(h(4.8)),
              eA.spin(
                ((e) => {
                  let t = Math.min(e, 2.4);
                  if (e > 2.4) {
                    let i = Math.min(e - 2.4, 1.5);
                    t += i - (i * i) / 3;
                  }
                  if (e > 4.8) {
                    let i = e - 4.8;
                    t += i < 0.9 ? (i * i) / 1.8 : 0.45 + (i - 0.9);
                  }
                  return 13 * t;
                })(e),
              ),
              eA.live(
                1 -
                  smoothstep(saturate((e - 2.4 - 0.15) / 0.9)) * (1 - smoothstep(saturate((e - 4.8) / 0.5))),
              ));
            let d = saturate((e - 1.25) / 0.9);
            ((eq.visible = d > 0 && d < 1), eq.position.set(lerp(-2.1, 1.8, smoothstep(d)), 1.84, 0.62));
            let p = smoothstep(saturate((e - 2.4) / 1.2)) * (1 - smoothstep(saturate((e - 4.8) / 1.1)));
            (t.bg.lerp(h6, 0.6 * p),
              (t.key = 1.42 * (1 - 0.62 * p)),
              (t.fill = 1 - 0.45 * p),
              (t.rim = 2 * (1 - 0.3 * p)),
              (t.turn = 0.9 * smoothstep(saturate((e - 2.4) / 2.4))));
            let f =
              smoothstep(saturate((e - 2.4 + 0.7) / 1.4)) * (1 - smoothstep(saturate((e - 4.8 - 0.3) / 1.6)));
            return {
              tgt: [lerp(3.7, 3.9, f), lerp(2.55, 2.65, f), 0],
              zoom: lerp(1, 0.9, f),
              az: 0.2 - 0.012 * e,
              el: lerp(0.16, 0.13, f),
            };
          },
          overlay(e) {
            let [t, i] = ty(-0.15, 2.48, 0.7);
            tb(
              e$,
              t,
              i - 6,
              saturate((e - 2.4 + 0.2) / 0.3) * (1 - saturate((e - 4.8 - 0.1) / 0.3)),
              0.5,
              1,
              (1 - hj(saturate((e - 2.4 + 0.2) / 0.5))) * 10,
            );
          },
          beforeRender() {
            if (!e1) return;
            e1 = false;
            let e = tt.near,
              t = tt.far,
              i = te.clone();
            ((tt.near = 1e4),
              (tt.far = 2e4),
              te.copy(eX),
              n.setRenderTarget(eL),
              n.render(e7, eH),
              n.setRenderTarget(null),
              (tt.near = e),
              (tt.far = t),
              te.copy(i));
          },
        }),
        ((r = new THREE.Group()),
        (a = tw("never")),
        (s = [-1.6, 0.73, 1.3]),
        (o = (e) => 0.22 + 0.42 * e),
        (l = (e) => [1.9, o(e), 0.7]),
        (h = (e) => Math.max(2.3, o(e) + 0.85)),
        (u = [1.5, 3.3, 0.5]),
        (c = [1, 0.34, 2.5]),
        (p = (d = (e, t) => {
          let i = new THREE.Group(),
            n = e8.arm();
          (i.add(
            n.root,
            e8.at(e8.feeder(), s[0], 0, s[2]),
            e8.at(
              e8.box(6.6, 0.02, 5.6, {
                wire: true,
                op: 0.5,
                lw: 1.8,
              }),
              0.2,
              0.01,
              0.9,
            ),
          ),
            (i.position.x = e),
            r.add(i));
          let a = Array.from(
            {
              length: 10,
            },
            (e, n) => {
              let r = e8.block(t(n));
              return ((r.visible = false), i.add(r), r);
            },
          );
          return {
            g: i,
            a: n,
            pool: a,
          };
        })(4.7, (e) =>
          9 === e
            ? {
                edge: palette.lilac,
              }
            : {},
        )),
        (m = d(-4.7, (e) =>
          e % 3 == 1
            ? {
                edge: palette.lilac,
              }
            : {},
        )).g.add(
          e8.at(
            e8.box(1, 0.02, 1, {
              wire: true,
              edge: palette.lilac,
            }),
            1.9,
            0.01,
            0.7,
          ),
        ),
        (g = []),
        (v = new Map()),
        (_ = new THREE.Color(0x619fab)),
        m.g.traverse((e) => {
          let t = e.material;
          if (!e.isMesh || !t || !t.isMeshStandardMaterial) return;
          let i = v.get(t);
          (i ||
            ((i = t.clone()).color.lerp(_, 0.62),
            v.set(t, i),
            g.push({
              m: i,
              glow: i.emissiveIntensity,
              color: i.color.clone(),
            })),
            (e.material = i));
        }),
        (x = Math.random().toString(36).slice(2, 8)),
        (y = Array.from(
          {
            length: 8,
          },
          (e, t) => {
            let i = (t / 8) * Math.PI * 2,
              n = Math.cos(i),
              r = Math.sin(i);
            return `<line x1="${(21 * n).toFixed(2)}" y1="${(21 * r).toFixed(2)}" x2="${(28 * n).toFixed(2)}" y2="${(28 * r).toFixed(2)}"/>`;
          },
        ).join("")),
        (S = {
          x: -164,
          y: -160,
          w: 328,
          h: 170,
        }),
        (b = (M = tM(
          a,
          "hb-sbl-sky",
          `<svg viewBox="${S.x} ${S.y} ${S.w} ${S.h}" fill="none" aria-hidden="true"><defs><clipPath id="sbl-above-${x}"><rect x="${S.x}" y="${S.y}" width="${S.w}" height="${-S.y}"/></clipPath><mask id="sbl-moon-${x}"><circle r="15" fill="#fff"/><circle cx="7" cy="-5" r="12.5" fill="#000"/></mask></defs><path d="M -120 0 A 120 120 0 0 1 120 0" stroke="#fff" stroke-opacity="0.3" stroke-width="1.6" stroke-dasharray="1.5 8" stroke-linecap="round"/><line x1="-156" y1="0" x2="156" y2="0" stroke="#fff" stroke-opacity="0.4" stroke-width="1.6" stroke-linecap="round"/><g clip-path="url(#sbl-above-${x})"><g data-k="sun"><circle r="13" fill="#fff"/><g stroke="#fff" stroke-width="3" stroke-linecap="round">${y}</g></g><g data-k="moon"><circle r="15" fill="#fff" mask="url(#sbl-moon-${x})"/></g></g></svg>`,
        )).querySelector("svg")),
        (w = M.querySelector("[data-k=sun]")),
        (T = M.querySelector("[data-k=moon]")),
        (E = (e, t) => {
          let i = Math.sin(t);
          (e.setAttribute(
            "transform",
            `translate(${(-120 * Math.cos(t)).toFixed(2)} ${(-120 * i).toFixed(2)})`,
          ),
            e.setAttribute("opacity", saturate((i + 0.02) / 0.2).toFixed(3)));
        }),
        (A = tM(a, "hb-sbl-lab is-dim", SceneText.labels.other)),
        (R = tM(a, "hb-sbl-lab", SceneText.labels.ours)),
        (C = tM(a, "hb-sbl-chip", SceneText.labels.stopped)),
        (I = (P = 2.9 - 2.058) + 2.1),
        (L = 6.3 - 9.96 * 0.72),
        (N = (e, t, i, n, r, a, o = 0) => {
          let l = (t - i) / n,
            h = Math.floor(l) + o,
            u = l - Math.floor(l),
            c = (function (e, t, i, n, r, a = r) {
              let s = (e, t = r) => [e[0], t, e[2]];
              if (e < 0.24)
                return {
                  tip: hQ(s(t, a), s(i), smootherstep(e / 0.24)),
                  grip: 0,
                  where: "feed",
                };
              if (e < 0.35)
                return {
                  tip: lerpVector(s(i), i, smootherstep((e - 0.24) / (0.35 - 0.24))),
                  grip: 0,
                  where: "feed",
                };
              if (e < 0.42)
                return {
                  tip: i,
                  grip: smootherstep((e - 0.35) / 0.07),
                  where: "feed",
                };
              if (e < 0.53)
                return {
                  tip: lerpVector(i, s(i), smootherstep((e - 0.42) / (0.53 - 0.42))),
                  grip: 1,
                  where: "hand",
                };
              if (e < 0.79) {
                let t = smootherstep((e - 0.53) / 0.26),
                  r = hQ(s(i), s(n), t);
                return (
                  (r[1] += 0.22 * Math.sin(Math.PI * t)),
                  {
                    tip: r,
                    grip: 1,
                    where: "hand",
                  }
                );
              }
              return e < 0.91
                ? {
                    tip: lerpVector(s(n), n, smootherstep((e - 0.79) / 0.12)),
                    grip: 1,
                    where: "hand",
                  }
                : e < 0.96
                  ? {
                      tip: n,
                      grip: 1 - smootherstep((e - 0.91) / (0.96 - 0.91)),
                      where: "down",
                    }
                  : {
                      tip: lerpVector(n, s(n), smootherstep((e - 0.96) / (1 - 0.96))),
                      grip: 0,
                      where: "down",
                    };
            })(u, r(Math.max(0, h - 1)), s, r(Math.max(0, h)), a(h), a(h - 1));
          return (
            e.pool.forEach((e, t) => {
              ((e.visible = t <= h),
                t < h || "down" === c.where
                  ? e.position.set(...r(t))
                  : "hand" === c.where
                    ? e.position.set(...c.tip)
                    : e.position.set(s[0], s[1] - (1 - smootherstep(u / 0.2)) * 0.42, s[2]));
            }),
            c
          );
        }),
        (D = 0),
        (U = 0),
        {
          group: r,
          layer: a,
          frame: {
            w: 17.6,
            h: 10.6,
            cy: 0.5,
          },
          shade: {
            c: [0.3, 0, 0.8],
            s: 10,
          },
          update(e, t) {
            let i = N(
                p,
                Math.min(e, L + 0.72 * 10 - 0.001),
                L,
                0.72,
                (e) =>
                  ((e) => {
                    let t = 0,
                      i = e;
                    for (; i >= 4 - t;) ((i -= 4 - t), t++);
                    return [0.72 + (i + t / 2) * 0.4347, o(t), 1.95];
                  })(Math.min(e, 9)),
                () => 2.75,
              ),
              n = saturate((e - (L + 0.72 * 10)) / 0.7);
            p.a.pose(n > 0 ? hQ(i.tip, u, smootherstep(n)) : i.tip, i.grip);
            let r = N(m, Math.min(e, I - 0.001), P, 1.05, l, h, 2);
            m.pool.forEach((e, t) => {
              t > 3 && (e.visible = false);
            });
            let a = saturate((e - 3 - 0.3) / 0.95),
              s = a >= 1 ? 0.1 * Math.sin(Math.PI * saturate((e - 3 - 1.25) / 0.3)) : 0,
              d = hQ(r.tip, c, a * a);
            for (let t of ((d[1] += s), m.a.pose(d, 0), (U = smoothstep(saturate((e - 3) / 0.35))), g))
              ((t.m.emissiveIntensity = t.glow * (1 - U)),
                t.m.color.copy(t.color).multiplyScalar(1 - 0.22 * U));
            let f =
              1 - smoothstep(saturate((Math.sin((D = (Math.PI / 12) * (1 + (24 * e) / 3))) + 0.25) / 0.5));
            return (
              t.bg.lerp(h8, 0.7 * f),
              (t.key = 1.42 * (1 - 0.7 * f)),
              (t.fill = 1 - 0.5 * f),
              (t.rim = 2 * (1 - 0.4 * f)),
              (t.turn = -0.5 * Math.cos(D)),
              {
                tgt: [0.3, 2.55, 0.8],
                zoom: 1,
                az: 0.08 + 0.008 * e,
                el: 0.2,
              }
            );
          },
          overlay(e) {
            let [t, i] = ty(0.3, 6.15, 0.8);
            (E(w, D), E(T, D + Math.PI), tb(M, t, i, 1, 0.5, -S.y / S.h));
            let [n, r] = ty(-4.5, 0, 4),
              [a, s] = ty(4.9, 0, 4);
            (tb(A, n, r + 4, 1 - 0.35 * U, 0.5, 0), tb(R, a, s + 4, 1, 0.5, 0));
            let [o, l] = ty(-4.7 + 0.6, 3.1, 0.6);
            tb(
              C,
              o,
              l,
              saturate((e - 3 - 0.15) / 0.3),
              0.5,
              1,
              (1 - hj(saturate((e - 3 - 0.15) / 0.5))) * 10,
            );
          },
          resize() {
            let e = Math.max(46, Math.min(110, 0.11 * tf));
            ((b.style.width = `${((S.w * e) / 120).toFixed(1)}px`),
              (b.style.height = `${((S.h * e) / 120).toFixed(1)}px`));
          },
        }),
        (function () {
          let e = new THREE.Group(),
            t = tw("fork"),
            i = [2.7, 0.62, 0.7],
            n = [i[0], 2.3, i[2]],
            r = [
              [0, [2.1, 2.3, -0.4]],
              [0.65, n],
              [1, i],
              [1.3, i],
              [1.75, n],
            ],
            a = [
              [0, [0, 0, 0]],
              [1, [0, 0, 0]],
              [1.2, [1, 0, 0]],
            ],
            s = (e, t) => {
              if (t <= e[0][0]) return e[0][1];
              for (let i = 1; i < e.length; i++)
                if (t < e[i][0])
                  return lerpVector(
                    e[i - 1][1],
                    e[i][1],
                    smootherstep((t - e[i - 1][0]) / (e[i][0] - e[i - 1][0])),
                  );
              return e[e.length - 1][1];
            },
            o = [];
          for (let e = -1; e <= 1; e++)
            for (let t = -1; t <= 1; t++)
              o.push({
                i: t,
                j: e,
                ring: Math.max(Math.abs(t), Math.abs(e)),
              });
          o.sort((e, t) => e.ring - t.ring);
          let l = null,
            h = o.map((t, n) => {
              let r = new THREE.Group(),
                a = e8.arm();
              r.add(
                a.root,
                e8.box(6, 0.02, 6, {
                  wire: true,
                  op: 0.75,
                  lw: 2,
                }),
                e8.at(e8.cyl(0.34, 0.4, {}, 20), i[0], 0.2, i[2]),
              );
              let s = e8.block({
                  edge: palette.lilac,
                }),
                o = e8.box(6, 0.02, 6, {
                  wire: true,
                  edge: palette.lilac,
                  lw: 3.2,
                  op: 0.999,
                });
              ((l = o.children[0].material), r.add(s, o), e.add(r));
              let h = -1.2 + 3.6 * hK(n, 1),
                u = 1.7 + 1.8 * hK(n, 2),
                c = [u * Math.cos(h), 0.22, u * Math.sin(h)];
              return {
                ...t,
                g: r,
                a,
                part: s,
                glow: o,
                k: n,
                dest: c,
                drop: 0.45 > hK(n, 3) ? 0.3 + 1.6 * hK(n, 4) : 0,
                toss: 0.3 > hK(n, 5) ? [(hK(n, 6) - 0.5) * 5, (hK(n, 7) - 0.5) * 5] : [0, 0],
                pace: 0.75 + 0.7 * hK(n, 8),
              };
            });
          return {
            group: e,
            layer: t,
            frame: {
              w: 27,
              h: 18,
              cy: 0.5,
            },
            shade: {
              c: [0, 0, 0],
              s: 13.5,
            },
            update(e, t) {
              let o = s(r, e),
                u = s(a, e)[0],
                c = e >= 1.2,
                d = 0;
              for (let t of h) {
                let r = 0 === t.ring ? -1 / 0 : 2 + 0.05 * t.k,
                  a = hj(saturate((e - r) / 1));
                ((t.g.visible = e >= r), t.g.position.set(t.i * a * 7.2, 0, t.j * a * 7.2));
                let s = (e - 4) * t.pace,
                  l = o,
                  h = u,
                  p = c ? o : i;
                if (s > 0) {
                  let e = [t.dest[0], 2.3, t.dest[2]],
                    i = [t.dest[0], t.dest[1] + t.drop, t.dest[2]];
                  if (
                    ((l =
                      s < 0.9
                        ? lerpVector(n, e, smootherstep(s / 0.9))
                        : s < 1.3
                          ? lerpVector(e, i, smootherstep((s - 0.9) / 0.4))
                          : s < 1.5
                            ? i
                            : lerpVector(i, e, smootherstep((s - 1.5) / 0.4))),
                    (h = s < 1.3 ? 1 : 1 - smootherstep((s - 1.3) / 0.15)),
                    s < 1.3)
                  )
                    p = l;
                  else {
                    let e = (s - 1.3) / t.pace,
                      n = Math.min(e, Math.sqrt((2 * t.drop) / 13) + 0.25);
                    p = [i[0] + t.toss[0] * n, Math.max(t.dest[1], i[1] - 6.5 * e * e), i[2] + t.toss[1] * n];
                  }
                }
                (t.a.pose(l, h), t.part.position.set(...p));
                let f = Math.max(
                  Math.sin(Math.PI * saturate((e - 3.15) / 0.55)),
                  Math.sin(Math.PI * saturate((e - 3.15 - 0.6) / 0.55)),
                  0 === t.ring ? Math.sin(Math.PI * saturate((e - 1.2) / 0.7)) : 0,
                );
                ((t.glow.visible = f > 0.01), t.glow.scale.setScalar(1 + 0.04 * f), (d = Math.max(d, f)));
              }
              l && (l.opacity = d);
              let p = hq(saturate((e - 2 + 0.2) / 1.9));
              return (
                (t.grid = 1 - 0.45 * p),
                {
                  tgt: [lerp(1.5, -0.7, p), lerp(1.35, 0.3, p), lerp(0.4, 1.5, p)],
                  zoom: lerp(0.36, 1, p),
                  az: lerp(0.8, 0.5, p) - 0.01 * e,
                  el: lerp(0.22, 0.6, p),
                }
              );
            },
          };
        })(),
        ((O = new THREE.Group()),
        (F = tw("rewind")),
        (B = e8.arm()),
        O.add(B.root),
        (z = [
          [2.9, 0.9],
          [2.9, 0.3],
          [2.9, -0.3],
          [3.45, 0.9],
          [3.45, 0.3],
          [3.45, -0.3],
        ].map(([e, t]) => [e, 0.22, t])),
        (G = [0, 0, 0, 0.36, 0]),
        (k = (e) => 0.22 + 0.42 * e),
        (V = h1(
          z,
          [0, 1, 2, 3].map((e) => ({
            b: e,
            to: [-0.3 + G[e], k(e), 2.9],
            slow: 0.8,
          })),
        )),
        (H = h1(
          z,
          [0, 1, 2, 3, 4].map((e) => ({
            b: e,
            to: [-0.3, k(e), 2.9],
            slow: 0.8,
          })),
        )),
        (W = z.map((e, t) => {
          let i = e8.block(
            3 === t
              ? {
                  edge: palette.lilac,
                }
              : {},
          );
          return (O.add(i), i);
        })),
        O.add(
          e8.at(
            e8.box(1.6, 0.02, 2.2, {
              wire: true,
              op: 0.6,
            }),
            3.18,
            0.01,
            0.3,
          ),
          e8.at(
            e8.box(0.9, 0.02, 0.9, {
              wire: true,
              edge: palette.lilac,
            }),
            -0.3,
            0.01,
            2.9,
          ),
        ),
        (X = Array.from(
          {
            length: 65,
          },
          (e, t) => [Math.cos((t / 64) * Math.PI * 2), 0, Math.sin((t / 64) * Math.PI * 2)],
        )),
        (j = e8.path(X, {
          color: palette.lilac,
          lw: 3,
        })),
        O.add(j),
        (Y = (q = (e) => V.steps[e].k.open)(1) + 0.32),
        (Z = q(1) + 0.12),
        (J = q(2) + 0.3),
        (K = q(3) + 0.1),
        ($ = (J - Y) / 1.5),
        (ee = (Q = (K - Y) / 1.5) + 0.55),
        (et = Y + 1.5 * ee),
        (er = (en = (ei = ee + 0.35) + 1) + 0.25),
        (ea = (e) =>
          e < ee
            ? Y + 1.5 * e
            : e < ei
              ? et
              : e < er
                ? lerp(et, J, hq(saturate((e - ei) / 1)))
                : J + (e - er) * 1.5),
        (es = "http://www.w3.org/2000/svg"),
        (eo = tM(F, "hb-sbl-tl")),
        (el = document.createElementNS(es, "svg")).setAttribute("aria-hidden", "true"),
        eo.appendChild(el),
        (eu = (eh = (e, t) => {
          let i = document.createElementNS(es, e);
          for (let [e, n] of Object.entries(t)) i.setAttribute(e, n);
          return (el.appendChild(i), i);
        })("path", {
          class: "is-base",
        })),
        (ec = eh("path", {
          class: "is-gone",
        })),
        (ed = eh("path", {
          class: "is-done",
        })),
        (ep = eh("path", {
          class: "is-branch",
        })),
        (ef = eh("circle", {
          class: "is-picked",
          r: "13",
        })),
        (em = [Z, J].map((e, t) => ({
          tau: e,
          dot: eh("circle", {
            class: "is-snap",
            r: "6.5",
          }),
          id: eh("text", {
            class: "is-id",
            "text-anchor": "middle",
          }),
          i: t,
        }))).forEach((e) => {
          e.id.textContent = SceneText.labels.snaps[e.i];
        }),
        (eg = eh("circle", {
          class: "is-head",
          r: "6",
        })),
        (e_ = (ev = tM(
          F,
          "hb-sbl-rewind",
          `<svg viewBox="0 0 74 44" aria-hidden="true"><g><path d="M34,2 L4,22 L34,42 Z M70,2 L40,22 L70,42 Z"/></g></svg><span>${SceneText.labels.rewind}</span>`,
        )).querySelector("g")),
        (ex = q(0) - 0.4),
        (ey = J + 4),
        (eS = 0),
        (eM = 1),
        (eb = 1),
        (ew = 18),
        {
          group: O,
          layer: F,
          frame: {
            w: 9.6,
            h: 6.6,
            cy: 0.42,
          },
          shade: {
            c: [1.2, 0, 1.3],
            s: 7.5,
          },
          update(e, t) {
            !(function (e, t) {
              let i = sampleArm(t ? H : V, e),
                n = W.map(() => 0),
                r = e - K;
              if (!t && r > 0)
                for (let e = 2; e <= 3; e++) {
                  let t = k(e),
                    a = Math.sqrt((2 * (t - 0.21)) / 13),
                    s = Math.min(r, a);
                  ((i.pos[e] = [
                    -0.3 + G[e] + (0.9 + 0.6 * e) * s,
                    Math.max(0.22, t - 6.5 * r * r),
                    2.9 + (e % 2 ? 0.32 : -0.28) * e * s,
                  ]),
                    (n[e] = -((Math.PI / 2) * Math.round(0.6 + 0.4 * e)) * smoothstep(s / a)));
                }
              (B.pose(i.tip, i.grip),
                W.forEach((e, t) => {
                  (e.position.set(...i.pos[t]), (e.rotation.z = n[t]));
                }));
            })(ea(e), e >= er);
            let i = Math.sin(Math.PI * saturate((e - ei) / 1));
            t.bg.lerp(h9, 0.38 * i);
            let n = Math.max(
              saturate((e - $) / 0.9) * (e < $ + 0.9),
              saturate((e - en) / 0.9) * (e >= en && e < en + 0.9),
            );
            ((j.visible = n > 0 && n < 1),
              j.position.set(-0.3, 0.02, 2.9),
              j.scale.setScalar(lerp(0.5, 2.8, hj(n))));
            let r = hq(saturate((e - Q + 0.5) / 0.9)) * (1 - hq(saturate((e - ei + 0.1) / 1.3)));
            return {
              tgt: [lerp(1.2, 0.7, r), lerp(1.5, 1.25, r), lerp(1.3, 2.2, r)],
              zoom: lerp(1, 0.84, r),
              az: lerp(0.66, 0.52, r) - 0.01 * e,
              el: lerp(0.2, 0.17, r),
            };
          },
          overlay(e) {
            let t = ea(e),
              i = e >= er,
              n = (e) => eS + ((e - ex) / (ey - ex)) * (eM - eS),
              r = n(J),
              a = n(t),
              s = e < ei ? t : et;
            (ed.setAttribute("d", `M${eS.toFixed(1)},${eb} H${(i ? r : a).toFixed(1)}`),
              ec.setAttribute("d", e >= ei ? `M${(i ? r : a).toFixed(1)},${eb} H${n(s).toFixed(1)}` : ""));
            let o = 1.9 * ew,
              l = Math.max(0, a - r);
            (ep.setAttribute(
              "d",
              i
                ? `M${r.toFixed(1)},${eb} C${(r + 0.45 * o).toFixed(1)},${eb} ${(r + 0.5 * o).toFixed(1)},${eb + ew} ${(r + o).toFixed(1)},${eb + ew} H${(r + o + l).toFixed(1)}`
                : "",
            ),
              eg.setAttribute("cx", (i ? r + o + l : a).toFixed(1)),
              eg.setAttribute("cy", String(i ? eb + ew : eb)),
              em.forEach((t) => {
                let i = n(t.tau),
                  r = 0 === t.i ? 1 : saturate((e - $) / 0.12),
                  a = 0 === t.i ? 1 : 0.4 + 0.6 * hY(saturate((e - $) / 0.4));
                (t.dot.setAttribute("cx", i.toFixed(1)),
                  t.dot.setAttribute("cy", String(eb)),
                  t.dot.setAttribute("r", (6.5 * a).toFixed(2)),
                  t.dot.setAttribute("opacity", r.toFixed(3)),
                  t.id.setAttribute("x", i.toFixed(1)),
                  t.id.setAttribute("y", String(eb - 16)),
                  t.id.setAttribute("opacity", (r * (1 === t.i && e >= en ? 1 : 0.8)).toFixed(3)));
              }));
            let h = saturate((e - (en - 0.1)) / 0.2);
            (ef.setAttribute("cx", r.toFixed(1)),
              ef.setAttribute("cy", String(eb)),
              ef.setAttribute("opacity", h.toFixed(3)),
              ef.setAttribute("r", (13 + 1.2 * Math.sin(6 * e) * h).toFixed(2)));
            let u = saturate((e - (ei - 0.3)) / 0.15) * (1 - saturate((e - en) / 0.15)),
              c = e >= ei && e < en;
            (tb(ev, tg.cx * tp, 0.1 * tf, u, 0.5, 0, 0),
              (e_.style.transform = `translateX(${c ? -((46 * e) % 23).toFixed(1) : 0}px)`));
          },
          resize() {
            let e = tg.cx > 0.5 ? Math.min(0.5 * tp, 620) : 0.84 * tp;
            ((eS = tg.cx * tp - e / 2),
              (eM = tg.cx * tp + e / 2),
              (eb = Math.round(tf * (tg.cx > 0.5 ? 0.82 : 0.83))),
              (ew = tf < 420 ? 12 : 18),
              el.setAttribute("width", String(tp)),
              el.setAttribute("height", String(tf)),
              el.setAttribute("viewBox", `0 0 ${tp} ${tf}`),
              eu.setAttribute("d", `M${eS.toFixed(1)},${eb} H${eM.toFixed(1)}`));
          },
        }),
      ];
    tE.forEach((e) => e7.add(e.group));
    try {
      n.compile(e7, td);
    } catch {}
    let tA = 0,
      tR = 0,
      tC = false,
      tI = false,
      tL = -1,
      tN = "",
      tD = {
        bg: new THREE.Color(),
        key: 1.42,
        fill: 1,
        rim: 2,
        turn: 0,
        grid: 1,
      };
    function tU(e) {
      tL !== e &&
        (tE.forEach((t, i) => {
          ((t.group.visible = i === e), (t.layer.hidden = i !== e));
        }),
        (tL = e));
    }
    return (
      tU(0),
      {
        software: e6,
        resize(e, t, i) {
          ((tp = Math.max(1, Math.round(e))),
            (tf = Math.max(1, Math.round(t))),
            (tg = i
              ? {
                  cx: 0.665,
                  uw: 0.6,
                  uh: 0.8,
                }
              : {
                  cx: 0.5,
                  uw: 0.86,
                  uh: 0.84,
                }),
            n.setPixelRatio(t_(tp, tf)),
            n.setSize(tp, tf, false),
            e8.setLineScale(Math.max(0.6, Math.min(1.05, (tf / 1080) * 1.2))),
            tE.forEach((e) => e.resize?.()));
        },
        advance(e) {
          !tI &&
            (tR += e) >= durations[tA] &&
            ((tR -= durations[tA]), tC || ((tA = (tA + 1) % tE.length), i.onFeature(tA)));
        },
        jump(e) {
          ((tI = false), (tA = e), (tR = 0));
        },
        still(e) {
          ((tI = true), (tA = e), (tR = stillTimes[e]));
        },
        seek(e, t) {
          ((tI = true), (tA = e), (tR = Math.max(0, Math.min(durations[e] - 0.01, t))));
        },
        hold(e) {
          tC = e;
        },
        feature: () => tA,
        progress: () => saturate(tR / durations[tA]),
        draw() {
          var e, t, r, a;
          let s,
            o,
            l,
            h,
            u,
            c,
            d,
            p,
            f = tE[tA];
          (tU(tA),
            tD.bg.set(palette.ground),
            (tD.key = 1.42),
            (tD.fill = 1),
            (tD.rim = 2),
            (tD.turn = 0),
            (tD.grid = 1));
          let m = f.update(tR, tD);
          for (let e of tu) e.m.opacity = e.op * tD.grid;
          ((e = f.frame),
            (s = Math.tan((td.fov * Math.PI) / 360)),
            (o = tp / tf),
            (l = Math.max(e.w / (2 * s * o * tg.uw), e.h / (2 * s * tg.uh)) * m.zoom),
            (h = Math.cos(m.el)),
            td.position.set(
              m.tgt[0] + l * h * Math.sin(m.az),
              m.tgt[1] + l * Math.sin(m.el),
              m.tgt[2] + l * h * Math.cos(m.az),
            ),
            td.lookAt(m.tgt[0], m.tgt[1], m.tgt[2]),
            (td.aspect = o),
            td.setViewOffset(tp, tf, -(tg.cx - 0.5) * tp, -(e.cy - 0.5) * tf, tp, tf),
            td.updateMatrixWorld(),
            (tv = l),
            te.copy(tD.bg),
            tt.color.copy(tD.bg),
            (tt.near = 1.15 * tv),
            (tt.far = 4.2 * tv),
            (ts.intensity = tD.key),
            (ta.intensity = tD.fill),
            (tl.intensity = tD.rim),
            (t = f.shade.c),
            (r = f.shade.s),
            (a = tD.turn),
            (u = 2.2 * r + 14),
            (c = tc.x * Math.cos(a) - tc.z * Math.sin(a)),
            (d = tc.x * Math.sin(a) + tc.z * Math.cos(a)),
            ts.target.position.set(t[0], t[1], t[2]),
            ts.position.set(t[0] + c * u * 0.55, t[1] + tc.y * u * 0.55, t[2] + d * u * 0.55),
            ((p = ts.shadow.camera).right !== r || p.far !== u) &&
              (Object.assign(p, {
                left: -r,
                right: r,
                top: r,
                bottom: -r,
                near: 0.5,
                far: u,
              }),
              p.updateProjectionMatrix()),
            f.overlay?.(tR),
            f.beforeRender?.(),
            (n.shadowMap.needsUpdate = true),
            n.render(e7, td));
          let g = `#${tD.bg.getHexString()}`;
          (g !== tN && ((tN = g), i.onGround(g)),
            i.onFade(tI ? 1 : Math.min(smootherstep(tR / 0.5), smootherstep((durations[tA] - tR) / 0.4))));
        },
        degrade: () =>
          !(tm <= 0.5) &&
          ((tm = Math.max(0.5, 0.75 * tm)), n.setPixelRatio(t_(tp, tf)), n.setSize(tp, tf, false), true),
        dispose() {
          (e7.traverse((e) => {
            for (let t of (e.geometry && e.geometry.dispose(),
            Array.isArray(e.material) ? e.material : e.material ? [e.material] : [])) {
              let e = t.map;
              (e && e.dispose(), t.dispose());
            }
          }),
            e8.dispose(),
            e9.forEach((e) => e.dispose()),
            n.dispose(),
            n.forceContextLoss(),
            t.replaceChildren());
        },
      }
    );
  },
};

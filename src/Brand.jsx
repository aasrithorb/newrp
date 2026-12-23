export let Pixels, Brand;
let l = ["112233", "122333", "22333#", "2333##"],
  r = {
    1: 0.3,
    2: 0.52,
    3: 0.76,
    "#": 1,
  },
  a = ["     ████  ████   ████████         ", "     ████  ████   ██     ██        ", "     ██████████   ████████         ", "     ████  ████   ██               ", "     ████  ████   ██               "],
  n = (e) => r[e] ?? null,
  i = (e) => ("." === e || " " === e ? null : 1);
function o(e, t, l, r, a = 1) {
  let n = [];
  return (
    e.forEach((e, i) => {
      let o = [...e],
        s = 0;
      for (; s < o.length;) {
        let e = r(o[s]);
        if (null === e) {
          s++;
          continue;
        }
        let h = s;
        for (; s < o.length && r(o[s]) === e;) s++;
        n.push({
          x: t + 6 * h,
          y: l + 10.5 * i,
          w: (s - h) * 6,
          h: 10.5,
          o: e * a,
        });
      }
    }),
    n
  );
}
function s(e = 0, t = 0, r = true) {
  return [
    ...(r
      ? [
          {
            x: e + 36,
            y: t + 3.36,
            w: 3,
            h: 42,
            o: 0.32,
          },
          {
            x: e + 3,
            y: t + 42,
            w: 33,
            h: 3.36,
            o: 0.32,
          },
        ]
      : []),
    ...o(l, e, t, n),
  ];
}
function h(e = 0, t = 0) {
  return [...o(a, e + 3, t + 3.36, i, 0.32), ...o(a, e, t, i)];
}
function u(e) {
  if ("mark" === e)
    return {
      w: 39,
      h: 45.36,
      cells: s(),
    };
  if ("flat" === e)
    return {
      w: 36,
      h: 42,
      cells: s(0, 0, false),
    };
  if ("word" === e)
    return {
      w: 213,
      h: 55.86,
      cells: h(),
    };
  let t = 54;
  return {
    w: 267,
    h: 55.86,
    cells: [...s(0, 5.25), ...h(t, 0)],
  };
}
function PixelLogo({ what: e, size: l, className: r }) {
  let a = u(e),
    n = l;
  return (
    ("word" === e || "lockup" === e) &&
      (n = "number" == typeof l ? (l * a.h) / 52.5 : `calc(${l} * ${a.h / 52.5})`),
    (
      <svg
        className={r}
        viewBox={`0 0 ${a.w} ${a.h}`}
        style={{
          height: n,
          width: "auto",
          aspectRatio: `${a.w} / ${a.h}`,
        }}
        fill="currentColor"
        shapeRendering="crispEdges"
        aria-hidden="true"
        focusable="false"
      >
        {a.cells.map((e, l) => (
          <rect key={l} x={e.x} y={e.y} width={e.w} height={e.h} opacity={1 === e.o ? void 0 : e.o} />
        ))}
      </svg>
    )
  );
}
((Pixels = {
  h: 10.5,
  D: 6,
  N: 52.5,
  Y: u,
}),
  (Brand = {
    GradientMark: function ({ size: e = 22, drop: l = true, className: r }) {
      return <PixelLogo what={l ? "mark" : "flat"} size={e} className={r} />;
    },
    Lockup: function ({ size: e = 22, className: l }) {
      return <PixelLogo what="lockup" size={e} className={l} />;
    },
    Wordmark: function ({ size: e = 22, className: l }) {
      return <PixelLogo what="word" size={e} className={l} />;
    },
  }));

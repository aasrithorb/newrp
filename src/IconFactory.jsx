import * as React from "react";
export let IconFactory;
let t = (e) => {
    let s = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, s, t) => (t ? t.toUpperCase() : s.toLowerCase()));
    return s.charAt(0).toUpperCase() + s.slice(1);
  },
  r = (...e) =>
    e
      .filter((e, s, t) => !!e && "" !== e.trim() && t.indexOf(e) === s)
      .join(" ")
      .trim();
var a = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
let n = React.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: i,
      className: l = "",
      children: o,
      iconNode: d,
      ...c
    },
    u,
  ) =>
    React.createElement(
      "svg",
      {
        ref: u,
        ...a,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: i ? (24 * Number(n)) / Number(t) : n,
        className: r("lucide", l),
        ...(!o &&
          !((e) => {
            for (let s in e) if (s.startsWith("aria-") || "role" === s || "title" === s) return true;
          })(c) && {
            "aria-hidden": "true",
          }),
        ...c,
      },
      [...d.map(([e, t]) => React.createElement(e, t)), ...(Array.isArray(o) ? o : [o])],
    ),
);
IconFactory = {
  f: (e, a) => {
    let i = React.forwardRef(({ className: i, ...l }, o) =>
      React.createElement(n, {
        ref: o,
        iconNode: a,
        className: r(
          `lucide-${t(e)
            .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
            .toLowerCase()}`,
          `lucide-${e}`,
          i,
        ),
        ...l,
      }),
    );
    return ((i.displayName = t(e)), i);
  },
};

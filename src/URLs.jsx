export let URLs;
const t = {
  default: {
    env: {},
  },
};
let n = "https://www.clusy.io";
t.default.env.VERCEL_ENV;
let r = (() => {
    let e = t.default.env.NEXT_PUBLIC_SITE_URL ?? n;
    try {
      return new URL(e);
    } catch {
      return new URL(n);
    }
  })().origin,
  o = `${r}/#organization`,
  i = "https://fluid.sh",
  a = (() => {
    let e = t.default.env.NEXT_PUBLIC_FLUID_SITE_URL ?? i;
    try {
      return new URL(e).origin;
    } catch {
      return i;
    }
  })(),
  s = new URL(a).host,
  l = [
    "fluid.sh",
    "staging.fluid.sh",
    "fluid.clusy.io",
    "fluid.localhost",
    ...("https://staging.fluid.sh" === a ? ["fluid-landing-staging.vercel.app"] : []),
  ],
  c = (() => {
    let e = t.default.env.NEXT_PUBLIC_FLUID_CONSOLE_URL ?? i;
    try {
      return new URL(e).origin;
    } catch {
      return i;
    }
  })(),
  u = "https://portal.clusy.io",
  d = (() => {
    let e = t.default.env.NEXT_PUBLIC_PORTAL_SITE_URL ?? u;
    try {
      return new URL(e).origin;
    } catch {
      return u;
    }
  })(),
  f = new URL(d).host;
URLs = {
  M: "https://app.clusy.io",
  B: s,
  u: l,
  v: o,
  N: f,
  C: "Clusy",
  I: (e) => new URL(e, r).toString(),
  X: c,
  S: a,
  l: (e = "/") => new URL(e, a).toString(),
  T: (e) =>
    JSON.stringify(e).replace(/[<>&\u2028\u2029]/g, (e) => {
      switch (e) {
        case "<":
          return "\\u003c";
        case ">":
          return "\\u003e";
        case "&":
          return "\\u0026";
        case "\u2028":
          return "\\u2028";
        case "\u2029":
          return "\\u2029";
        default:
          return e;
      }
    }),
  U: r,
};

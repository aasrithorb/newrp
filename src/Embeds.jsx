import { Resources } from "./Resources.jsx";
export let Embeds;
let n = {
    julin: {
      path: "/meet/ju/chat/embed",
      parents: ["https://julin.org", "https://www.julin.org"],
    },
    portal: {
      path: "/meet/meeting/embed",
      parents: ["https://portal.clusy.io", "https://fluid.sh", "https://fluid.clusy.io"],
    },
    demo: {
      path: "/meet/chat/embed",
      parents: ["https://fluid.sh", "https://fluid.clusy.io"],
    },
    manage: {
      path: "/meet/manage/[token]/embed",
      part: Resources.J,
      parents: ["https://fluid.sh"],
    },
    personal: {
      path: "/meet/[member]/embed",
      part: Resources.h,
      accepts: Resources.q,
      parents: ["https://fluid.sh"],
    },
  },
  r = Object.values(n),
  o = /\[[a-z]+\]/;
function i(e) {
  if (void 0 === e.part) return e.path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let [t, n] = e.path.split(o);
  return `${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}${e.part}${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`;
}
let a = r.map((e) => {
  let [t, n = ""] = void 0 === e.part ? [e.path] : e.path.split(o);
  return {
    embed: e,
    exact: RegExp(`^${i(e)}$`),
    shape: RegExp(`^${i(e)}$`, "i"),
    partOf: (e) => e.slice(t.length, e.length - n.length),
  };
});
function s(e) {
  for (let { embed: t, exact: n, partOf: r } of a) if (n.test(e) && (!t.accepts || t.accepts(r(e)))) return t;
  return null;
}
let l = /^https?:\/\/(((portal|fluid)\.)?localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;
function c(e, t, r = "production") {
  return !!t && (!!n[e].parents.includes(t) || ("development" === r && l.test(t)));
}
Embeds = {
  g: n,
  c: "clusy:meet:type",
  F: c,
  s: function (e, t, n, r = "production") {
    return null != n && t.source === n && c(e, t.origin, r);
  },
  Y: function (e) {
    return !!e && null !== s(e);
  },
  o: (e) => "meeting" === e || "chat" === e,
  e: function (e, t) {
    let r = n[e],
      i = void 0 === r.part || void 0 === t ? r.path : r.path.replace(o, () => t);
    if (s(i) !== r) throw Error(`meet: no ${e} embed at that address`);
    return i;
  },
};

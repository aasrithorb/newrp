import { URLs } from "./URLs.jsx";
export let Hosts;
let n = (e) => e.toLowerCase().replace(/:\d+$/, ""),
  r = new Set([n(URLs.B), ...URLs.u]);
Hosts = {
  t: n,
  z: function (e) {
    return r.has(n(e));
  },
  L: function (e) {
    let n = e.toLowerCase();
    return n === URLs.N || n.startsWith("portal.");
  },
};

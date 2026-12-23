import { Calls } from "./Calls.jsx";
import { URLs } from "./URLs.jsx";
export let PlanLinks;
let r = URLs.I("/"),
  a = "#pricing",
  n = `/${a}`,
  i = new URL(Calls.W, "https://www.clusy.io").href,
  l = URLs.I("/meet/meeting/embed");
PlanLinks = {
  I: i,
  _: l,
  w: r,
  R: "https://fluid.sh/app#/runs",
  g: "https://fluid.sh/app#/signin",
  i: "/cases",
  h: "/",
  G: n,
  L: a,
  O: (e) => `https://fluid.sh/get-team?interval=${e}`,
};

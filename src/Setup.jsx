import { Service } from "./Service.jsx";
import { URLs } from "./URLs.jsx";
export let Setup;
let r = Service.f,
  a = `${URLs.X}/SKILL.md`,
  n = "Train a model to find good equities with a growth potential.",
  i = `curl -fsSL ${r}/install.sh | sh`;
Setup = {
  p: r,
  C: i,
  y: n,
  V: a,
};

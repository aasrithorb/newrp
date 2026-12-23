export let Service;
let t = (() => {
  try {
    return new URL("https://api.fluid.sh").origin;
  } catch {
    return "https://api.fluid.sh";
  }
})();
(new URL(t).host,
  (Service = {
    f: t,
  }));

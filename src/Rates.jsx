export let Rates;
let t = (e) => `$${e.toFixed(2)}`,
  l = (e, t, l) => Math.round((e * Math.round(1e6 * t) * l) / 60),
  r = (e, t, r) => Math.round(l(e, t, r) / 1e4) / 100;
function a(e) {
  let t = /^CPU-(\d+)$/.exec(e);
  return t ? Number(t[1]) : null;
}
let n = /^[A-Za-z0-9][A-Za-z0-9 ._-]{0,31}$/,
  i = /^\d{1,4}(\.\d{1,6})?$/,
  o = (e, t) => "number" == typeof e && Number.isInteger(e) && e >= 0 && e <= t;
Rates = {
  catalog: {
    version: 8,
    minimumMinutes: 0,
    gpus: [
      {
        chip: "T4",
        memoryGb: 16,
        usdPerHour: 0.49,
      },
      {
        chip: "L4",
        memoryGb: 24,
        usdPerHour: 0.65,
      },
      {
        chip: "L40S",
        memoryGb: 48,
        usdPerHour: 1.05,
      },
      {
        chip: "A100",
        memoryGb: 40,
        usdPerHour: 1.95,
      },
      {
        chip: "A100",
        memoryGb: 80,
        usdPerHour: 2.05,
      },
      {
        chip: "H100",
        memoryGb: 80,
        usdPerHour: 3,
      },
    ],
    cpus: [
      {
        chip: "CPU-1",
        memoryGb: 2,
        usdPerHour: 0.07,
      },
      {
        chip: "CPU-2",
        memoryGb: 4,
        usdPerHour: 0.14,
      },
      {
        chip: "CPU-4",
        memoryGb: 8,
        usdPerHour: 0.28,
      },
    ],
  },
  Q: "/api/compute/pricing",
  r: (e, l, a) => t(r(1, l.usdPerHour, Math.max(a, e.minimumMinutes))),
  V: [5, 30, 60],
  formatPrice: t,
  o: (e, t, l) => [...e.gpus, ...e.cpus].find((e) => e.chip === t && e.memoryGb === l)?.usdPerHour,
  H: function (e) {
    if ("object" != typeof e || null === e) return null;
    let { version: t, chips: l, minimum_minutes: r = 0 } = e;
    if (!o(t, 1e6) || t < 1 || !o(r, 1440) || !Array.isArray(l) || l.length > 64) return null;
    let s = [],
      h = [];
    for (let e of l) {
      if ("object" != typeof e || null === e) return null;
      let { chip: t, sizes: l } = e;
      if ("string" != typeof t || !n.test(t) || !Array.isArray(l) || l.length > 16) return null;
      for (let e of l) {
        if ("object" != typeof e || null === e) return null;
        let { vram_gb: l, usd_per_hour: r } = e;
        if (!o(l, 4096) || l < 1 || "string" != typeof r || !i.test(r)) return null;
        let n = Number(r);
        if (!(n > 0)) return null;
        (null === a(t) ? s : h).push({
          chip: t,
          memoryGb: l,
          usdPerHour: n,
        });
      }
    }
    if (0 === s.length) return null;
    let u = (e, t) => e.usdPerHour - t.usdPerHour || e.memoryGb - t.memoryGb || e.chip.localeCompare(t.chip);
    return {
      version: t,
      minimumMinutes: r,
      gpus: s.sort(u),
      cpus: h.sort(u),
    };
  },
  estimateCost: r,
  microdollars: l,
  U: a,
};

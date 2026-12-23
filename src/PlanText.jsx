export let PlanText;
let t = (e) => `$${e.toLocaleString("en-US")}`,
  l = t(0),
  r = `${t(300)} of compute a month`,
  a = `${t(2e4)} of compute a month`,
  n = {
    month: {
      figure: t(1200),
      unit: "a month",
      note: ["Billed monthly. Cancel anytime."],
    },
    year: {
      figure: t(1e4),
      unit: "a year",
      note: [
        "Billed yearly, ",
        {
          keep: `${t(4400)} less`,
        },
        " than monthly.",
      ],
    },
  },
  i = [
    `Add another ${t(1e4)} `,
    {
      keep: `for ${t(500)} a month.`,
    },
  ],
  o = `On a yearly plan, each add-on still renews at ${t(500)} a month until an Owner removes it or the year ends.`;
PlanText = {
  R: r,
  X: 300,
  d: l,
  K: [
    {
      id: "month",
      label: "Monthly",
    },
    {
      id: "year",
      label: "Yearly",
    },
  ],
  c: i,
  L: a,
  M: 2e4,
  a: n,
  C: o,
  D: t,
};

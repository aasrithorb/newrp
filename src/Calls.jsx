export let Calls;
let t = [
    {
      key: "chat",
      label: "15-min chat",
      description: "A quick call with Ju and one more of the founders.",
      durationMinutes: 15,
    },
    {
      key: "meeting",
      label: "30-min meeting",
      description: "A longer call with all three founders.",
      durationMinutes: 30,
    },
    {
      key: "investor",
      label: "Investor",
      description: "We’re grateful for the opportunity to meet with investors ahead of YC Demo Day.",
      durationMinutes: 30,
    },
  ],
  n = "/intro",
  r = new Set(["admin", "manage", "connect", "confirm", "onboarding", ...t.map(({ key: e }) => e)]);
Calls = {
  M: [1, 2, 3, 4, 5],
  W: n,
  i: "2027-03-15",
  x: t,
  y: function (e) {
    return r.has(e);
  },
  G: function (e) {
    return "investor" === e ? "investor meeting" : e;
  },
  U: function (e) {
    return "meeting" === e ? n : `/meet/${e}`;
  },
  k: function (e) {
    return "investor" === e ? "Investor" : "chat" === e ? "Chat" : "Meeting";
  },
  I: function (e, t) {
    return "chat" === t ? `/meet/${e}/chat` : `/meet/${e}`;
  },
};

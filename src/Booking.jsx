import { Embeds } from "./Embeds.jsx";
import { Calls } from "./Calls.jsx";
import { Team } from "./Resources.jsx";
export let Booking;
let r = (e) => Calls.x.find(({ key: t }) => t === e).durationMinutes,
  l = [
    {
      key: "chat",
      path: "/chat",
      calendar: Embeds.g.demo.path,
      direct: "mailto:demo@hyperparameter.ai",
      minutes: r("chat"),
      name: "15-min Chat",
      title: "Book a 15-minute chat · Hyperparameter",
      description: "Bring one example input and your ideal output. We can use them to discuss the data and evaluation your task needs.",
    },
    {
      key: "intro",
      path: "/intro",
      calendar: Embeds.g.portal.path,
      direct: "mailto:demo@hyperparameter.ai",
      minutes: r("meeting"),
      name: "30-min Intro Call",
      title: "Book a 30-minute intro call · Hyperparameter",
      description: "Walk through dataset review, training approval and a baseline comparison, then try a deployed model in the playground.",
    },
  ],
  n = {
    path: "mailto:demo@hyperparameter.ai",
    name: "Request a walkthrough",
  };
Booking = {
  J: (e) => l.find((t) => t.key === e),
  E: l,
  L: n,
  x: {
    path: "/meet",
    headline: "Book a call",
    lead: "Choose a quick project conversation or a walkthrough of the training workflow.",
    pick: "View details",
    title: "Book a call with the Hyperparameter team",
    description:
      "Book a call with the Hyperparameter team: a 15-minute chat, or a 30-minute intro call on your workload.",
  },
};

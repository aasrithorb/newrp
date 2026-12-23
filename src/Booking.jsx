import { Content } from "./Content.jsx";

const appointment = {
  minutes: 30,
  name: "30-minute call",
  direct: Content.links.meet,
  description: "Bring a task you want to tackle. We’ll walk through dataset review, training, evaluation, and how you could use the resulting model.",
};

export const Booking = {
  J: () => appointment,
  L: { path: Content.links.meet, name: "Book a call" },
  x: {
    path: "/meet",
    headline: "Book a call",
    lead: appointment.description,
  },
};

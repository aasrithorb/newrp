import { Content } from "./Content.jsx";

const appointment = {
  minutes: 30,
  name: "30-minute call",
  direct: Content.links.meet,
  description: "Bring an example of work you want to improve. We’ll talk through what you’d teach the model, how you’d know it helped, and what you could build with it.",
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

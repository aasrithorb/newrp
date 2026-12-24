import { BenefitSection } from "./Benefits.jsx";
import { useState } from "react";
import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

const monthFormat = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" });
const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function Calendar() {
  const today = new Date();
  const [monthOffset, setMonthOffset] = useState(0);
  const year = today.getFullYear(), month = today.getMonth();
  const shown = new Date(year, month + monthOffset, 1);
  const dayCount = new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate();
  const start = shown.getDay();

  return <section className="hp-ev-cal hp-calendar" aria-label="Event calendar">
    <div className="hp-calendar-head">
      <button type="button" aria-label="Previous month" onClick={() => setMonthOffset(value => value - 1)}>‹</button>
      <h2 aria-live="polite">{monthFormat.format(shown)}</h2>
      <button type="button" aria-label="Next month" onClick={() => setMonthOffset(value => value + 1)}>›</button>
    </div>
    <table aria-label={monthFormat.format(shown)}>
      <thead><tr>{weekdayLabels.map(day => <th key={day} scope="col">{day}</th>)}</tr></thead>
      <tbody key={monthOffset}>{Array.from({ length: Math.ceil((start + dayCount) / 7) }, (_, row) => (
        <tr key={row}>{Array.from({ length: 7 }, (_, column) => {
          const day = row * 7 + column - start + 1;
          return <td key={column} aria-current={monthOffset === 0 && day === today.getDate() ? "date" : undefined}>
            {day >= 1 && day <= dayCount ? day : ""}
          </td>;
        })}</tr>
      ))}</tbody>
    </table>
  </section>;
}

export const Events = {
  default: function EventsPage() {
    const { title, lead, none } = Content.eventsIntro;
    return <div className={`hp hp-ev ${FontClasses.geist}`}>
      <Layout.Header page="events" />
      <main className="hp-main" id="content">
        <div className="hp-ev-page">
          <div className="hp-ev-feed">
            <header className="hp-ev-intro">
              <Layout.Label>Events</Layout.Label>
              <h1 className="hp-h1">{title}</h1>
              <p className="hp-ev-lead">{lead}</p>
            </header>
            <section className="hp-ev-sec" aria-labelledby="next-event">
              <h2 className="hp-ev-sec-title" id="next-event">Next up</h2>
              <div className="hp-ev-none">
                <h3>{none.title}</h3><p>No public dates are scheduled. Open our booking calendar for a product walkthrough.</p>
              </div>
            </section>
          </div>
          <aside className="hp-ev-side"><Calendar /></aside>
        </div>
        <BenefitSection title="What a walkthrough can cover" items={[
          ["From example to trained model", "See how a few reviewed examples become a plan to train and test a model for one job.", "/training", "Explore training"],
          ["From trained model to a tool", "See the kind of screen a colleague could use every day and how they could check the result. Bring an example you’re comfortable sharing.", "/studio", "Explore Studio"],
        ]} />
        <Layout.Close title="Bring your questions.">
          <Layout.Btn href={Content.links.meet}>Book a call</Layout.Btn>
        </Layout.Close>
        <Layout.Footer page="events" />
      </main>
    </div>;
  },
};

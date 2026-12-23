import { Brand } from "./Brand.jsx";
import { Booking } from "./Booking.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Layout } from "./Layout.jsx";

export const Meet = {
  default: function MeetingPage({ call }) {
    const appointment = Booking.J();
    return <div className={`hp hp-meet ${FontClasses.geist}`}>
      <Layout.Header page="meet" />
      <main className="hp-main" id="content">
        <section className={call ? "hp-meet-book" : "hp-meet-list"} aria-labelledby="hp-meet-h1">
          <header className="hp-meet-who">
            <span className="hp-meet-avatar" aria-hidden="true"><Brand.GradientMark size={26} /></span>
            <h1 className="hp-meet-name" id="hp-meet-h1">{call ? "30-minute call with the Hyperparameter team" : Booking.x.headline}</h1>
            <p className="hp-meet-lead">{appointment.description}</p>
          </header>
          <div className="hypr-booking-action">
            <Layout.Btn href={appointment.direct}>Book a call</Layout.Btn>
          </div>
        </section>
        <Layout.Footer page="meet" />
      </main>
    </div>;
  }
};

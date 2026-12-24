import { BenefitSection } from "./Benefits.jsx";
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
        <BenefitSection title="What to bring to your first call" items={[
          ["One job you want to improve", "Tell us what starts the work, what a good answer looks like, and how someone checks it today."],
          ["Your requirements for a trial", "We’ll talk through what you can share, what would count as a good result, and what you would need to approve before testing with real work."],
        ]} />
        <Layout.Footer page="meet" />
      </main>
    </div>;
  }
};

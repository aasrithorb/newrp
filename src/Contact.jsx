import { BenefitSection } from "./Benefits.jsx";
import * as JSX from "react/jsx-runtime";
import { Brand } from "./Brand.jsx";
import { Booking } from "./Booking.jsx";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Icons } from "./Icons.jsx";
import { Transition } from "./Transition.jsx";
import { Layout } from "./Layout.jsx";
export let Contact;
let h = Content.booking.length;
function u() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}
function m({ name: e, line: t, href: r }) {
  let l = /^https?:\/\//.test(r) || r === Booking.L.path,
    n = (
      <JSX.Fragment>
        <span className="hp-contact-more-name">{e}</span>
        <span className="hp-contact-more-line">{t}</span>
        <span className="hp-contact-more-go" aria-hidden="true">
          {l ? JSX.jsx(u, {}) : <Icons.Icon name="arrow" size={15} />}
        </span>
        {l && <span className="hp-meet-sr">{"(opens in a new tab)"}</span>}
      </JSX.Fragment>
    );
  return (
    <li>
      {l ? (
        <a
          href={r}
          className="hp-contact-more-row"
          {...(r === Booking.L.path
            ? {
                target: "_blank",
                rel: "noopener",
              }
            : Layout.newTab(r))}
        >
          {n}
        </a>
      ) : (
        <Transition.SwitchLink href={r} className="hp-contact-more-row">
          {n}
        </Transition.SwitchLink>
      )}
    </li>
  );
}
Contact = {
  default: function () {
    let [e, u] = Hooks.useCopy(),
      { email: d } = Content.contact;
    return (
      <div className={`hp hp-contact ${FontClasses.geist}`}>
        <Layout.Header page="contact" />
        <main className="hp-main" id="content">
          <section className="hp-meet-list hp-contact-page" aria-labelledby="hp-contact-h1">
            <header className="hp-meet-who">
              <span className="hp-meet-avatar" aria-hidden="true">
                <Brand.GradientMark size={26} drop={false} />
              </span>
              <h1 className="hp-meet-name" id="hp-contact-h1">
                {Content.contact.headline}
              </h1>
              <p className="hp-meet-lead">{Content.contact.lead}</p>
            </header>
            <ul className="hp-meet-calls hp-contact-ways" aria-label="Ways to reach the team">
              <li className="hp-contact-way">
                <a href={`mailto:${d.address}`} className="hp-meet-call hp-contact-card">
                  <span className="hp-contact-kind">{d.kind}</span>
                  <span className="hp-meet-call-name hp-contact-address">{d.address}</span>
                  <span className="hp-contact-line">{d.line}</span>
                  <span className="hp-meet-call-go">
                    {d.write}
                    <span className="hp-meet-call-arrow" aria-hidden="true">
                      <Icons.Icon name="arrow" size={15} />
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  className="hp-contact-copy"
                  onClick={() => u(d.address)}
                  aria-label={`Copy the address ${d.address}`}
                >
                  <Icons.Icon name={e ? "check" : "copy"} size={14} />
                  <span aria-hidden="true">{e ? d.copied : d.copy}</span>
                </button>
                <span className="hp-meet-sr" role="status">
                  {e ? "Address copied" : ""}
                </span>
              </li>
              <li className="hp-contact-way">
                <a href={Content.links.calls} className="hp-meet-call hp-contact-card" {...Layout.newTab(Content.links.calls)}>
                  <span className="hp-contact-kind">{Content.contact.call.kind}</span>
                  <span className="hp-meet-call-name">{Content.contact.call.name}</span>
                  <span className="hp-contact-line">{h}</span>
                  <span className="hp-meet-call-go">
                    {Content.booking.label}
                    <span className="hp-meet-call-arrow" aria-hidden="true">
                      <Icons.Icon name="arrow" size={15} />
                    </span>
                  </span>
                </a>
              </li>
            </ul>
            <ul className="hp-contact-more" aria-label="Where a particular question goes">
              {Content.contact.more.map((e) =>
                JSX.jsx(
                  m,
                  {
                    ...e,
                  },
                  e.name,
                ),
              )}
            </ul>
          </section>
          <BenefitSection title="What to ask us about" items={[
            ["Is this task a good fit?", "Tell us who does it today, how often they do it, and which mistake is hardest to catch. We can talk about what a small, useful first test would look like."],
            ["What can I share?", "Start with a description or a redacted example. If the project uses sensitive material, ask us about access, storage, and the service providers involved before sending files.", "/legal/privacy", "Read the privacy notice"],
          ]} />
          <Layout.Footer page="contact" />
        </main>
      </div>
    );
  },
};

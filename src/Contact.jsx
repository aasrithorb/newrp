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
let h = `${Booking.E.map((e) => e.minutes).join(" or ")} minutes with the team`;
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
        <span className="hb-contact-more-name">{e}</span>
        <span className="hb-contact-more-line">{t}</span>
        <span className="hb-contact-more-go" aria-hidden="true">
          {l ? JSX.jsx(u, {}) : <Icons.Icon name="arrow" size={15} />}
        </span>
        {l && <span className="hb-meet-sr">{"(opens in a new tab)"}</span>}
      </JSX.Fragment>
    );
  return (
    <li>
      {l ? (
        <a
          href={r}
          className="hb-contact-more-row"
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
        <Transition.SwitchLink href={r} className="hb-contact-more-row">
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
      <div className={`hb hb-contact ${FontClasses.geist}`}>
        <Layout.Header page="contact" />
        <main className="hb-main" id="content">
          <section className="hb-meet-list hb-contact-page" aria-labelledby="hb-contact-h1">
            <header className="hb-meet-who">
              <span className="hb-meet-avatar" aria-hidden="true">
                <Brand.GradientMark size={26} drop={false} />
              </span>
              <h1 className="hb-meet-name" id="hb-contact-h1">
                {Content.contact.headline}
              </h1>
              <p className="hb-meet-lead">{Content.contact.lead}</p>
            </header>
            <ul className="hb-meet-calls hb-contact-ways" aria-label="Ways to reach the team">
              <li className="hb-contact-way">
                <a href={`mailto:${d.address}`} className="hb-meet-call hb-contact-card">
                  <span className="hb-contact-kind">{d.kind}</span>
                  <span className="hb-meet-call-name hb-contact-address">{d.address}</span>
                  <span className="hb-contact-line">{d.line}</span>
                  <span className="hb-meet-call-go">
                    {d.write}
                    <span className="hb-meet-call-arrow" aria-hidden="true">
                      <Icons.Icon name="arrow" size={15} />
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  className="hb-contact-copy"
                  onClick={() => u(d.address)}
                  aria-label={`Copy the address ${d.address}`}
                >
                  <Icons.Icon name={e ? "check" : "copy"} size={14} />
                  <span aria-hidden="true">{e ? d.copied : d.copy}</span>
                </button>
                <span className="hb-meet-sr" role="status">
                  {e ? "Address copied" : ""}
                </span>
              </li>
              <li className="hb-contact-way">
                <Transition.SwitchLink href={Content.links.calls} className="hb-meet-call hb-contact-card">
                  <span className="hb-contact-kind">{Content.contact.call.kind}</span>
                  <span className="hb-meet-call-name">{Content.contact.call.name}</span>
                  <span className="hb-contact-line">{h}</span>
                  <span className="hb-meet-call-go">
                    {Content.contact.call.pick}
                    <span className="hb-meet-call-arrow" aria-hidden="true">
                      <Icons.Icon name="arrow" size={15} />
                    </span>
                  </span>
                </Transition.SwitchLink>
              </li>
            </ul>
            <ul className="hb-contact-more" aria-label="Where a particular question goes">
              {Content.contact.more.map((e) =>
                JSX.jsx(
                  m,
                  {
                    ...e,
                  },
                  e.name,
                ),
              )}
              {JSX.jsx(m, {
                name: Content.contact.investors.name,
                line: Content.contact.investors.line,
                href: Booking.L.path,
              })}
            </ul>
          </section>
          <Layout.Footer page="contact" />
        </main>
      </div>
    );
  },
};

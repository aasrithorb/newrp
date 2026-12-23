import * as React from "react";
import { PixelField } from "./PixelField.jsx";
import { Content } from "./Content.jsx";
import { Hooks } from "./Hooks.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Motion } from "./Motion.jsx";
import { Clouds } from "./PixelField.jsx";
import { Brand } from "./Brand.jsx";
import { Layout } from "./Layout.jsx";
export const About = {
  default: function () {
    let e = Hooks.useReducedMotion(),
      u = Motion.useMediaQuery(Motion.desktop),
      d = React.useRef(null),
      m = React.useRef(null);
    (Motion.useSmoothScroll(!e && u), Motion.useScrollReveals(d, !e), Motion.useScrollRefresh(d));
    let b = Content.about.hero.headline.split(" "),
      f = b.pop() ?? "";
    return (
      <div className={`hb hp-about ${FontClasses.geist}`} ref={d}>
        <Layout.Header page="about" />
        <main className="hb-main" id="content">
          <div className="hb-split is-mirror is-flowtop is-field" ref={m}>
            {u && (
              <div className="hb-split-visual is-field">
                <div className="hb-sticky">
                  <div className="hp-about-art" aria-hidden="true">
                      <div /><div /><div />
                    </div>
                </div>
              </div>
            )}
            <section className="hb-hero is-clean is-about" aria-labelledby="hb-h1">
              <div className="hb-hero-text">
                <Layout.YcBadge />
                <h1 className="hb-h1" id="hb-h1">
                  <span className="hb-line">{b.slice(0, 2).join(" ")}</span>{" "}
                  <span className="hb-line">
                    {b.slice(2).join(" ")}{" "}
                    <span className="hb-h1-word">
                      <span className="hb-sr">{f}</span>
                      <Brand.Wordmark size="0.7em" />
                    </span>
                  </span>
                </h1>
                <p className="hb-hero-sub">{Content.about.hero.lead}</p>
              </div>
            </section>
          </div>
          <section className="hb-about" aria-labelledby="hb-about-research">
            <div className="hb-about-head" data-reveal={true}>
              <h2 className="hb-h2" id="hb-about-research">
                {Content.about.research.title}
              </h2>
            </div>
            <div className="hb-about-body" data-reveal={true}>
              <p className="hb-about-lead">{Content.about.research.body}</p>
              <p className="hb-about-proof">{Content.about.research.published}</p>
              <Layout.Btn href={Content.links.paper}>{Content.about.research.cta}</Layout.Btn>
            </div>
          </section>
          <section className="hb-about" aria-labelledby="hb-about-funding">
            <div className="hb-about-head" data-reveal={true}>
              <h2 className="hb-h2" id="hb-about-funding">
                {Content.about.funding.title}
              </h2>
            </div>
            <div className="hb-about-body hb-about-backers" data-reveal={true}>
              <p className="hb-about-lead">{Content.about.funding.body}</p>
              <Clouds.LogoGrid
                label="Backers"
                cols={2}
                tone="gray"
                items={Content.about.funding.backers.map((e) => ({
                  name: e.name,
                  src: e.logo,
                  kind: "mark",
                  href: e.href,
                }))}
              />
            </div>
          </section>
          <section className="hb-about" aria-labelledby="hb-about-founders">
            <div className="hb-about-head" data-reveal={true}>
              <h2 className="hb-h2" id="hb-about-founders">
                {Content.about.founders.title}
              </h2>
            </div>
            <ul className="hb-about-people" data-reveal={true}>
              {Content.about.founders.people.map((e) => (
                <li key={e.name}>
                  <div className="hb-about-who">
                    <p className="hb-about-name">{e.name}</p>
                    <p className="hb-about-role">{e.role}</p>
                  </div>
                  <div>
                    <p className="hb-about-bio">{e.bio}</p>
                    <p className="hb-about-links">
                      {e.links.map(([e, r]) => (
                        <a key={e} href={r} {...Layout.newTab(r)}>
                          {e}
                        </a>
                      ))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="hb-about is-last" aria-labelledby="hb-about-bg">
            <div className="hb-about-head" data-reveal={true}>
              <h2 className="hb-h2" id="hb-about-bg">
                {Content.about.backgrounds.label}
              </h2>
            </div>
            <div className="hb-about-body hb-about-orgs" data-reveal={true}>
              <Clouds.LogoGrid
                label={Content.about.backgrounds.label}
                tone="gray"
                items={Content.about.backgrounds.items.map((e) => ({
                  name: e.name,
                  src: e.logo,
                }))}
              />
            </div>
          </section>
          <Layout.Footer page="about" />
          <div className="hb-band-wrap">
            <PixelField.FooterBand />
          </div>
        </main>
      </div>
    );
  },
};

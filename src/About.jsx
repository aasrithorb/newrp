import { BenefitSection } from "./Benefits.jsx";
import * as React from "react";
import { Content } from "./Content.jsx";
import { FontClasses } from "./FontClasses.jsx";
import { Motion } from "./Motion.jsx";
import { Clouds } from "./PixelField.jsx";
import { Brand } from "./Brand.jsx";
import { Layout } from "./Layout.jsx";
export const About = {
  default: function () {
    let u = Motion.useMediaQuery(Motion.desktop),
      d = React.useRef(null),
      m = React.useRef(null);
    let b = Content.about.hero.headline.split(" "),
      f = b.pop() ?? "";
    return (
      <div className={`hp hypr-custom-about ${FontClasses.geist}`} ref={d}>
        <Layout.Header page="about" />
        <main className="hp-main" id="content">
          <div className="hp-split is-mirror is-flowtop is-field" ref={m}>
            {u && (
              <div className="hp-split-visual is-field">
                <div className="hp-sticky">
                  <div className="hp-about-art" aria-hidden="true"><div /><div /><div /></div>
                </div>
              </div>
            )}
            <section className="hp-hero is-clean is-about" aria-labelledby="hp-h1">
              <div className="hp-hero-text">
                <Layout.YcBadge />
                <h1 className="hp-h1" id="hp-h1">
                  <span className="hp-line">{b.slice(0, 2).join(" ")}</span>{" "}
                  <span className="hp-line">
                    {b.slice(2).join(" ")}{" "}
                    <span className="hp-h1-word">
                      <span className="hp-sr">{f}</span>
                      <Brand.Wordmark size="0.7em" />
                    </span>
                  </span>
                </h1>
                <p className="hp-hero-sub">{Content.about.hero.lead}</p>
              </div>
            </section>
          </div>
          <section className="hp-about" aria-labelledby="hp-about-research">
            <div className="hp-about-head" data-reveal={true}>
              <h2 className="hp-h2" id="hp-about-research">
                {Content.about.research.title}
              </h2>
            </div>
            <div className="hp-about-body" data-reveal={true}>
              <p className="hp-about-lead">{Content.about.research.body}</p>
              <p className="hp-about-proof">{Content.about.research.published}</p>
              <Layout.Btn href="/cases">{Content.about.research.cta}</Layout.Btn>
            </div>
          </section>
          <section className="hp-about" aria-labelledby="hp-about-funding">
            <div className="hp-about-head" data-reveal={true}>
              <h2 className="hp-h2" id="hp-about-funding">
                {Content.about.funding.title}
              </h2>
            </div>
            <div className="hp-about-body hp-about-backers" data-reveal={true}>
              <p className="hp-about-lead">{Content.about.funding.body}</p>
              <Clouds.LogoGrid
                label="Public data sources"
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
          <section className="hp-about" aria-labelledby="hp-about-founders">
            <div className="hp-about-head" data-reveal={true}>
              <h2 className="hp-h2" id="hp-about-founders">
                {Content.about.founders.title}
              </h2>
            </div>
            <ul className="hp-about-people" data-reveal={true}>
              {Content.about.founders.people.map((e) => (
                <li key={e.name}>
                  <div className="hp-about-who">
                    <p className="hp-about-name">{e.name}</p>
                    <p className="hp-about-role">{e.role}</p>
                  </div>
                  <div>
                    <p className="hp-about-bio">{e.bio}</p>
                    <p className="hp-about-links">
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
          <section className="hp-about is-last" aria-labelledby="hp-about-bg">
            <div className="hp-about-head" data-reveal={true}>
              <h2 className="hp-h2" id="hp-about-bg">
                {Content.about.backgrounds.label}
              </h2>
            </div>
            <div className="hp-about-body hp-about-orgs" data-reveal={true}>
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
          <BenefitSection title="Why we built Hyperparameter" items={[
            ["Your expertise should carry into the tool", "A team already has examples of how it handles hard cases. Hyperparameter helps put those examples to work and test whether a model follows the same standards.", "/data-hub", "See how to bring examples"],
            ["A result should hold up in daily use", "Your team can review a trained version and use it in an app built around the actual job. That makes it possible to compare the new process with what people do today.", "/studio", "See what you can build"],
          ]} />
          <Layout.Footer page="about" />
        </main>
      </div>
    );
  },
};

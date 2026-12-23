import * as React from "react";
import { Rates } from "./Rates.jsx";
import { Hosts } from "./Hosts.jsx";
import { Content } from "./Content.jsx";
export let Hooks;
let s = "(prefers-reduced-motion: reduce)",
  o = null,
  a = "cubic-bezier(0.19, 1, 0.22, 1)";
Hooks = {
  useCopy: function (e = 1600) {
    let [r, i] = React.useState(false);
    return (
      React.useEffect(() => {
        if (!r) return;
        let t = window.setTimeout(() => i(false), e);
        return () => window.clearTimeout(t);
      }, [r, e]),
      [
        r,
        (e) => {
          navigator.clipboard?.writeText(e).then(
            () => i(true),
            () => i(false),
          );
        },
      ]
    );
  },
  useInView: function (e, r = {}) {
    let [i, n] = React.useState(false),
      { once: s = true, root: o = null, rootMargin: a = "0px 0px -10% 0px", threshold: l = 0.15 } = r;
    return (
      React.useEffect(() => {
        let t = e.current;
        if (!t) return;
        let r = new IntersectionObserver(
          ([e]) => {
            e.isIntersecting ? (n(true), s && r.disconnect()) : s || n(false);
          },
          {
            root: o,
            rootMargin: a,
            threshold: l,
          },
        );
        return (r.observe(t), () => r.disconnect());
      }, [e, s, o, a, l]),
      i
    );
  },
  useButtonFeedback: function (e) {
    React.useEffect(() => {
      let t = e.current?.closest(".hb");
      if (!t) return;
      let r = window.matchMedia(s),
        i = (e) => {
          let r =
            e instanceof Element
              ? e.closest(
                  ".hb-btn, .hb-copy-btn, .sp-copy, .hb-pt-tab, .hb-pr-seg button, .hb-pr-interval button, .hb-pr-step button, .hb-contact-copy, .hb-ev-kinds button, .hb-ev-cal-nav button, .hb-menu-btn",
                )
              : null;
          return r && t.contains(r) && !r.matches(':disabled, [aria-disabled="true"]') ? r : null;
        },
        n = null,
        o = () => {
          if (!n) return;
          let { el: e, sink: t } = n;
          ((n = null),
            t.cancel(),
            e.animate(
              {
                scale: [String(0.97), "1"],
              },
              {
                duration: 320,
                easing: a,
              },
            ));
        },
        l = (e) => {
          if (0 !== e.button || r.matches) return;
          let t = i(e.target);
          t &&
            (o(),
            (n = {
              el: t,
              sink: t.animate(
                {
                  scale: ["1", String(0.97)],
                },
                {
                  duration: 80,
                  easing: "cubic-bezier(0.2, 0, 0, 1)",
                  fill: "forwards",
                },
              ),
            }));
        },
        c = (e) => {
          if (r.matches) return;
          let t = i(e.target);
          t &&
            (0 === e.detail &&
              t.animate(
                {
                  scale: ["1", String(0.97), "1"],
                  offset: [0, 0.25, 1],
                },
                {
                  duration: 360,
                  easing: a,
                },
              ),
            t.classList.remove("hb-ping"),
            t.offsetWidth,
            t.classList.add("hb-ping"));
        },
        u = (e) => {
          "hb-ring" === e.animationName &&
            e.target instanceof HTMLElement &&
            e.target.classList.remove("hb-ping");
        };
      return (
        t.addEventListener("pointerdown", l),
        t.addEventListener("click", c),
        t.addEventListener("animationend", u),
        t.addEventListener("animationcancel", u),
        window.addEventListener("pointerup", o),
        window.addEventListener("pointercancel", o),
        () => {
          (t.removeEventListener("pointerdown", l),
            t.removeEventListener("click", c),
            t.removeEventListener("animationend", u),
            t.removeEventListener("animationcancel", u),
            window.removeEventListener("pointerup", o),
            window.removeEventListener("pointercancel", o));
        }
      );
    }, [e]);
  },
  useRates: () => Rates.catalog,
  useReducedMotion: function () {
    return React.useSyncExternalStore(
      (e) => {
        let t = window.matchMedia(s);
        return (t.addEventListener("change", e), () => t.removeEventListener("change", e));
      },
      () => window.matchMedia(s).matches,
      () => false,
    );
  },
  useStartLink: () => ({
    label: Content.compute.hero.primary,
    href: Content.links.start,
  }),
  routes: function () {
    return {
      compute: "/",
      enterprise: "/enterprise",
      events: "/events",
      pricing: "/pricing",
      about: "/about",
    };
  },
};

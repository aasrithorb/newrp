import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
export const Tween = {
    gsap: gsap,
  },
  Scroll = {
    trigger: ScrollTrigger,
  };
import * as React from "react";
export let Motion;
(gsap.registerPlugin(ScrollTrigger),
  (Motion = {
    desktop: "(min-width: 861px)",
    useSmoothScroll: function (e) {
      let t = React.useRef(null);
      (React.useEffect(() => {
        if (!e) return;
        let r = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          anchors: true,
          prevent: (e) => e.closest?.(".av-backdrop, [data-lenis-prevent]") != null,
        });
        ((t.current = r), r.on("scroll", ScrollTrigger.update));
        let i = (e) => r.raf(1e3 * e);
        return (
          gsap.ticker.add(i),
          gsap.ticker.lagSmoothing(0),
          () => {
            (gsap.ticker.remove(i), gsap.ticker.lagSmoothing(500, 33), r.destroy(), (t.current = null));
          }
        );
      }, [e]),
        React.useLayoutEffect(() => () => t.current?.stop(), []));
    },
    useMediaQuery: function (e) {
      return React.useSyncExternalStore(
        (t) => {
          let r = window.matchMedia(e);
          return (r.addEventListener("change", t), () => r.removeEventListener("change", t));
        },
        () => window.matchMedia(e).matches,
        () => false,
      );
    },
    useScrollRefresh: function (e) {
      React.useEffect(() => {
        let t = e.current;
        if (!t) return;
        let r = 0,
          i = t.offsetHeight,
          n = new ResizeObserver(() => {
            let e = t.offsetHeight;
            2 > Math.abs(e - i) ||
              ((i = e), window.clearTimeout(r), (r = window.setTimeout(() => ScrollTrigger.refresh(), 160)));
          });
        return (
          n.observe(t),
          document.fonts?.ready.then(() => ScrollTrigger.refresh()),
          () => {
            (window.clearTimeout(r), n.disconnect());
          }
        );
      }, [e]);
    },
    useScrollReveals: function (e, t) {
      React.useEffect(() => {
        let r = e.current;
        if (!r || !t) return;
        let i = gsap.context(() => {
          gsap.utils.toArray("[data-reveal]").forEach((e) => {
            gsap.from(e, {
              autoAlpha: 0,
              y: 22,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: {
                trigger: e,
                start: "top 92%",
                once: true,
              },
            });
          });
        }, r);
        return () => i.revert();
      }, [e, t]);
    },
  }));

import { useEffect } from "react";

const treatments = [
  [".hypr-enterprise-reasons li, .hypr-chapter, .hp-about-body, .hp-ev-sec, .hp-feature-example, .hp-feature-steps > li, .hp-feature-steps > div", "rise"],
  [".hp-case-image", "wipe"],
  [".hp-pr-card, .hypr-booking-action, .hp-meet-call, .hp-score-meter", "trace"],
  [".hp-guide-body h2, .hp-library-group h2, .hp-legal h2", "underline"],
  [".hp-enterprise-lineage", "sequence"],
];

export function SubpageMotion({ path }) {
  useEffect(() => {
    if (path === "/" || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.classList.add("hp-motion-seen");
      }
    }, { threshold: 0.16 });

    const nodes = treatments.flatMap(([selector, style]) =>
      Array.from(document.querySelectorAll(selector), element => {
        element.dataset.hpMotion = style;
        observer.observe(element);
        return element;
      }),
    );
    return () => {
      observer.disconnect();
      for (const node of nodes) {
        delete node.dataset.hpMotion;
        node.classList.remove("hp-motion-seen");
      }
    };
  }, [path]);
  return null;
}

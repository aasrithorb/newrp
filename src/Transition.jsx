import { useEffect } from "react";
import { usePathname } from "./router.jsx";

const pixelEffects = new Set();
let enterHome = false;

function PageSwitch() {
  const path = usePathname();
  useEffect(() => {
    if (path !== "/" || !enterHome) return;
    enterHome = false;
    const frame = requestAnimationFrame(() => {
      const center = window.innerWidth / 2;
      pixelEffects.forEach(effect => effect(0, center));
    });
    return () => cancelAnimationFrame(frame);
  }, [path]);
  return null;
}

export const Transition = {
  IN_MS: 700,
  OUT_MS: 340,
  PageSwitch,
  SwitchLink({ href, onClick, ...props }) {
    return <a {...props} href={href} onClick={event => {
      onClick?.(event);
      if (!event.defaultPrevented && href === "/" && location.pathname !== "/" &&
          event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
          !event.altKey && !props.target && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        enterHome = true;
      }
    }} />;
  },
  arriving() {
    return enterHome;
  },
  onPour(effect) {
    pixelEffects.add(effect);
    return () => pixelEffects.delete(effect);
  },
};

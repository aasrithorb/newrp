import * as Links from "./router.jsx";
import * as Navigation from "./router.jsx";
import * as React from "react";
export let Transition;
let enterEase = "cubic-bezier(0.19, 1, 0.22, 1)",
  exitEase = "cubic-bezier(0.4, 0, 1, 1)",
  headerSelectors = [".hb-logo", ".hb-nav", ".hb-header-end"],
  state = {
    on: false,
    phase: "idle",
    pours: new Set(),
    fades: [],
    header: new Map(),
    push: 0,
    safety: 0,
    done: 0,
  },
  inViewport = (e) => {
    let t = e.getBoundingClientRect();
    return t.height > 0 && t.bottom > 0 && t.top < window.innerHeight;
  },
  visibleElement = (e) =>
    Array.from(document.querySelectorAll(e)).find((e) => e.getClientRects().length > 0) ?? null;
function visibleSections(e) {
  return Array.from(e.children)
    .flatMap((e) => (e.classList.contains("hb-split") ? Array.from(e.children) : [e]))
    .filter((e) => e instanceof HTMLElement && !e.matches(".hb-split-visual.is-field") && inViewport(e));
}
function measureHeader(e) {
  let t = getComputedStyle(e);
  return {
    left: e.getBoundingClientRect().left,
    shown: e.getClientRects().length > 0 && "hidden" !== t.visibility && Number(t.opacity) > 0.5,
    text: e.textContent ?? "",
    bg: t.backgroundColor,
    shadow: t.boxShadow,
  };
}
function resetTransition() {
  ((state.phase = "idle"), delete document.documentElement.dataset.hbSwitch);
}
function cancelTransition() {
  if ("out" === state.phase) {
    for (let e of state.fades) e.reverse();
    ((state.fades = []), state.pours.forEach((e) => e(0, 0)), resetTransition());
  }
}
Transition = {
  IN_MS: 700,
  OUT_MS: 340,
  PageSwitch: function () {
    let e = Navigation.usePathname();
    return (
      React.useEffect(
        () => (
          (state.on = true),
          () => {
            ((state.on = false),
              window.clearTimeout(state.push),
              window.clearTimeout(state.safety),
              window.clearTimeout(state.done),
              resetTransition());
          }
        ),
        [],
      ),
      React.useLayoutEffect(() => {
        "out" === state.phase &&
          (function () {
            (window.clearTimeout(state.push),
              window.clearTimeout(state.safety),
              (state.phase = "in"),
              (state.fades = []),
              (function (e) {
                let t = visibleElement(".hb-header"),
                  n = e.get("");
                if (!t || !n) return;
                let i = measureHeader(t);
                (n.bg !== i.bg || n.shadow !== i.shadow) &&
                  t.animate(
                    {
                      backgroundColor: [n.bg, i.bg],
                      boxShadow: [n.shadow, i.shadow],
                    },
                    {
                      duration: 360,
                      easing: enterEase,
                    },
                  );
                let o = headerSelectors.flatMap((n) => {
                    let i = t.querySelector(n),
                      o = e.get(n);
                    return i && o
                      ? [
                          {
                            el: i,
                            a: o,
                            b: measureHeader(i),
                          },
                        ]
                      : [];
                  }),
                  r = o.some(({ el: e, a: t, b: n }) => e.matches(".hb-logo") && t.shown && !n.shown);
                for (let { el: e, a: t, b: n } of o)
                  if (t.shown !== n.shown) {
                    let i = {
                      opacity: [+!!t.shown, +!!n.shown],
                      visibility: ["visible", "visible"],
                    };
                    e.animate(
                      i,
                      n.shown
                        ? {
                            duration: 320,
                            delay: 120,
                            easing: enterEase,
                            fill: "backwards",
                          }
                        : {
                            duration: 110,
                            easing: "ease-out",
                          },
                    );
                  } else {
                    if (!n.shown) continue;
                    t.text !== n.text
                      ? e.animate(
                          {
                            opacity: [0, 1],
                          },
                          {
                            duration: 380,
                            easing: enterEase,
                          },
                        )
                      : Math.abs(t.left - n.left) > 1 &&
                        e.animate(
                          {
                            translate: [`${t.left - n.left}px 0`, "0 0"],
                          },
                          {
                            duration: 640,
                            delay: 80 * !!r,
                            easing: enterEase,
                            fill: "backwards",
                          },
                        );
                  }
              })(state.header));
            let e = visibleElement(".hb-main");
            if (e) {
              let t = e.querySelector(".hb-hero-text") ?? e.firstElementChild;
              for (let [n, i] of [
                ...(t ? Array.from(t.children).filter(inViewport) : []),
                ...visibleSections(e).filter((e) => !t || !e.contains(t)),
              ].entries())
                i.animate(
                  {
                    opacity: [0, 1],
                    translate: ["0 16px", "0 0"],
                  },
                  {
                    duration: 560,
                    delay: 50 * Math.min(n, 6),
                    easing: enterEase,
                    fill: "backwards",
                  },
                );
            }
            state.done = window.setTimeout(resetTransition, 700);
          })();
      }, [e]),
      null
    );
  },
  SwitchLink: function ({ href: e, onClick: o, ...a }) {
    let d = Navigation.useRouter();
    return (
      <Links.default
        href={e}
        onClick={(t) => {
          if (
            (o?.(t), t.defaultPrevented || 0 !== t.button || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey)
          )
            return;
          let n = t.currentTarget;
          if ((n.target && "_self" !== n.target) || n.hasAttribute("download")) return;
          let i = new URL(e, window.location.href);
          if (location.protocol === "file:" && e.startsWith("/")) i.pathname = e.split("#")[0];
          if (i.origin === window.location.origin && i.pathname === Navigation.pathname() && i.hash) {
            (t.preventDefault(),
              i.hash !== window.location.hash
                ? (window.location.hash = i.hash)
                : window.dispatchEvent(
                    new HashChangeEvent("hashchange", {
                      oldURL: window.location.href,
                      newURL: window.location.href,
                    }),
                  ));
            return;
          }
          if (
            !state.on ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            i.origin !== window.location.origin ||
            i.pathname === Navigation.pathname()
          )
            return;
          (t.preventDefault(), d.prefetch(e));
          let a = n.getBoundingClientRect();
          !(function (e, t) {
            if ("out" === state.phase) return;
            (window.clearTimeout(state.done),
              (state.phase = "out"),
              (document.documentElement.dataset.hbSwitch = "out"),
              (state.header = (function () {
                let e = new Map(),
                  t = visibleElement(".hb-header");
                if (!t) return e;
                for (let n of (e.set("", measureHeader(t)), headerSelectors)) {
                  let i = t.querySelector(n);
                  i && e.set(n, measureHeader(i));
                }
                return e;
              })()));
            let n = visibleElement(".hb-main");
            state.fades = n
              ? visibleSections(n).map((e) =>
                  e.classList.contains("hb-band-wrap")
                    ? e.animate(
                        {
                          opacity: [1, 0],
                        },
                        {
                          duration: 170,
                          delay: 170,
                          easing: exitEase,
                          fill: "forwards",
                        },
                      )
                    : e.animate(
                        {
                          opacity: [1, 0],
                          translate: ["0 0", "0 10px"],
                        },
                        {
                          duration: 200,
                          easing: exitEase,
                          fill: "forwards",
                        },
                      ),
                )
              : [];
            let i = false;
            (state.pours.forEach((t) => {
              i = t(1, e) || i;
            }),
              (state.push = window.setTimeout(
                () => {
                  (t(), (state.safety = window.setTimeout(cancelTransition, 8e3)));
                },
                i ? 340 : 220,
              )));
          })(a.left + a.width / 2, () => d.push(e));
        }}
        {...a}
      />
    );
  },
  arriving: () => "idle" !== state.phase,
  onPour: function (e) {
    return (
      state.pours.add(e),
      () => {
        state.pours.delete(e);
      }
    );
  },
};

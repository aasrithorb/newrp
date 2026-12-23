import * as React from "react";
export let Video;
let r = ["wheel", "touchstart", "keydown", "pointerdown"];
Video = {
  f: function () {
    React.useEffect(
      () =>
        (function () {
          if (
            !(function () {
              let [e] = performance.getEntriesByType("navigation");
              return e?.type === "navigate";
            })()
          )
            return;
          let e = (function (e) {
              if (e.length < 2 || !e.startsWith("#") || e.startsWith("#/")) return null;
              try {
                return decodeURIComponent(e.slice(1));
              } catch {
                return null;
              }
            })(window.location.hash),
            t = null === e ? null : document.getElementById(e);
          if (!t) return;
          let s = false,
            l = () => {
              s = true;
            },
            a = () => {
              for (let e of r) window.removeEventListener(e, l, true);
            };
          for (let e of r)
            window.addEventListener(e, l, {
              capture: true,
              passive: true,
            });
          return (
            document.fonts.ready.then(() => {
              (a(),
                s ||
                  t.scrollIntoView({
                    block: "start",
                  }));
            }),
            () => {
              ((s = true), a());
            }
          );
        })(),
      [],
    );
  },
};

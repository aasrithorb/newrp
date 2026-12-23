import { useSyncExternalStore } from "react";
import pages from "./pages.json";

const onDisk = location.protocol === "file:";
const initialPath = location.pathname.replace(/\/$/, "") || "/";
let current = onDisk ? history.state?.page || "/" : initialPath;
const listeners = new Set();
export const pathname = () => current;
export function usePathname() {
  return useSyncExternalStore((fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, pathname);
}
function update(path) {
  if (current === path) return;
  current = path;
  document.title = pages[path]?.title || "Hyperparameter";
  window.scrollTo({ top: 0, behavior: "instant" });
  for (const listener of listeners) listener();
}
window.addEventListener("popstate", () =>
  update(
    onDisk
      ? history.state?.page || "/"
      : location.pathname.replace(/\/$/, "") || "/",
  ),
);
const router = {
  prefetch() {}, // Every page is already bundled.
  push(href) {
    const url = new URL(href, onDisk ? "https://hyperparameter.invalid/" : location.href);
    if (!(url.pathname in pages)) {
      location.assign(href);
      return;
    }
    const hash = url.hash;
    const previous = current;
    history.pushState(
      { page: url.pathname },
      "",
      onDisk ? location.href.split("#")[0] + hash : href,
    );
    if (onDisk && previous !== url.pathname) {
      location.reload();
      return;
    }
    update(url.pathname);
    if (previous === current)
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    if (hash)
      requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
  },
};
export const useRouter = () => router;
export default function Link({ prefetch, scroll, replace, ...props }) {
  return <a {...props} />;
}

// Handle plain links and calculator links in addition to animated SwitchLink navigations.
document.addEventListener("click", (event) => {
  const link = event.target.closest?.("a[href]");
  if (
    !link ||
    event.defaultPrevented ||
    event.button ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    link.hasAttribute("download")
  )
    return;
  const href = link.getAttribute("href");
  if (!href) return;
  if (href.startsWith("#")) {
    if (href.length > 1 && pathname() !== "/") {
      event.preventDefault();
      history.pushState(
        { page: pathname() },
        "",
        location.pathname + location.search + href,
      );
      document.getElementById(href.slice(1))?.scrollIntoView();
    }
    return;
  }
  const url = new URL(href, onDisk ? "https://hyperparameter.invalid/" : document.baseURI);
  if (url.origin !== location.origin && !(onDisk && url.origin === "https://hyperparameter.invalid"))
    return;
  const targetPath = url.pathname.replace(/\/$/, "") || "/";
  if (!(targetPath in pages)) return;
  if (link.target && link.target !== "_self" && !onDisk) return;
  // Every route has its own HTML file. Keep navigation between pages native.
  if (!onDisk && (targetPath !== pathname() || targetPath !== "/")) return;
  event.preventDefault();
  router.push(url.pathname + url.search + url.hash);
});

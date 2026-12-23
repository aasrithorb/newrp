export let PrivatePaths;
function t(e) {
  return (
    "/meet/manage" === e ||
    e.startsWith("/meet/manage/") ||
    "./fluid/meet/manage" === e ||
    e.startsWith("./fluid/meet/manage/") ||
    "/meet/admin" === e ||
    e.startsWith("/meet/admin/") ||
    "/meet/connect" === e ||
    e.startsWith("/meet/connect/")
  );
}
function r(e, r) {
  if ("string" != typeof e) return true;
  try {
    return t(new URL(e, r).pathname);
  } catch {
    return true;
  }
}
let n = /(?:\/|%2F)meet(?:\/|%2F)(?:manage|admin|connect)(?![\w-])/i;
PrivatePaths = {
  G: function (e, t) {
    return (
      !e ||
      ["$current_url", "$session_entry_url", "$initial_current_url", "$referrer", "$initial_referrer"].some(
        (n) => {
          let i = e[n];
          return "string" == typeof i && r(i, t);
        },
      )
    );
  },
  T: t,
  L: r,
  I: function (e) {
    return n.test(e);
  },
};

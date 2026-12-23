import * as JSX from "react/jsx-runtime";
export let Icons;
let r = {
  chev: {
    box: 10,
    body: <path d="M3.75 2 6.75 5l-3 3" />,
  },
  copy: {
    box: 16,
    body: (
      <JSX.Fragment>
        <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="1.5" />
        <path d="M10.75 5.25V3.75a1.5 1.5 0 0 0-1.5-1.5h-5a1.5 1.5 0 0 0-1.5 1.5v5a1.5 1.5 0 0 0 1.5 1.5h1.5" />
      </JSX.Fragment>
    ),
  },
  check: {
    box: 16,
    body: <path d="m3.25 8.5 3 3 6.5-7" />,
  },
  arrow: {
    box: 16,
    body: <path d="M3 8h10M9 4l4 4-4 4" />,
  },
  menu: {
    box: 10,
    body: (
      <g fill="currentColor" stroke="none">
        <rect x="0" y="0" width="4" height="4" rx="0.5" />
        <rect x="6" y="0" width="4" height="4" rx="0.5" />
        <rect x="0" y="6" width="4" height="4" rx="0.5" />
        <rect x="6" y="6" width="4" height="4" rx="0.5" />
      </g>
    ),
  },
  chip: {
    box: 32,
    body: (
      <JSX.Fragment>
        <rect x="9" y="9" width="14" height="14" rx="2" />
        <rect x="13" y="13" width="6" height="6" rx="1" />
        <path d="M12.5 5v4M16 5v4M19.5 5v4M12.5 23v4M16 23v4M19.5 23v4M5 12.5h4M5 16h4M5 19.5h4M23 12.5h4M23 16h4M23 19.5h4" />
      </JSX.Fragment>
    ),
  },
  link: {
    box: 32,
    body: (
      <JSX.Fragment>
        <circle cx="8.5" cy="16" r="3.5" />
        <circle cx="23.5" cy="9" r="3.5" />
        <circle cx="23.5" cy="23" r="3.5" />
        <path d="M11.7 14.5 20.3 10.5M11.7 17.5l8.6 4" />
      </JSX.Fragment>
    ),
  },
  capsule: {
    box: 32,
    body: (
      <JSX.Fragment>
        <rect x="4.5" y="11" width="23" height="10" rx="5" />
        <path d="M16 11v10" />
        <path d="m20 14 2 2-2 2" />
      </JSX.Fragment>
    ),
  },
  elastic: {
    box: 32,
    body: (
      <JSX.Fragment>
        <rect x="11.5" y="11.5" width="9" height="9" rx="1.5" />
        <path d="M5 5l4.5 4.5M27 5l-4.5 4.5M5 27l4.5-4.5M27 27l-4.5-4.5M5 10V5h5M27 10V5h-5M5 22v5h5M27 22v5h-5" />
      </JSX.Fragment>
    ),
  },
  layers: {
    box: 32,
    body: (
      <JSX.Fragment>
        <path d="M16 5.5 27 11l-11 5.5L5 11Z" />
        <path d="m5 16 11 5.5L27 16" />
        <path d="m5 21 11 5.5L27 21" />
      </JSX.Fragment>
    ),
  },
  globe: {
    box: 32,
    body: (
      <JSX.Fragment>
        <circle cx="16" cy="16" r="10.5" />
        <path d="M5.5 16h21M16 5.5c3 3 4.6 6.6 4.6 10.5S19 23.5 16 26.5c-3-3-4.6-6.6-4.6-10.5S13 8.5 16 5.5Z" />
      </JSX.Fragment>
    ),
  },
  verified: {
    box: 32,
    body: (
      <JSX.Fragment>
        <path d="M16 4.5 26 8.5v7c0 6.2-4.3 10.4-10 12-5.7-1.6-10-5.8-10-12v-7Z" />
        <path d="m11.5 16 3.2 3.2 6-6.4" />
      </JSX.Fragment>
    ),
  },
  agent: {
    box: 32,
    body: (
      <JSX.Fragment>
        <rect x="4.5" y="6.5" width="23" height="19" rx="2.5" />
        <path d="m9.5 12.5 3.5 3.5-3.5 3.5M16 19.5h6.5" />
      </JSX.Fragment>
    ),
  },
  soon: {
    box: 32,
    body: (
      <JSX.Fragment>
        <rect x="6.5" y="6.5" width="19" height="19" rx="2.5" strokeDasharray="3 3" />
        <path d="M16 12v8M12 16h8" />
      </JSX.Fragment>
    ),
  },
  servers: {
    box: 32,
    body: (
      <JSX.Fragment>
        <rect x="5.5" y="5.5" width="21" height="8.5" rx="1.5" />
        <rect x="5.5" y="18" width="21" height="8.5" rx="1.5" />
        <path d="M9.5 9.75h.01M9.5 22.25h.01M13 9.75h9.5M13 22.25h9.5" />
      </JSX.Fragment>
    ),
  },
  userspace: {
    box: 32,
    body: (
      <JSX.Fragment>
        <rect x="4.5" y="4.5" width="23" height="23" rx="3" />
        <rect x="10.5" y="10.5" width="11" height="11" rx="1.5" />
      </JSX.Fragment>
    ),
  },
  dialout: {
    box: 32,
    body: (
      <JSX.Fragment>
        <path d="M14 8.5H8a2 2 0 0 0-2 2V24a2 2 0 0 0 2 2h13.5a2 2 0 0 0 2-2v-6" />
        <path d="M15 17 26.5 5.5M19.5 5.5h7v7" />
      </JSX.Fragment>
    ),
  },
  report: {
    box: 32,
    body: (
      <JSX.Fragment>
        <path d="M8.5 4.5h10l6 6v17h-16Z" />
        <path d="M18.5 4.5v6h6" />
        <path d="m12.5 18.5 2.5 2.5 5-5" />
      </JSX.Fragment>
    ),
  },
};
Icons = {
  Icon: function ({ name: e, size: i, className: n }) {
    let { box: s, body: o } = r[e],
      a = i ?? s;
    return (
      <svg
        className={n}
        width={a}
        height={a}
        viewBox={`0 0 ${s} ${s}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={s <= 10 || s <= 16 ? 1.4 : 1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        {o}
      </svg>
    );
  },
};

export const Pixels = { h: 10.5, D: 6 };

function Mark({ size = 22, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M2 4h4.2L12 10.8 17.8 4H22L12 16Z" />
      <circle fill="currentColor" cx="12" cy="20" r="2" />
    </svg>
  );
}

function Wordmark({ size = 22, className }) {
  return <span className={className} style={{ fontSize: size, fontWeight: 620, letterSpacing: "-.075em", lineHeight: 1 }} aria-hidden="true">HyprP</span>;
}

export const Brand = {
  GradientMark: Mark,
  Wordmark,
  Lockup({ size = 22, className }) {
    return <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: ".24em", fontSize: size }}>
      <Mark size=".7em" />
      <Wordmark size="1em" />
    </span>;
  },
};

export default function Image({ unoptimized, priority, sizes, ...props }) {
  return (
    <img loading={priority ? "eager" : "lazy"} decoding="async" {...props} />
  );
}

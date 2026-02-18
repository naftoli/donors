/**
 * Wrapper for rendering icons at a consistent size.
 */
export function Icon({ icon, size = 20 }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        flexShrink: 0,
      }}
    >
      {icon}
    </span>
  );
}

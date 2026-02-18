/**
 * Text link styled as a button (accent color).
 */
export function LinkButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: "none",
        border: "none",
        color: "var(--ac)",
        cursor: "pointer",
        fontSize: 13,
        fontWeight: 500,
        padding: 0,
      }}
    >
      {children}
    </button>
  );
}

/**
 * Back navigation button (muted color with arrow).
 */
export function BackButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        background: "none",
        border: "none",
        color: "var(--t3)",
        fontSize: 13,
        fontWeight: 500,
        cursor: "pointer",
        marginBottom: 16,
        padding: 0,
      }}
    >
      {children}
    </button>
  );
}

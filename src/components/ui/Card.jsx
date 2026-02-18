/**
 * Card container with optional custom styles.
 */
export function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: "var(--c)",
        borderRadius: 12,
        boxShadow: "var(--sh)",
        overflow: "hidden",
        marginBottom: 16,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Card header section.
 */
export function CardHeader({ children }) {
  return (
    <div style={{ padding: "18px 24px 12px" }}>
      <h3 style={{ fontSize: 16, fontWeight: 600, color: "var(--tx)" }}>
        {children}
      </h3>
    </div>
  );
}

/**
 * Card footer with action buttons.
 */
export function CardFooter({ children }) {
  return (
    <div
      className="ac"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 10,
        padding: "16px 24px",
        background: "var(--c2)",
      }}
    >
      {children}
    </div>
  );
}

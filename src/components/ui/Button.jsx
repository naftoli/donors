/**
 * Primary action button (filled).
 */
export function Button({ children, onClick, autoWidth = false, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        width: autoWidth ? "auto" : "100%",
        padding: "11px 20px",
        background: "var(--bb)",
        color: "var(--bt)",
        border: "none",
        borderRadius: 8,
        fontSize: 14,
        fontWeight: 500,
        cursor: "pointer",
        transition: "all .2s",
      }}
    >
      {children}
    </button>
  );
}

/**
 * Small action button for inline actions (e.g. Set Preferred, Delete).
 */
export function SmallButton({ children, onClick, danger = false }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "6px 12px",
        background: "var(--c)",
        color: danger ? "var(--no)" : "var(--tx)",
        border: `1px solid ${danger ? "var(--nob)" : "var(--bd)"}`,
        borderRadius: 6,
        fontSize: 12,
        fontWeight: 500,
        cursor: "pointer",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: 4,
      }}
    >
      {children}
    </button>
  );
}

/**
 * Status badge for transaction/pledge states (Open, Partial, Closed).
 */
const STATUS_STYLES = {
  Open: { background: "var(--nob)", color: "var(--no)" },
  Partial: { background: "var(--wab)", color: "var(--wa)" },
  Closed: { background: "var(--okb)", color: "var(--ok)" },
};

export function StatusBadge({ status, label }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Closed;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: 12,
        fontSize: 11,
        fontWeight: 600,
        background: style.background,
        color: style.color,
      }}
    >
      {label ?? status}
    </span>
  );
}

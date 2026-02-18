/**
 * Form field wrapper with label and optional right-aligned content (e.g. "Forgot?" link).
 */
export function FormGroup({ label, children, rightContent }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <label
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: "var(--t2)",
            marginBottom: 6,
            display: "block",
          }}
        >
          {label}
        </label>
        {rightContent}
      </div>
      {children}
    </div>
  );
}

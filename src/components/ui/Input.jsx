/**
 * Form input components.
 */

/** Standard input with border */
export function Input(props) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        padding: "10px 14px",
        border: "1px solid var(--bd)",
        borderRadius: 8,
        fontSize: 14,
        color: "var(--tx)",
        background: "var(--ib)",
        outline: "none",
        ...(props.style || {}),
      }}
    />
  );
}

/** Input without border, for use inside InputWithIcon */
export function InputInline(props) {
  return (
    <input
      {...props}
      style={{
        flex: 1,
        border: "none",
        background: "transparent",
        padding: "10px 0",
        fontSize: 14,
        color: "var(--tx)",
        outline: "none",
      }}
    />
  );
}

/** Input wrapped with an icon on the left */
export function InputWithIcon({ icon, children }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "0 14px",
        border: "1px solid var(--bd)",
        borderRadius: 8,
        background: "var(--ib)",
        color: "var(--t3)",
      }}
    >
      {icon}
      {children}
    </div>
  );
}

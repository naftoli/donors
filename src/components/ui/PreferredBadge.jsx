import { Icon } from "./Icon";
import { Icons } from "../icons";

/**
 * Badge indicating a payment method is preferred.
 */
export function PreferredBadge() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 3,
        padding: "2px 8px",
        background: "var(--wab)",
        color: "var(--wa)",
        borderRadius: 10,
        fontSize: 11,
        fontWeight: 600,
      }}
    >
      <Icon icon={Icons.star} size={11} /> Preferred
    </span>
  );
}

import { Icon } from "./Icon";
import { Icons } from "../icons";

/**
 * Toggles between light and dark theme.
 * isDark = true means we're in dark mode (show sun icon to switch to light).
 */
export function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      onClick={() => onToggle(!isDark)}
      style={{
        width: 36,
        height: 36,
        borderRadius: 8,
        border: "1px solid var(--bd)",
        background: "var(--c2)",
        color: "var(--t3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        flexShrink: 0,
      }}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <Icon icon={isDark ? Icons.sun : Icons.moon} size={16} />
    </button>
  );
}

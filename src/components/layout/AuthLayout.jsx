/**
 * Centered layout for auth pages (login, register, forgot password).
 */
import { Logo } from "../ui/Logo";
import { ThemeToggle } from "../ui/ThemeToggle";

export function AuthLayout({ children, isDark, onThemeToggle }) {
  return (
    <div
      data-theme={isDark ? "dark" : "light"}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        background: "var(--bg)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div
        className="au"
        style={{
          width: "100%",
          maxWidth: 420,
          background: "var(--c)",
          borderRadius: 16,
          padding: "36px 32px",
          boxShadow: "0 8px 40px rgba(0,0,0,.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 32,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Logo />
            <h1
              style={{
                fontSize: 18,
                fontWeight: 600,
                fontFamily: "'Playfair Display', serif",
                color: "var(--tx)",
              }}
            >
              Donor Portal
            </h1>
          </div>
          <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
        </div>
        {children}
      </div>
    </div>
  );
}

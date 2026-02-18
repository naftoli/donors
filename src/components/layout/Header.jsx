/**
 * Top header with page title, theme toggle, and user info.
 */
import { Icon } from "../ui/Icon";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Icons } from "../icons";

const PAGE_TITLES = {
  dashboard: "Dashboard",
  profile: "My Profile",
  methods: "Payment Methods",
  add_method: "Add Payment Method",
  transactions: "Transactions",
  balance: "Outstanding Balance",
  pay: "Make Payment",
  pay_result: "Payment Result",
  pledges: "Pledges",
  new_pledge: "New Pledge",
};

export function Header({
  pageId,
  userName,
  isDark,
  onThemeToggle,
  isSidebarCollapsed,
  onToggleSidebar,
  onOpenMobileMenu,
}) {
  return (
    <header
      className="tb"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 32px",
        background: "var(--c)",
        borderBottom: "1px solid var(--b3)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button
          className="mb"
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--tx)",
            cursor: "pointer",
            padding: 2,
          }}
          onClick={onOpenMobileMenu}
        >
          <Icon icon={Icons.menu} size={22} />
        </button>
        <button
          className="cb"
          onClick={onToggleSidebar}
          style={{
            background: "none",
            border: "none",
            color: "var(--t3)",
            cursor: "pointer",
            padding: 2,
            display: "flex",
          }}
          title={isSidebarCollapsed ? "Show sidebar" : "Hide sidebar"}
        >
          <Icon icon={Icons.panelCollapse} size={20} />
        </button>
        <h2
          style={{
            fontSize: 18,
            fontWeight: 600,
            fontFamily: "'Playfair Display', serif",
            color: "var(--tx)",
          }}
        >
          {PAGE_TITLES[pageId] ?? pageId}
        </h2>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
        <span className="un" style={{ fontSize: 13, color: "var(--t3)" }}>
          {userName}
        </span>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: "var(--a2)",
            color: "var(--ac)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          {userName?.[0]}
        </div>
      </div>
    </header>
  );
}

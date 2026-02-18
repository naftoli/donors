/**
 * Main navigation sidebar with nav items and sign out.
 */
import { Icon } from "../ui/Icon";
import { Logo } from "../ui/Logo";
import { Icons } from "../icons";
import { PAGE_IDS } from "../../constants/pageIds";

const NAV_ITEMS = [
  { id: PAGE_IDS.DASHBOARD, label: "Dashboard", icon: Icons.grid },
  { id: PAGE_IDS.PROFILE, label: "Profile", icon: Icons.user },
  { id: PAGE_IDS.PAYMENT_METHODS, label: "Payment Methods", icon: Icons.card },
  { id: PAGE_IDS.TRANSACTIONS, label: "Transactions", icon: Icons.list },
  { id: PAGE_IDS.OUTSTANDING_BALANCE, label: "Outstanding Balance", icon: Icons.wallet },
  { id: PAGE_IDS.PLEDGES, label: "Pledges", icon: Icons.heart },
];

export function Sidebar({
  currentPageId,
  onNavigate,
  onSignOut,
  isCollapsed,
  isMobileOpen,
  onCloseMobileMenu,
}) {
  const sidebarClassNames = [
    "sb",
    isCollapsed && "shut",
    isMobileOpen && "mo",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={sidebarClassNames}>
      <div
        style={{
          padding: "18px 16px",
          borderBottom: "1px solid var(--b3)",
          display: "flex",
          alignItems: "center",
          gap: 10,
          minHeight: 60,
        }}
      >
        <Logo />
        <div
          className="sh"
          style={{
            flex: 1,
            overflow: "hidden",
            whiteSpace: "nowrap",
            transition: "opacity .2s",
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 600,
              color: "var(--tx)",
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Donor Portal
          </div>
          <div
            style={{
              fontSize: 10,
              color: "var(--t3)",
              letterSpacing: ".1em",
              textTransform: "uppercase",
            }}
          >
            MEMBER ACCESS
          </div>
        </div>
        <button
          className="xb"
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--t3)",
            cursor: "pointer",
          }}
          onClick={onCloseMobileMenu}
        >
          <Icon icon={Icons.close} size={20} />
        </button>
      </div>

      <div
        style={{
          flex: 1,
          padding: "12px 10px",
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "10px 12px",
              borderRadius: 7,
              color: currentPageId === item.id ? "#fff" : "var(--t2)",
              fontSize: 13.5,
              fontWeight: currentPageId === item.id ? 500 : 400,
              cursor: "pointer",
              border: "none",
              background: currentPageId === item.id ? "var(--ac)" : "transparent",
              width: "100%",
              textAlign: "left",
              transition: "all .15s",
              whiteSpace: "nowrap",
              overflow: "hidden",
            }}
          >
            <Icon icon={item.icon} size={19} />
            <span className="sl" style={{ transition: "opacity .2s" }}>
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div
        className="sf"
        style={{
          padding: "12px 10px",
          borderTop: "1px solid var(--b3)",
          transition: "opacity .2s",
        }}
      >
        <button
          onClick={onSignOut}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "10px 12px",
            borderRadius: 7,
            color: "var(--t2)",
            fontSize: 13.5,
            cursor: "pointer",
            border: "none",
            background: "none",
            width: "100%",
            textAlign: "left",
            whiteSpace: "nowrap",
          }}
        >
          <Icon icon={Icons.logout} size={19} />
          <span className="sl">Sign Out</span>
        </button>
      </div>
    </nav>
  );
}

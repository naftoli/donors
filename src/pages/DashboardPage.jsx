import { Icon, Card } from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";
import { mockUser, mockOutstandingCharges, mockTransactions } from "../data/mockData";

/**
 * Dashboard with summary cards, quick actions, and recent activity.
 */
export function DashboardPage({ onNavigate }) {
  const totalOutstanding = mockOutstandingCharges.reduce(
    (sum, charge) => sum + charge.remaining,
    0
  );

  const summaryCards = [
    {
      label: "Outstanding Balance",
      value: `$${totalOutstanding.toFixed(2)}`,
      color: "var(--no)",
      actionLabel: "Pay Now →",
      targetPage: PAGE_IDS.OUTSTANDING_BALANCE,
    },
    {
      label: "Payments This Year",
      value: "$540.00",
      color: "var(--ok)",
      actionLabel: "View History →",
      targetPage: PAGE_IDS.TRANSACTIONS,
    },
    {
      label: "Active Pledges",
      value: "1",
      color: "var(--ac)",
      actionLabel: "Manage →",
      targetPage: PAGE_IDS.PLEDGES,
    },
  ];

  const quickActions = [
    { label: "My Profile", icon: Icons.user, targetPage: PAGE_IDS.PROFILE },
    { label: "Payment Methods", icon: Icons.card, targetPage: PAGE_IDS.PAYMENT_METHODS },
    { label: "Make a Payment", icon: Icons.wallet, targetPage: PAGE_IDS.OUTSTANDING_BALANCE },
    { label: "New Pledge", icon: Icons.heart, targetPage: PAGE_IDS.NEW_PLEDGE },
  ];

  const recentTransactions = mockTransactions.slice(0, 4);
  const firstName = mockUser.name.split(" ")[0];

  return (
    <>
      {/* Welcome banner */}
      <div
        style={{
          background: "var(--wg)",
          borderRadius: 14,
          padding: 28,
          marginBottom: 20,
          color: "var(--wt)",
        }}
      >
        <h3
          style={{
            fontSize: 20,
            fontWeight: 600,
            fontFamily: "'Playfair Display', serif",
            marginBottom: 4,
          }}
        >
          Welcome back, {firstName}
        </h3>
        <p style={{ fontSize: 13, color: "var(--ws)" }}>
          Here's a quick overview of your account
        </p>
      </div>

      {/* Summary cards */}
      <div
        className="sg"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 14,
          marginBottom: 28,
        }}
      >
        {summaryCards.map((card) => (
          <div
            key={card.label}
            style={{
              background: "var(--c)",
              borderRadius: 10,
              padding: "18px 20px",
              boxShadow: "var(--sh)",
              borderLeft: `3px solid ${card.color}`,
            }}
          >
            <div
              style={{
                fontSize: 12,
                color: "var(--t3)",
                marginBottom: 4,
                textTransform: "uppercase",
                letterSpacing: ".04em",
              }}
            >
              {card.label}
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
                fontFamily: "'Playfair Display', serif",
                marginBottom: 8,
                color: card.color,
              }}
            >
              {card.value}
            </div>
            <button
              onClick={() => onNavigate(card.targetPage)}
              style={{
                background: "none",
                border: "none",
                color: "var(--ac)",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                padding: 0,
              }}
            >
              {card.actionLabel}
            </button>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--tx)", marginBottom: 12 }}>
        Quick Actions
      </h3>
      <div
        className="qg"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 10,
          marginBottom: 28,
        }}
      >
        {quickActions.map((action) => (
          <button
            key={action.label}
            onClick={() => onNavigate(action.targetPage)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 16px",
              background: "var(--c)",
              border: "1px solid var(--b3)",
              borderRadius: 10,
              cursor: "pointer",
              fontSize: 13.5,
              fontWeight: 500,
              color: "var(--tx)",
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 9,
                background: "var(--bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--ac)",
                flexShrink: 0,
              }}
            >
              <Icon icon={action.icon} size={22} />
            </div>
            <span style={{ flex: 1 }}>{action.label}</span>
            <Icon icon={Icons.chevronRight} size={16} />
          </button>
        ))}
      </div>

      {/* Recent activity */}
      <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--tx)", marginBottom: 12 }}>
        Recent Activity
      </h3>
      <Card>
        {recentTransactions.map((transaction, index) => (
          <div
            key={transaction.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "14px 24px",
              borderTop: index ? "1px solid var(--b2)" : "none",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background:
                  transaction.type === "payment" ? "var(--ok)" : "var(--no)",
                flexShrink: 0,
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--tx)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {transaction.description}
              </div>
              <div style={{ fontSize: 12, color: "var(--t3)" }}>
                {transaction.date}
              </div>
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color:
                  transaction.type === "payment" ? "var(--ok)" : "var(--no)",
              }}
            >
              {transaction.type === "payment" ? "-" : "+"}{" "}
              ${(transaction.charge || transaction.payment).toFixed(2)}
            </div>
          </div>
        ))}
      </Card>
    </>
  );
}

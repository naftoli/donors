import { Button, SmallButton, Icon, PreferredBadge } from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";
import { mockPaymentMethods } from "../data/mockData";

/**
 * List of saved payment methods (cards and ACH).
 */
export function PaymentMethodsPage({ onNavigate }) {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <p style={{ fontSize: 14, color: "var(--t3)" }}>
          Manage your saved payment methods
        </p>
        <Button autoWidth onClick={() => onNavigate(PAGE_IDS.ADD_PAYMENT_METHOD)}>
          <Icon icon={Icons.plus} size={16} /> Add New
        </Button>
      </div>

      {mockPaymentMethods.map((method) => (
        <div
          key={method.id}
          className="mc"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "16px 20px",
            background: "var(--c)",
            borderRadius: 10,
            boxShadow: "var(--sh)",
            marginBottom: 10,
          }}
        >
          <div
            style={{
              fontSize: 28,
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--bg)",
              borderRadius: 10,
            }}
          >
            {method.type === "visa" ? "💳" : "🏦"}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--tx)",
                }}
              >
                {method.type === "visa"
                  ? `Visa ending in ${method.lastFour}`
                  : `Bank account •${method.lastFour}`}
              </span>
              {method.isPreferred && <PreferredBadge />}
            </div>
            <div style={{ fontSize: 12, color: "var(--t3)" }}>
              {method.name}
              {method.expiry ? ` · Expires ${method.expiry}` : ""}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {!method.isPreferred && <SmallButton>Set Preferred</SmallButton>}
            <SmallButton danger>
              <Icon icon={Icons.trash} size={14} />
            </SmallButton>
          </div>
        </div>
      ))}
    </>
  );
}

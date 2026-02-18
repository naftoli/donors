import { Card, Button, OutlinedButton, Icon } from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";
import { mockUser } from "../data/mockData";

/**
 * Success screen after payment is processed.
 */
export function PaymentResultPage({ onNavigate }) {
  return (
    <Card style={{ textAlign: "center", padding: "48px 32px" }}>
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: "50%",
          background: "var(--okb)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px",
          color: "var(--ok)",
        }}
      >
        <Icon icon={Icons.check} size={32} />
      </div>
      <h3
        style={{
          fontSize: 22,
          fontWeight: 700,
          fontFamily: "'Playfair Display', serif",
          marginBottom: 8,
          color: "var(--tx)",
        }}
      >
        Payment Approved
      </h3>
      <p style={{ color: "var(--t3)", fontSize: 14, marginBottom: 4 }}>
        Transaction ID: txn_1RKj2sLm9x
      </p>
      <p style={{ color: "var(--t3)", fontSize: 14, marginBottom: 24 }}>
        Receipt sent to {mockUser.email}
      </p>
      <div
        style={{
          display: "flex",
          gap: 12,
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <OutlinedButton onClick={() => onNavigate(PAGE_IDS.TRANSACTIONS)}>
          View Transactions
        </OutlinedButton>
        <Button autoWidth onClick={() => onNavigate(PAGE_IDS.DASHBOARD)}>
          Back to Dashboard
        </Button>
      </div>
    </Card>
  );
}

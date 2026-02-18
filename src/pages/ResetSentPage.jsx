import { Button, Icon } from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";

/**
 * Confirmation screen after password reset email is sent.
 */
export function ResetSentPage({ onNavigate }) {
  return (
    <div style={{ textAlign: "center", padding: "12px 0" }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: "var(--okb)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 16px",
          color: "var(--ok)",
        }}
      >
        <Icon icon={Icons.check} size={26} />
      </div>
      <h2
        style={{
          fontSize: 22,
          fontWeight: 700,
          fontFamily: "'Playfair Display', serif",
          color: "var(--tx)",
          marginBottom: 6,
        }}
      >
        Check your email
      </h2>
      <p style={{ fontSize: 14, color: "var(--t3)", marginBottom: 24 }}>
        We sent a reset link. It expires in 1 hour.
      </p>
      <Button onClick={() => onNavigate(PAGE_IDS.LOGIN)}>Back to Sign In</Button>
    </div>
  );
}

import { Button, FormGroup, InputWithIcon, InputInline, LinkButton, Icon } from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";

/**
 * Forgot password form - requests reset link via email.
 */
export function ForgotPasswordPage({ onNavigate }) {
  return (
    <>
      <h2
        style={{
          fontSize: 22,
          fontWeight: 700,
          fontFamily: "'Playfair Display', serif",
          color: "var(--tx)",
          marginBottom: 6,
        }}
      >
        Reset your password
      </h2>
      <p style={{ fontSize: 14, color: "var(--t3)", marginBottom: 24 }}>
        Enter your email and we'll send a reset link
      </p>

      <FormGroup label="Email">
        <InputWithIcon icon={<Icon icon={Icons.mail} size={17} />}>
          <InputInline placeholder="you@example.com" />
        </InputWithIcon>
      </FormGroup>

      <Button onClick={() => onNavigate(PAGE_IDS.RESET_SENT)}>
        Send Reset Link
      </Button>

      <p style={{ textAlign: "center", marginTop: 20 }}>
        <LinkButton onClick={() => onNavigate(PAGE_IDS.LOGIN)}>
          ← Back to sign in
        </LinkButton>
      </p>
    </>
  );
}

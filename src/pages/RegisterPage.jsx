import {
  Button,
  FormGroup,
  InputWithIcon,
  InputInline,
  LinkButton,
  Icon,
} from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";

/**
 * Registration form for new accounts.
 */
export function RegisterPage({ onNavigate, onRegister }) {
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
        Create your account
      </h2>
      <p style={{ fontSize: 14, color: "var(--t3)", marginBottom: 24 }}>
        Get started with the Donor Portal
      </p>

      <FormGroup label="Full Name">
        <InputWithIcon icon={<Icon icon={Icons.user} size={17} />}>
          <InputInline placeholder="Yosef Cohen" />
        </InputWithIcon>
      </FormGroup>

      <FormGroup label="Email">
        <InputWithIcon icon={<Icon icon={Icons.mail} size={17} />}>
          <InputInline placeholder="you@example.com" />
        </InputWithIcon>
      </FormGroup>

      <FormGroup label="Password">
        <InputWithIcon icon={<Icon icon={Icons.lock} size={17} />}>
          <InputInline type="password" placeholder="Min 8 characters" />
        </InputWithIcon>
      </FormGroup>

      <Button onClick={onRegister}>Create Account</Button>

      <p
        style={{
          textAlign: "center",
          fontSize: 14,
          color: "var(--t3)",
          marginTop: 20,
        }}
      >
        Already have an account?{" "}
        <LinkButton onClick={() => onNavigate(PAGE_IDS.LOGIN)}>
          Sign in
        </LinkButton>
      </p>
    </>
  );
}

import { useState } from "react";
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
 * Login form with email, password, and social sign-in options.
 */
export function LoginPage({ onNavigate, onLogin }) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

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
        Welcome back
      </h2>
      <p style={{ fontSize: 14, color: "var(--t3)", marginBottom: 24 }}>
        Sign in to your account
      </p>

      <FormGroup label="Email">
        <InputWithIcon icon={<Icon icon={Icons.mail} size={17} />}>
          <InputInline placeholder="you@example.com" />
        </InputWithIcon>
      </FormGroup>

      <FormGroup
        label="Password"
        rightContent={
          <LinkButton onClick={() => onNavigate(PAGE_IDS.FORGOT_PASSWORD)}>
            Forgot?
          </LinkButton>
        }
      >
        <InputWithIcon icon={<Icon icon={Icons.lock} size={17} />}>
          <InputInline
            type={isPasswordVisible ? "text" : "password"}
            placeholder="••••••••"
          />
          <button
            style={{
              background: "none",
              border: "none",
              color: "var(--t3)",
              cursor: "pointer",
              display: "flex",
            }}
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
          >
            <Icon
              icon={isPasswordVisible ? Icons.eyeOff : Icons.eye}
              size={17}
            />
          </button>
        </InputWithIcon>
      </FormGroup>

      <Button onClick={onLogin}>Sign In</Button>

      <div
        style={{
          textAlign: "center",
          margin: "20px 0",
          fontSize: 12,
          color: "var(--t4)",
        }}
      >
        or continue with
      </div>
      <div
        className="so"
        style={{ display: "flex", gap: 12 }}
      >
        {["Google", "Facebook"].map((provider) => (
          <button
            key={provider}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "10px 16px",
              background: "var(--c)",
              border: "1px solid var(--bd)",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
              color: "var(--tx)",
            }}
          >
            {provider}
          </button>
        ))}
      </div>

      <p
        style={{
          textAlign: "center",
          fontSize: 14,
          color: "var(--t3)",
          marginTop: 20,
        }}
      >
        Don't have an account?{" "}
        <LinkButton onClick={() => onNavigate(PAGE_IDS.REGISTER)}>
          Register
        </LinkButton>
      </p>
    </>
  );
}

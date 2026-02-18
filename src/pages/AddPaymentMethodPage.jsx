import { useState } from "react";
import {
  BackButton,
  Card,
  CardHeader,
  CardFooter,
  Button,
  OutlinedButton,
  FormGroup,
  Input,
  Icon,
} from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";

/**
 * Form to add a new credit card or ACH bank account.
 */
export function AddPaymentMethodPage({ onNavigate }) {
  const [paymentType, setPaymentType] = useState("card");

  const paymentTypeOptions = [
    ["card", "Credit Card"],
    ["ach", "Bank Account (ACH)"],
  ];

  return (
    <>
      <BackButton onClick={() => onNavigate(PAGE_IDS.PAYMENT_METHODS)}>
        <Icon icon={Icons.arrowLeft} size={16} /> Back to Payment Methods
      </BackButton>

      <Card>
        <CardHeader>Payment Type</CardHeader>
        <div
          style={{
            display: "flex",
            gap: 12,
            padding: "0 24px 20px",
          }}
        >
          {paymentTypeOptions.map(([value, label]) => (
            <button
              key={value}
              onClick={() => setPaymentType(value)}
              style={{
                flex: 1,
                padding: "10px 16px",
                borderRadius: 8,
                border: `1px solid ${
                  paymentType === value ? "var(--ac)" : "var(--bd)"
                }`,
                background: paymentType === value ? "var(--a2)" : "var(--c)",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                color: paymentType === value ? "var(--ac)" : "var(--t3)",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ padding: "0 24px 24px" }}>
          {paymentType === "card" ? (
            <>
              <FormGroup label="Card Number">
                <Input placeholder="1234 5678 9012 3456" />
              </FormGroup>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <FormGroup label="Expiry">
                    <Input placeholder="MM / YY" />
                  </FormGroup>
                </div>
                <div style={{ flex: 1 }}>
                  <FormGroup label="CVV">
                    <Input placeholder="123" />
                  </FormGroup>
                </div>
              </div>
              <FormGroup label="Name on Card">
                <Input placeholder="Yosef Cohen" />
              </FormGroup>
              <FormGroup label="Billing Address">
                <Input placeholder="770 Eastern Pkwy" />
              </FormGroup>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 2 }}>
                  <FormGroup label="City">
                    <Input placeholder="Brooklyn" />
                  </FormGroup>
                </div>
                <div style={{ flex: 1 }}>
                  <FormGroup label="State">
                    <Input placeholder="NY" />
                  </FormGroup>
                </div>
                <div style={{ flex: 1 }}>
                  <FormGroup label="ZIP">
                    <Input placeholder="11213" />
                  </FormGroup>
                </div>
              </div>
            </>
          ) : (
            <>
              <FormGroup label="Routing Number">
                <Input placeholder="021000021" />
              </FormGroup>
              <FormGroup label="Account Number">
                <Input placeholder="•••••••••" />
              </FormGroup>
              <FormGroup label="Account Type">
                <select
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid var(--bd)",
                    borderRadius: 8,
                    fontSize: 14,
                    color: "var(--tx)",
                    background: "var(--ib)",
                  }}
                >
                  <option>Checking</option>
                  <option>Savings</option>
                </select>
              </FormGroup>
              <FormGroup label="Name on Account">
                <Input placeholder="Yosef Cohen" />
              </FormGroup>
            </>
          )}

          <FormGroup label="Email for Receipt">
            <Input placeholder="you@example.com" />
          </FormGroup>

          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              color: "var(--t2)",
              cursor: "pointer",
            }}
          >
            <input type="checkbox" style={{ accentColor: "var(--ac)" }} /> Set
            as preferred payment method
          </label>
        </div>

        <CardFooter>
          <OutlinedButton onClick={() => onNavigate(PAGE_IDS.PAYMENT_METHODS)}>
            Cancel
          </OutlinedButton>
          <Button autoWidth onClick={() => onNavigate(PAGE_IDS.PAYMENT_METHODS)}>
            Save Payment Method
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardFooter,
  Button,
  Input,
  SmallButton,
} from "../components/ui";
import { mockUser } from "../data/mockData";

/**
 * Profile page with personal info form and connected accounts.
 */
export function ProfilePage() {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const FormField = ({ label, value, readOnly = false }) => (
    <div style={{ marginBottom: 16 }}>
      <label
        style={{
          fontSize: 13,
          fontWeight: 500,
          color: "var(--t2)",
          marginBottom: 6,
          display: "block",
        }}
      >
        {label}
        {readOnly && (
          <span style={{ color: "var(--t4)", fontWeight: 400 }}>
            {" "}(read-only)
          </span>
        )}
      </label>
      <Input
        defaultValue={value}
        readOnly={readOnly}
        style={
          readOnly
            ? { background: "var(--c3)", color: "var(--t3)" }
            : {}
        }
      />
    </div>
  );

  const connectedAccounts = [
    { name: "Google", isConnected: true, color: "#4285F4" },
    { name: "Facebook", isConnected: false, color: "#1877F2" },
  ];

  return (
    <>
      <Card>
        <CardHeader>Personal Information</CardHeader>
        <div style={{ padding: "0 24px 8px" }}>
          <div
            className="pr"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            <FormField label="Full Name" value={mockUser.name} />
            <FormField label="Hebrew Name" value={mockUser.hebrew} />
          </div>
          <div
            className="pr"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            <FormField label="Email" value={mockUser.email} />
            <FormField label="Date of Birth" value={mockUser.dob} />
          </div>
          <div
            className="pr"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            <FormField label="Phone" value={mockUser.phone} />
            <FormField label="Mobile" value={mockUser.mobile} />
          </div>
          <div className="ps" style={{ maxWidth: "calc(50% - 8px)" }}>
            <FormField label="Street Address" value={mockUser.street} />
          </div>
          <div
            className="pr"
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr",
              gap: 16,
            }}
          >
            <FormField label="City" value={mockUser.city} />
            <FormField label="State" value={mockUser.state} />
            <FormField label="ZIP" value={mockUser.zip} />
          </div>
          <div
            className="pr"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            <FormField label="Member Since" value={mockUser.since} readOnly />
            <div />
          </div>
        </div>
        <CardFooter>
          {isSaved && (
            <span
              style={{
                fontSize: 13,
                color: "var(--ok)",
                fontWeight: 500,
              }}
            >
              ✓ Changes saved
            </span>
          )}
          <Button autoWidth onClick={handleSave}>
            Save Changes
          </Button>
        </CardFooter>
      </Card>

      <Card style={{ marginTop: 20 }}>
        <CardHeader>Connected Accounts</CardHeader>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            padding: "0 24px 24px",
          }}
        >
          {connectedAccounts.map((account) => (
            <div
              key={account.name}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                background: "var(--c2)",
                borderRadius: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: `${account.color}14`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: account.color,
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  {account.name[0]}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 500,
                      fontSize: 14,
                      color: "var(--tx)",
                    }}
                  >
                    {account.name}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--t3)" }}>
                    {account.isConnected ? "Connected" : "Not connected"}
                  </div>
                </div>
              </div>
              <SmallButton danger={account.isConnected} onClick={() => {}}>
                {account.isConnected ? "Disconnect" : "Connect"}
              </SmallButton>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

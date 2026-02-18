import { useState } from "react";
import { BackButton, Card, CardHeader, Icon, PreferredBadge } from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";
import { mockPaymentMethods } from "../data/mockData";

/**
 * Payment confirmation - select method and confirm.
 */
export function MakePaymentPage({ onNavigate }) {
  const [selectedMethodId, setSelectedMethodId] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onNavigate(PAGE_IDS.PAYMENT_RESULT);
    }, 1800);
  };

  return (
    <>
      <BackButton onClick={() => onNavigate(PAGE_IDS.OUTSTANDING_BALANCE)}>
        <Icon icon={Icons.arrowLeft} size={16} /> Back to Balance
      </BackButton>

      <Card>
        <CardHeader>Select Payment Method</CardHeader>
        <div
          style={{
            padding: "0 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {mockPaymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethodId(method.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 16px",
                border: `1px solid ${
                  selectedMethodId === method.id ? "var(--ac)" : "var(--bd)"
                }`,
                borderRadius: 10,
                cursor: "pointer",
                background:
                  selectedMethodId === method.id ? "var(--a2)" : "var(--c)",
                textAlign: "left",
                width: "100%",
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  border: `2px solid ${
                    selectedMethodId === method.id ? "var(--ac)" : "var(--bd)"
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {selectedMethodId === method.id && (
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "var(--ac)",
                    }}
                  />
                )}
              </div>
              <span style={{ fontSize: 20 }}>
                {method.type === "visa" ? "💳" : "🏦"}
              </span>
              <div>
                <div
                  style={{
                    fontWeight: 500,
                    fontSize: 14,
                    color: "var(--tx)",
                  }}
                >
                  {method.type === "visa"
                    ? `Visa •${method.lastFour}`
                    : `Bank •${method.lastFour}`}
                </div>
                <div style={{ fontSize: 12, color: "var(--t3)" }}>
                  {method.name}
                </div>
              </div>
              {method.isPreferred && (
                <span style={{ marginLeft: "auto" }}>
                  <PreferredBadge />
                </span>
              )}
            </button>
          ))}
        </div>

        <div
          className="pf"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            padding: "16px 24px",
            background: "var(--c2)",
            borderTop: "1px solid var(--b2)",
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: "var(--t3)" }}>Total</div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: "var(--tx)",
              }}
            >
              $555.00
            </div>
          </div>
          <button
            onClick={handlePay}
            disabled={isProcessing}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 160,
              padding: "11px 20px",
              background: "var(--bb)",
              color: "var(--bt)",
              border: "none",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            {isProcessing ? (
              <span
                style={{
                  width: 18,
                  height: 18,
                  border: "2px solid rgba(255,255,255,.3)",
                  borderTopColor: "#fff",
                  borderRadius: "50%",
                  animation: "spin .6s linear infinite",
                  display: "inline-block",
                }}
              />
            ) : (
              "Confirm Payment"
            )}
          </button>
        </div>
      </Card>
    </>
  );
}

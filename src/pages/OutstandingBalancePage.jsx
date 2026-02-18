import { useState } from "react";
import { Card, Button } from "../components/ui";
import { PAGE_IDS } from "../constants/pageIds";
import { mockOutstandingCharges } from "../data/mockData";

/**
 * Outstanding balance page - select charges to pay and enter amounts.
 * Tracks which charges are selected and the amount to pay for each.
 */
export function OutstandingBalancePage({ onNavigate }) {
  const [selectedChargeIds, setSelectedChargeIds] = useState({});
  const [paymentAmounts, setPaymentAmounts] = useState(() => {
    const amounts = {};
    mockOutstandingCharges
      .filter((charge) => charge.remaining > 0)
      .forEach((charge) => {
        amounts[charge.id] = charge.remaining;
      });
    return amounts;
  });

  const outstandingCharges = mockOutstandingCharges.filter(
    (charge) => charge.remaining > 0
  );

  const toggleChargeSelection = (chargeId, remainingAmount) => {
    setSelectedChargeIds((prev) => {
      const next = { ...prev };
      if (next[chargeId]) {
        delete next[chargeId];
        setPaymentAmounts((amounts) => ({
          ...amounts,
          [chargeId]: remainingAmount,
        }));
      } else {
        next[chargeId] = true;
      }
      return next;
    });
  };

  const updatePaymentAmount = (chargeId, value, maxAmount) => {
    const parsed = parseFloat(value) || 0;
    const clamped = Math.min(Math.max(0, parsed), maxAmount);
    setPaymentAmounts((prev) => ({ ...prev, [chargeId]: clamped }));
  };

  const totalToPay = outstandingCharges.reduce(
    (sum, charge) =>
      sum + (selectedChargeIds[charge.id] ? paymentAmounts[charge.id] || 0 : 0),
    0
  );

  if (outstandingCharges.length === 0) {
    return (
      <Card style={{ textAlign: "center", padding: 48 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
        <h3
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: "var(--tx)",
            marginBottom: 8,
          }}
        >
          No outstanding balance
        </h3>
        <p style={{ color: "var(--t3)", fontSize: 14 }}>
          All charges paid. Thank you!
        </p>
      </Card>
    );
  }

  return (
    <>
      <Card>
        {outstandingCharges.map((charge, index) => (
          <div
            key={charge.id}
            className="cr"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "16px 24px",
              borderTop: index ? "1px solid var(--b2)" : "none",
            }}
          >
            <input
              type="checkbox"
              checked={!!selectedChargeIds[charge.id]}
              onChange={() =>
                toggleChargeSelection(charge.id, charge.remaining)
              }
              style={{
                width: 18,
                height: 18,
                accentColor: "var(--ac)",
                cursor: "pointer",
              }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--tx)",
                }}
              >
                {charge.description}
              </div>
              <div style={{ fontSize: 12, color: "var(--t3)" }}>
                {charge.date} · Unpaid: ${charge.remaining.toFixed(2)}
              </div>
            </div>
            <div style={{ width: 110 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1px solid var(--bd)",
                  borderRadius: 8,
                  background: "var(--ib)",
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    padding: "0 0 0 10px",
                    fontSize: 14,
                    color: "var(--t3)",
                    fontWeight: 500,
                  }}
                >
                  $
                </span>
                <input
                  type="number"
                  value={selectedChargeIds[charge.id] ? paymentAmounts[charge.id] : ""}
                  disabled={!selectedChargeIds[charge.id]}
                  onChange={(e) =>
                    updatePaymentAmount(
                      charge.id,
                      e.target.value,
                      charge.remaining
                    )
                  }
                  style={{
                    border: "none",
                    background: "transparent",
                    padding: "8px 10px 8px 4px",
                    fontSize: 14,
                    fontWeight: 500,
                    width: "100%",
                    outline: "none",
                    color: "var(--tx)",
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </Card>

      <div
        className="tl"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "16px 24px",
          background: "var(--c)",
          borderRadius: 12,
          boxShadow: "var(--sh)",
          position: "sticky",
          bottom: 12,
          marginTop: 12,
        }}
      >
        <div style={{ fontSize: 13, color: "var(--t3)", fontWeight: 500 }}>
          Total Payment
        </div>
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif",
            flex: 1,
            color: "var(--tx)",
          }}
        >
          ${totalToPay.toFixed(2)}
        </div>
        <Button
          autoWidth
          onClick={() => totalToPay > 0 && onNavigate(PAGE_IDS.MAKE_PAYMENT)}
        >
          Proceed to Payment
        </Button>
      </div>
    </>
  );
}

import { useState } from "react";
import { Card, Icon, StatusBadge } from "../components/ui";
import { Icons } from "../components/icons";
import { mockTransactions } from "../data/mockData";

/**
 * Transaction history with filter (all/charges/payments) and expandable rows.
 */
export function TransactionsPage() {
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

  const filteredTransactions =
    filter === "all"
      ? mockTransactions
      : mockTransactions.filter((t) => t.type === filter);

  const filterOptions = [
    ["all", "All"],
    ["charge", "Charges"],
    ["payment", "Payments"],
  ];

  const toggleExpanded = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <div
        className="fl"
        style={{ display: "flex", gap: 6, marginBottom: 16 }}
      >
        {filterOptions.map(([value, label]) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            style={{
              padding: "7px 16px",
              borderRadius: 20,
              border: `1px solid ${
                filter === value ? "var(--bb)" : "var(--bd)"
              }`,
              background: filter === value ? "var(--bb)" : "var(--c)",
              fontSize: 13,
              fontWeight: 500,
              color: filter === value ? "var(--bt)" : "var(--t3)",
              cursor: "pointer",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <Card>
        <div
          className="hd"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 24px",
            borderBottom: "1px solid var(--b2)",
            fontSize: 11,
            fontWeight: 600,
            color: "var(--t3)",
            textTransform: "uppercase",
            letterSpacing: ".05em",
          }}
        >
          <span style={{ flex: 2 }}>Description</span>
          <span style={{ flex: 1, textAlign: "right" }}>Charge</span>
          <span style={{ flex: 1, textAlign: "right" }}>Payment</span>
          <span style={{ flex: 1, textAlign: "right" }}>Balance</span>
          <span style={{ width: 28 }} />
        </div>

        {filteredTransactions.map((transaction) => (
          <div key={transaction.id}>
            <div
              className="rw"
              onClick={() => toggleExpanded(transaction.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 24px",
                borderBottom: "1px solid var(--b2)",
                cursor: "pointer",
              }}
            >
              <div style={{ flex: 2, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "var(--tx)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {transaction.description}
                </div>
                <div style={{ fontSize: 12, color: "var(--t3)" }}>
                  {transaction.date}
                </div>
              </div>
              <span
                style={{
                  flex: 1,
                  textAlign: "right",
                  color: transaction.charge ? "var(--no)" : "var(--t4)",
                  fontWeight: 500,
                  fontSize: 14,
                }}
              >
                {transaction.charge
                  ? `$${transaction.charge.toFixed(2)}`
                  : "—"}
              </span>
              <span
                style={{
                  flex: 1,
                  textAlign: "right",
                  color: transaction.payment ? "var(--ok)" : "var(--t4)",
                  fontWeight: 500,
                  fontSize: 14,
                }}
              >
                {transaction.payment
                  ? `$${transaction.payment.toFixed(2)}`
                  : "—"}
              </span>
              <span
                style={{
                  flex: 1,
                  textAlign: "right",
                  fontWeight: 600,
                  fontSize: 14,
                  color: "var(--tx)",
                }}
              >
                ${transaction.balance.toFixed(2)}
              </span>
              <span
                style={{
                  width: 28,
                  display: "flex",
                  justifyContent: "center",
                  transform:
                    expandedId === transaction.id
                      ? "rotate(180deg)"
                      : "rotate(0)",
                  transition: "transform .2s",
                  color: "var(--t3)",
                }}
              >
                <Icon icon={Icons.chevronDown} size={16} />
              </span>
            </div>

            {expandedId === transaction.id && (
              <div
                style={{
                  padding: "12px 24px 16px",
                  background: "var(--c2)",
                  borderBottom: "1px solid var(--b2)",
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                    gap: 12,
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "var(--t3)",
                        textTransform: "uppercase",
                        marginBottom: 2,
                      }}
                    >
                      Date
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--tx)",
                      }}
                    >
                      {transaction.date}
                    </span>
                  </div>
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "var(--t3)",
                        textTransform: "uppercase",
                        marginBottom: 2,
                      }}
                    >
                      Type
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--tx)",
                      }}
                    >
                      {transaction.type === "charge" ? "Charge" : "Payment"}
                    </span>
                  </div>
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "var(--t3)",
                        textTransform: "uppercase",
                        marginBottom: 2,
                      }}
                    >
                      Status
                    </span>
                    <StatusBadge status={transaction.status} />
                  </div>
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "var(--t3)",
                        textTransform: "uppercase",
                        marginBottom: 2,
                      }}
                    >
                      Balance
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "var(--tx)",
                      }}
                    >
                      ${transaction.balance.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </Card>
    </>
  );
}

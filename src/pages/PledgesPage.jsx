import { Button, Icon, StatusBadge } from "../components/ui";
import { Icons } from "../components/icons";
import { PAGE_IDS } from "../constants/pageIds";
import { mockPledges } from "../data/mockData";

/**
 * List of pledge commitments with progress bars.
 */
export function PledgesPage({ onNavigate }) {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <p style={{ fontSize: 14, color: "var(--t3)" }}>
          Track your giving commitments
        </p>
        <Button autoWidth onClick={() => onNavigate(PAGE_IDS.NEW_PLEDGE)}>
          <Icon icon={Icons.plus} size={16} /> New Pledge
        </Button>
      </div>

      {mockPledges.map((pledge) => {
        const percentPaid = Math.round((pledge.paid / pledge.total) * 100);
        const isActive = pledge.status === "active";

        return (
          <div
            key={pledge.id}
            style={{
              background: "var(--c)",
              borderRadius: 12,
              padding: "20px 24px",
              boxShadow: "var(--sh)",
              marginBottom: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <div>
                <h4
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: "var(--tx)",
                    marginBottom: 2,
                  }}
                >
                  {pledge.description}
                </h4>
                <div style={{ fontSize: 12, color: "var(--t3)" }}>
                  {pledge.frequency} · {pledge.startDate} – {pledge.endDate}
                </div>
              </div>
              <StatusBadge
                status={isActive ? "Open" : "Closed"}
                label={isActive ? "Active" : "Completed"}
              />
            </div>

            <div>
              <div
                style={{
                  width: "100%",
                  height: 6,
                  background: "var(--c3)",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: 3,
                    width: `${percentPaid}%`,
                    background: isActive ? "var(--ac)" : "var(--ok)",
                    transition: "width .6s",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 12,
                  color: "var(--t3)",
                  marginTop: 6,
                }}
              >
                <span>${pledge.paid.toLocaleString()} paid</span>
                <span style={{ fontWeight: 600 }}>
                  ${pledge.total.toLocaleString()} total
                </span>
              </div>
            </div>

            {isActive && pledge.nextInstallment && (
              <div
                style={{
                  marginTop: 12,
                  padding: "10px 14px",
                  background: "var(--c2)",
                  borderRadius: 8,
                  fontSize: 13,
                  color: "var(--t2)",
                }}
              >
                Next installment: <strong>{pledge.nextInstallment}</strong> · $
                {(pledge.total / 12).toFixed(2)}
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

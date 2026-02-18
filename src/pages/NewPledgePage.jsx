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
 * Form to create a new pledge commitment.
 */
export function NewPledgePage({ onNavigate }) {
  return (
    <>
      <BackButton onClick={() => onNavigate(PAGE_IDS.PLEDGES)}>
        <Icon icon={Icons.arrowLeft} size={16} /> Back to Pledges
      </BackButton>

      <Card>
        <CardHeader>Create a New Pledge</CardHeader>
        <div style={{ padding: "0 24px 24px" }}>
          <FormGroup label="Description">
            <Input placeholder="e.g., Building Fund 2026" />
          </FormGroup>

          <FormGroup label="Total Pledge Amount">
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
                placeholder="5,000"
              />
            </div>
          </FormGroup>

          <FormGroup label="Frequency">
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
              <option>One-Time</option>
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Annually</option>
            </select>
          </FormGroup>

          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <FormGroup label="Start Date">
                <Input type="date" defaultValue="2026-03-01" />
              </FormGroup>
            </div>
            <div style={{ flex: 1 }}>
              <FormGroup label="End Date">
                <Input type="date" defaultValue="2026-12-01" />
              </FormGroup>
            </div>
          </div>
        </div>

        <CardFooter>
          <OutlinedButton onClick={() => onNavigate(PAGE_IDS.PLEDGES)}>
            Cancel
          </OutlinedButton>
          <Button autoWidth onClick={() => onNavigate(PAGE_IDS.PLEDGES)}>
            Create Pledge
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}

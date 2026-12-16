const TONES = {
  "In progress": "blue",
  "Awaiting approval": "amber",
  Reopened: "amber",
  Resolved: "green",
  Closed: "gray",
  High: "red",
  Medium: "amber",
  Low: "gray",
};

export default function StatusBadge({ status }) {
  return <span className={`badge badge--${TONES[status] || "gray"}`}>{status}</span>;
}

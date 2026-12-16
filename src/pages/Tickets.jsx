import { useNavigate } from "react-router-dom";
import { Plus, RotateCcw } from "lucide-react";
import { useTickets } from "../context/TicketsContext";
import { formatDate } from "../utils/format";
import { openChat } from "../utils/askBridge";
import StatusBadge from "../components/StatusBadge";

export default function Tickets() {
  const { tickets, reset } = useTickets();
  const navigate = useNavigate();

  return (
    <div className="container page">
      <div className="page__head">
        <div>
          <h1>My Tickets</h1>
          <p className="muted">Track the status of your requests and incidents.</p>
        </div>
        <div className="ticket-head__actions">
          <button className="btn btn--ghost" onClick={reset} title="Restore the demo tickets">
            <RotateCcw size={16} /> Reset demo
          </button>
          <button className="btn btn--primary" onClick={openChat}>
            <Plus size={18} /> Raise a ticket
          </button>
        </div>
      </div>

      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Subject</th>
              <th>Category</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Last updated</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id} className="row-link" onClick={() => navigate(`/tickets/${t.id}`)}>
                <td className="mono">{t.id}</td>
                <td><strong>{t.subject}</strong></td>
                <td>{t.category}</td>
                <td><StatusBadge status={t.priority} /></td>
                <td><StatusBadge status={t.status} /></td>
                <td className="muted">{formatDate(t.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

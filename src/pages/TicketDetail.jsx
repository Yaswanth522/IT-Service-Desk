import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, MessageCircle, Paperclip, Send } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTickets } from "../context/TicketsContext";
import { initialsFromName } from "../utils/name";
import { formatDateTime } from "../utils/format";
import { openChat } from "../utils/askBridge";
import StatusBadge from "../components/StatusBadge";

const CLOSED = ["Resolved", "Closed"];

function SlaChip({ ticket }) {
  if (CLOSED.includes(ticket.status)) return <span className="sla sla--ok">SLA met</span>;
  const hours = Math.round((new Date(ticket.slaDue) - Date.now()) / 36e5);
  if (hours < 0) return <span className="sla sla--late">SLA breached</span>;
  if (hours < 24) return <span className="sla sla--warn">Due in {hours}h</span>;
  return <span className="sla sla--ok">Due in {Math.round(hours / 24)}d</span>;
}

export default function TicketDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { getTicket, addComment, setStatus } = useTickets();
  const [draft, setDraft] = useState("");
  const ticket = getTicket(id);

  if (!ticket) {
    return (
      <div className="container page">
        <Link to="/tickets" className="link"><ArrowLeft size={16} /> Back to tickets</Link>
        <h1 style={{ marginTop: 16 }}>Ticket {id} not found</h1>
      </div>
    );
  }

  const isClosed = CLOSED.includes(ticket.status);

  function handleSubmit(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    addComment(ticket.id, text);
    setDraft("");
  }

  const details = [
    ["Requester", user?.name],
    ["Type", ticket.type],
    ["Category", `${ticket.category} › ${ticket.subcategory}`],
    ["Impact", ticket.impact],
    ["Urgency", ticket.urgency],
    ["Assigned to", ticket.assignee],
    ["Group", ticket.assignmentGroup],
    ["Device", ticket.device],
    ["Opened via", ticket.channel],
    ["Created", formatDateTime(ticket.createdAt)],
    ["Last updated", formatDateTime(ticket.updatedAt)],
    ["SLA due", formatDateTime(ticket.slaDue)],
  ];

  return (
    <div className="container page">
      <Link to="/tickets" className="link"><ArrowLeft size={16} /> Back to tickets</Link>

      <div className="ticket-head">
        <div>
          <div className="ticket-head__meta">
            <span className="mono">{ticket.id}</span>
            <StatusBadge status={ticket.status} />
            <StatusBadge status={ticket.priority} />
            <SlaChip ticket={ticket} />
          </div>
          <h1>{ticket.subject}</h1>
        </div>
        <div className="ticket-head__actions">
          <button className="btn btn--ghost" onClick={openChat}>
            <MessageCircle size={18} /> Ask the bot about this
          </button>
          {isClosed ? (
            <button className="btn btn--ghost" onClick={() => setStatus(ticket.id, "Reopened")}>Reopen</button>
          ) : (
            <button className="btn btn--primary" onClick={() => setStatus(ticket.id, "Closed")}>Close ticket</button>
          )}
        </div>
      </div>

      <div className="ticket-layout">
        <div className="ticket-main">
          <section className="card panel">
            <h2>Description</h2>
            <p className="ticket-desc">{ticket.description}</p>
            {ticket.attachments.length > 0 && (
              <div className="attachments">
                {ticket.attachments.map((a) => (
                  <span key={a} className="attachment"><Paperclip size={14} /> {a}</span>
                ))}
              </div>
            )}
          </section>

          <section className="card panel">
            <h2>Activity</h2>
            <ol className="thread">
              {ticket.comments.map((c, i) => {
                const name = c.role === "user" ? user?.name : c.author;
                if (c.role === "system") {
                  return (
                    <li key={i} className="thread__system">
                      <Clock size={14} /> {c.text}
                      <span className="muted small">{formatDateTime(c.time)}</span>
                    </li>
                  );
                }
                return (
                  <li key={i} className={`thread__item thread__item--${c.role}`}>
                    <span className="thread__avatar">{initialsFromName(name || "?")}</span>
                    <div className="thread__bubble">
                      <div className="thread__who">
                        <strong>{name}</strong>
                        {c.role === "agent" && <span className="thread__tag">IT Support</span>}
                        <span className="muted small">{formatDateTime(c.time)}</span>
                      </div>
                      <p>{c.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <form className="reply" onSubmit={handleSubmit}>
              <textarea
                rows={3}
                placeholder={isClosed ? "Add a comment (reopen the ticket if the issue is back)" : "Add a comment for IT Support…"}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button className="btn btn--primary" type="submit" disabled={!draft.trim()}>
                <Send size={16} /> Post comment
              </button>
            </form>
          </section>
        </div>

        <aside className="card panel ticket-side">
          <h2>Details</h2>
          <dl>
            {details.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </div>
  );
}

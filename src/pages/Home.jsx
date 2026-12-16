import { Link } from "react-router-dom";
import { AlertTriangle, AppWindow, ArrowRight, KeyRound, Laptop, MessageCircle, Search } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useSearch } from "../context/SearchContext";
import { ARTICLES, QUICK_ACTIONS } from "../data";
import { useTickets } from "../context/TicketsContext";
import { formatDate } from "../utils/format";
import { openChat } from "../utils/askBridge";
import StatusBadge from "../components/StatusBadge";

const ICONS = { AlertTriangle, AppWindow, KeyRound, Laptop };
const SUGGESTIONS = ["How do I connect to the VPN?", "How do I set up MFA?", "How do I request software?"];

export default function Home() {
  const { user } = useAuth();
  const { openSearch } = useSearch();
  const [query, setQuery] = useState("");
  const firstName = user?.name.split(" ")[0];
  const { tickets } = useTickets();
  const openTickets = tickets.filter((t) => !["Resolved", "Closed"].includes(t.status));

  function handleSearch(e) {
    e.preventDefault();
    openSearch(query);
  }

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <h1>Hi {firstName}, how can we help?</h1>
          <p>Search for answers, raise a request, or chat with our virtual agent.</p>
          <form className="search" onSubmit={handleSearch}>
            <Search size={20} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the knowledge base, e.g. “how do I connect to the VPN?”"
            />
            <button className="btn btn--primary" type="submit">Search</button>
          </form>
          <div className="chips">
            {SUGGESTIONS.map((s) => (
              <button key={s} className="chip" onClick={() => openSearch(s)}>{s}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="container section section--overlap">
        <div className="grid grid--4">
          {QUICK_ACTIONS.map(({ key, title, text, icon }) => {
            const Icon = ICONS[icon];
            return (
              <button key={key} className="card action" onClick={openChat}>
                <span className="action__icon"><Icon size={22} /></span>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="container section grid grid--2">
        <div className="card panel">
          <div className="panel__head">
            <h2>My open tickets</h2>
            <Link to="/tickets" className="link">View all <ArrowRight size={16} /></Link>
          </div>
          <ul className="list">
            {openTickets.map((t) => (
              <li key={t.id}>
                <Link to={`/tickets/${t.id}`} className="list__link">
                  <strong>{t.subject}</strong>
                  <span className="muted small">{t.id} · Updated {formatDate(t.updatedAt)}</span>
                </Link>
                <StatusBadge status={t.status} />
              </li>
            ))}
            {openTickets.length === 0 && <li className="muted">No open tickets 🎉</li>}
          </ul>
        </div>

        <div className="card panel">
          <div className="panel__head">
            <h2>Popular articles</h2>
            <Link to="/kb" className="link">Browse <ArrowRight size={16} /></Link>
          </div>
          <ul className="list">
            {ARTICLES.slice(0, 3).map((a) => (
              <li key={a.title}>
                <div>
                  <strong>{a.title}</strong>
                  <span className="muted small">{a.category} · {a.read} read</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container section">
        <div className="cta">
          <div>
            <h2>Need help right now?</h2>
            <p>Our virtual agent can reset passwords, raise tickets and answer IT questions 24/7.</p>
          </div>
          <button className="btn btn--light" onClick={openChat}>
            <MessageCircle size={18} /> Chat with IT
          </button>
        </div>
      </section>
    </>
  );
}

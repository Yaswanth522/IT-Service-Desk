import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, Sparkles, Ticket, X } from "lucide-react";
import { useSearch } from "../context/SearchContext";
import { useTickets } from "../context/TicketsContext";
import { ARTICLES } from "../data";
import { HIDE_LAUNCHER_CLASS, prewarm } from "../utils/askBridge";
import { useAskAnswer } from "../utils/useAskAnswer";
import AnswerCard from "./AnswerCard";

/**
 * Phrased as informational questions on purpose: a fault-shaped query
 * ("my laptop is broken") routes to a troubleshooting flow, which opens with
 * a question rather than an answer, the wrong thing to show as a search result.
 */
const SUGGESTIONS = [
  "How do I connect to the company VPN?",
  "How do I set up multi-factor authentication?",
  "How do I request new software?",
  "What is the password policy?",
];

function matches(text, hay) {
  const words = text.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  return words.length > 0 && words.every((w) => hay.toLowerCase().includes(w));
}

export default function SearchDialog() {
  const { open, initialQuery, closeSearch } = useSearch();
  const { tickets } = useTickets();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");

  const answer = useAskAnswer(asked, { enabled: open });
  const typing = query.trim() && !asked;
  const articleHits = typing ? ARTICLES.filter((a) => matches(query, `${a.title} ${a.category}`)).slice(0, 4) : [];
  const ticketHits = typing ? tickets.filter((t) => matches(query, `${t.id} ${t.subject} ${t.category}`)).slice(0, 3) : [];

  useEffect(() => {
    if (!open) return;
    const q = initialQuery.trim();
    setQuery(q);
    setAsked(q);
    prewarm();
    // The floating chat launcher would sit on top of the answer; openChat() brings it back.
    document.body.classList.add(HIDE_LAUNCHER_CLASS);
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 50);
    return () => {
      clearTimeout(focusTimer);
      document.body.classList.remove(HIDE_LAUNCHER_CLASS);
    };
  }, [open, initialQuery]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => e.key === "Escape" && closeSearch();
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeSearch]);

  if (!open) return null;

  function askQuestion(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    setAsked(trimmed);
  }

  function goTo(href) {
    closeSearch();
    navigate(href);
  }

  return (
    <div className="sd__backdrop" onMouseDown={closeSearch}>
      <div className="sd" role="dialog" aria-modal="true" aria-label="Search IT help" onMouseDown={(e) => e.stopPropagation()}>
        <form className="sd__form" onSubmit={(e) => { e.preventDefault(); askQuestion(query); }}>
          <Sparkles size={20} className="sd__sparkle" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setAsked(""); }}
            placeholder="Search the knowledge base or ask a question"
            aria-label="Search IT help"
          />
          {query && !asked && <button type="submit" className="btn btn--primary sd__ask">Ask</button>}
          <button type="button" className="icon-btn" onClick={closeSearch} aria-label="Close search"><X size={18} /></button>
        </form>

        <div className="sd__body">
          {asked ? (
            <AnswerCard query={asked} answer={answer} onContinue={closeSearch} />
          ) : (
            <>
              {typing && (
                <div className="sd__section">
                  <span className="sd__label">Quick matches</span>
                  {articleHits.length + ticketHits.length === 0 ? (
                    <p className="muted small">No articles or tickets match “{query.trim()}”. Press Enter to ask the assistant.</p>
                  ) : (
                    <ul className="sd__list">
                      {ticketHits.map((t) => (
                        <li key={t.id}>
                          <button type="button" onClick={() => goTo(`/tickets/${t.id}`)}>
                            <Ticket size={16} /> <strong>{t.subject}</strong>
                            <span className="muted small">{t.id} · {t.status}</span>
                          </button>
                        </li>
                      ))}
                      {articleHits.map((a) => (
                        <li key={a.title}>
                          <button type="button" onClick={() => askQuestion(a.title)}>
                            <BookOpen size={16} /> <strong>{a.title}</strong>
                            <span className="muted small">{a.category}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <div className="sd__section">
                <span className="sd__label">Try asking</span>
                <div className="sd__chips">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} type="button" onClick={() => askQuestion(s)}>
                      <Sparkles size={14} /> {s}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="sd__footer" aria-hidden="true">
          <span><kbd>↵</kbd> to ask</span>
          <span><kbd>Esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}

import { createContext, useContext, useEffect, useState } from "react";
import { SEED_TICKETS } from "../data";

const TicketsContext = createContext(null);
const STORAGE_KEY = "it-service-desk:tickets";

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through to seed data
  }
  return SEED_TICKETS;
}

const now = () => new Date().toISOString();

export function TicketsProvider({ children }) {
  const [tickets, setTickets] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      // not persisted; fine for a demo
    }
  }, [tickets]);

  function update(id, fn) {
    setTickets((all) => all.map((t) => (t.id === id ? { ...fn(t), updatedAt: now() } : t)));
  }

  function addComment(id, text) {
    update(id, (t) => ({
      ...t,
      comments: [...t.comments, { author: "requester", role: "user", time: now(), text }],
    }));
  }

  function setStatus(id, status) {
    update(id, (t) => ({
      ...t,
      status,
      comments: [
        ...t.comments,
        { author: "System", role: "system", time: now(), text: `Status changed to ${status} by requester.` },
      ],
    }));
  }

  function reset() {
    setTickets(SEED_TICKETS);
  }

  const getTicket = (id) => tickets.find((t) => t.id === id) || null;

  return (
    <TicketsContext.Provider value={{ tickets, getTicket, addComment, setStatus, reset }}>
      {children}
    </TicketsContext.Provider>
  );
}

export function useTickets() {
  return useContext(TicketsContext);
}

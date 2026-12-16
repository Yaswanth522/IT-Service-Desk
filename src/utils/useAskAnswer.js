/**
 * Ask the live assistant a question and stream its answer back. Nothing here
 * is local content: if the assistant has no answer, the caller says so.
 */
import { useEffect, useState } from "react";
import { answerFor, ask, onWidget } from "./askBridge";

const ANSWER_TIMEOUT_MS = 25000;
const IDLE = { status: "idle", text: "" };

export function useAskAnswer(query, { enabled = true } = {}) {
  const [state, setState] = useState(IDLE);
  const trimmed = typeof query === "string" ? query.trim() : "";

  useEffect(() => {
    if (!enabled || !trimmed) {
      setState(IDLE);
      return;
    }

    const existing = answerFor(trimmed);
    setState(
      existing?.text
        ? { status: existing.streaming ? "streaming" : "ready", text: existing.text }
        : { status: "loading", text: "" }
    );

    const off = onWidget("bot-message", (payload) => {
      // The welcome message that opens every session has isReply: false.
      if (!payload.isReply || !payload.text) return;
      setState({ status: payload.streaming ? "streaming" : "ready", text: payload.text });
    });

    ask(trimmed);

    const timer = setTimeout(() => {
      setState((prev) => (prev.status === "loading" ? { status: "timeout", text: "" } : prev));
    }, ANSWER_TIMEOUT_MS);

    return () => {
      off();
      clearTimeout(timer);
    };
  }, [trimmed, enabled]);

  return state;
}

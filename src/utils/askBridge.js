/**
 * Search ↔ widget bridge (ported from the Logitech clone's logiBridge).
 *
 * Search and chat are one conversation: the search dialog sends on the live
 * thread with the panel hidden (`send`), renders the reply it gets back
 * (`on("bot-message")`), and "Continue in chat" just reveals the same
 * transcript (`open`), so nothing is re-asked.
 *
 * Everything goes through the widget's public API; never reach into the iframe.
 */

const HOST_EVENTS = ["bot-message", "user-message", "uid"];
export const HIDE_LAUNCHER_CLASS = "hide-ym-launcher";

const subscribers = new Map();

/** The turn in flight, so a repeated query shares one answer instead of re-asking. */
let current = null;
/** Last question asked from search, sent to the bot as page context. */
let lastSearch = "";
let resolveReady;
const whenReady = new Promise((resolve) => {
  resolveReady = resolve;
});
let bridged = false;

function emit(event, payload) {
  if (event === "bot-message" && current && payload.isReply && payload.text) {
    current.text = payload.text;
    current.streaming = Boolean(payload.streaming);
  }
  const handlers = subscribers.get(event);
  if (!handlers) return;
  for (const handler of handlers) handler(payload);
}

/** The reply so far for `query`, or null if that is not the turn in flight. */
export function answerFor(query) {
  const trimmed = typeof query === "string" ? query.trim() : "";
  if (!trimmed || !current || current.query !== trimmed) return null;
  return { text: current.text, streaming: current.streaming };
}

export function getLastSearch() {
  return lastSearch;
}

/** Called by <ChatWidget /> once ChatWidget.init() has run. */
export function markWidgetReady() {
  const widget = window.ChatWidget;
  if (!widget) return;
  // Loader subscriptions survive destroy()/init(), so register them once.
  if (!bridged && typeof widget.on === "function") {
    bridged = true;
    for (const event of HOST_EVENTS) {
      widget.on(event, (payload) => emit(event, payload));
    }
  }
  resolveReady(widget);
}

/** Subscribe to a widget host event. Returns an unsubscribe function. */
export function onWidget(event, handler) {
  const handlers = subscribers.get(event) ?? new Set();
  handlers.add(handler);
  subscribers.set(event, handlers);
  return () => handlers.delete(handler);
}

/** Start the conversation before the user has typed, so the first answer isn't stuck behind session init. */
export function prewarm() {
  whenReady.then((widget) => widget.prewarm?.());
}

/** Ask on the live thread with the panel hidden; the reply arrives on "bot-message". */
export function ask(text) {
  const trimmed = typeof text === "string" ? text.trim() : "";
  if (!trimmed) return;
  if (current?.query === trimmed) return;
  current = { query: trimmed, text: "", streaming: false };
  lastSearch = trimmed;
  whenReady.then((widget) => widget.send?.(trimmed));
}

/** Reveal the chat panel (on the conversation search already started, if any). */
export function openChat() {
  document.body.classList.remove(HIDE_LAUNCHER_CLASS);
  whenReady.then((widget) => widget.open?.());
}

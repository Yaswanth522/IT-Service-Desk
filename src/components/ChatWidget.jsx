import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTickets } from "../context/TicketsContext";
import { ticketPayload } from "../utils/ticketPayload";
import { getLastSearch, markWidgetReady } from "../utils/askBridge";
import { BOT_ID, HOST, YM_LOADER_SRC, YM_WIDGET_CHANNEL } from "../utils/ymWidget";

const MAX_VISITED = 15;

function pageTypeFor(pathname) {
  if (pathname === "/") return "home";
  if (/^\/tickets\/[^/]+/.test(pathname)) return "ticket-detail";
  if (pathname.startsWith("/tickets")) return "tickets";
  if (pathname.startsWith("/kb")) return "knowledge-base";
  if (pathname.startsWith("/login")) return "login";
  return "other";
}

/**
 * Loads the Yellow.ai widget once, then re-inits it whenever the page or the
 * signed-in user or open ticket changes, so the payload always carries the
 * live login and ticket details. init() without destroy() first is a no-op, hence the destroy.
 */
export default function ChatWidget() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const { getTicket } = useTickets();
  const ticketId = pathname.match(/^\/tickets\/([^/]+)/)?.[1];
  const ticket = ticketId ? getTicket(decodeURIComponent(ticketId)) : null;
  // Re-init when anything about the open ticket changes (new comment, status).
  const ticketInfo = ticketPayload(ticket, user);
  const ticketKey = JSON.stringify(ticketInfo);
  const [scriptReady, setScriptReady] = useState(!!window.ChatWidget);
  const hasInitialized = useRef(false);
  const visitedUrls = useRef([]);

  useEffect(() => {
    if (window.ChatWidget) {
      setScriptReady(true);
      return;
    }
    console.info(`[IT Service Desk] widget build: ${YM_WIDGET_CHANNEL} (${YM_LOADER_SRC})`);
    const script = document.createElement("script");
    script.src = YM_LOADER_SRC;
    script.async = true;
    script.onload = () => setScriptReady(true);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (visitedUrls.current[visitedUrls.current.length - 1] !== pathname) {
      visitedUrls.current = [...visitedUrls.current, pathname].slice(-MAX_VISITED);
    }
  }, [pathname]);

  useEffect(() => {
    if (!scriptReady || typeof window.ChatWidget === "undefined") return;

    if (hasInitialized.current && typeof window.ChatWidget.destroy === "function") {
      window.ChatWidget.destroy();
    }

    window.ChatWidget.init({
      // Search renders the reply in its own card, so it needs the reply events.
      hostEvents: true,
      yellowMessenger: {
        botId: BOT_ID,
        host: HOST,
        payload: {
          source: "it-service-desk",
          ...(user ? { email: user.email, name: user.name } : {}),
          pageType: pageTypeFor(pathname),
          visitedUrls: [...visitedUrls.current],
          lastSearch: getLastSearch() || "--",
          ...JSON.parse(ticketKey),
        },
      },
    });
    hasInitialized.current = true;
    // Re-announced after every re-init; the bridge registers its listeners once.
    markWidgetReady();
  }, [scriptReady, user?.email, user?.name, pathname, ticketKey]);

  return null;
}

/**
 * Yellow.ai chat widget settings.
 *
 * Knowledge search needs ChatWidget.send / prewarm / on, which only exist on
 * the staging widget build until they ship to prod — so staging is the
 * default. Set VITE_YM_WIDGET_CHANNEL=prod to load the released build (chat
 * still works there; the search answer card will time out).
 */
const CDN = "https://cdn.yellowmessenger.com/plugin/widget-v3";
const CHANNEL = (import.meta.env.VITE_YM_WIDGET_CHANNEL || "staging").trim();

export const YM_WIDGET_CHANNEL = CHANNEL === "prod" ? "prod" : "staging";
export const YM_LOADER_SRC = `${CDN}/${YM_WIDGET_CHANNEL}/dist/loader.umd.js`;
export const BOT_ID = "x1797317271629";
export const HOST = "https://r4.nexus.yellow.ai";

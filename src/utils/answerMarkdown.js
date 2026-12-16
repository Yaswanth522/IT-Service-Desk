/**
 * Rendering for the assistant's replies (markdown, same renderer as the chat
 * widget), plus pulling the cited sources out of the answer text.
 */
import DOMPurify from "dompurify";
import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: true });

/** The assistant ends with its own "Sources:" list; those render as cards, so strip it. */
const TRAILING_SOURCES_RE = /\n\s*\**\s*sources?\s*:?\s*\**\s*:?\s*\n[\s\S]*$/i;

export function stripSourcesSection(markdown) {
  if (!markdown) return "";
  const stripped = markdown.replace(TRAILING_SOURCES_RE, "");
  return stripped.trim().length > 40 ? stripped.trim() : markdown;
}

export function renderAnswer(markdown) {
  if (!markdown) return "";
  const html = marked.parse(markdown, { async: false });
  return DOMPurify.sanitize(html, { ADD_ATTR: ["target", "rel"] });
}

const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
// Citations can arrive as raw HTML anchors as well as markdown links.
const ANCHOR_RE = /<a\s[^>]*href=["'](https?:\/\/[^"']+)["'][^>]*>(.*?)<\/a>/gis;
const BARE_URL_RE = /(?<![("'=])\bhttps?:\/\/[^\s<>)"']+/g;

function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

/** Sources the assistant cited, deduped by URL (first mention wins). */
export function extractSources(markdown) {
  if (!markdown) return [];
  const seen = new Map();
  for (const [, label, url] of markdown.matchAll(LINK_RE)) {
    if (!seen.has(url)) seen.set(url, { title: label.trim(), url, site: hostOf(url) });
  }
  for (const [, url, label] of markdown.matchAll(ANCHOR_RE)) {
    const title = label.replace(/<[^>]*>/g, "").trim();
    if (!seen.has(url)) seen.set(url, { title: title || hostOf(url), url, site: hostOf(url) });
  }
  for (const [url] of markdown.matchAll(BARE_URL_RE)) {
    const clean = url.replace(/[.,;]+$/, "");
    if (!seen.has(clean)) seen.set(clean, { title: hostOf(clean), url: clean, site: hostOf(clean) });
  }
  return [...seen.values()];
}

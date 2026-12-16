import { Sparkles } from "lucide-react";
import { openChat } from "../utils/askBridge";
import { extractSources, renderAnswer, stripSourcesSection } from "../utils/answerMarkdown";

/** The live assistant's grounded answer, with the sources it cited. */
export default function AnswerCard({ query, answer, onContinue }) {
  const { status, text } = answer;
  const isStreaming = status === "streaming" || status === "loading";
  const sources = extractSources(text);
  const body = sources.length > 0 ? stripSourcesSection(text) : text;
  // Actions wait for the answer, except on timeout, which needs the way out.
  const hasAnswer = Boolean(text) || status === "timeout";

  function handleContinue() {
    onContinue?.();
    openChat();
  }

  return (
    <section className="answer" aria-label="Knowledge answer">
      <header className="answer__head">
        <span className="answer__brand"><Sparkles size={15} /> IT Assistant</span>
        <span className="answer__status">{isStreaming ? "Answering…" : "From the IT knowledge base"}</span>
      </header>

      {status === "timeout" ? (
        <p className="answer__empty">
          The assistant is taking longer than usual. Continue in chat to pick this up there.
        </p>
      ) : !text ? (
        <div className="answer__skeleton" aria-live="polite" aria-label={`Searching for ${query}`}>
          <span /><span /><span />
        </div>
      ) : (
        <div
          className={`answer__body${status === "streaming" ? " is-streaming" : ""}`}
          // Assistant markdown, sanitized in renderAnswer.
          dangerouslySetInnerHTML={{ __html: renderAnswer(body) }}
        />
      )}

      {sources.length > 0 && (
        <div className="answer__sources">
          <span className="answer__label">{sources.length === 1 ? "1 source" : `${sources.length} sources`}</span>
          <ol>
            {sources.map((s, i) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noreferrer noopener">
                  <span className="answer__site"><span className="answer__num">{i + 1}</span>{s.site}</span>
                  <span className="answer__title">{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}

      {hasAnswer && (
        <div className="answer__actions">
          <button type="button" className="btn btn--primary" onClick={handleContinue}>Continue in chat</button>
        </div>
      )}
    </section>
  );
}

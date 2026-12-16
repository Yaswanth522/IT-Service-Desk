import { BookOpen } from "lucide-react";
import { ARTICLES } from "../data";
import { openChat } from "../utils/askBridge";

export default function KnowledgeBase() {
  return (
    <div className="container page">
      <div className="page__head">
        <div>
          <h1>Knowledge Base</h1>
          <p className="muted">Step-by-step guides for the most common IT questions.</p>
        </div>
      </div>

      <div className="grid grid--3">
        {ARTICLES.map((a) => (
          <button key={a.title} className="card article" onClick={openChat}>
            <span className="action__icon"><BookOpen size={20} /></span>
            <span className="article__cat">{a.category}</span>
            <h3>{a.title}</h3>
            <span className="muted small">{a.read} read</span>
          </button>
        ))}
      </div>
    </div>
  );
}

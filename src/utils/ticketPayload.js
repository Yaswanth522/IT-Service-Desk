import { formatDateTime } from "./format";

/** Bot flows treat "--" as "not applicable", so every ticket field is always set. */
const NONE = "--";

const authorName = (c, user) => (c.role === "user" ? user?.name || "Requester" : c.author);

/**
 * Every key detail of the open ticket, flattened for the bot payload.
 * Comments go as a structured list and as plain text (easier to hand to an LLM node).
 */
export function ticketPayload(ticket, user) {
  if (!ticket) {
    return {
      ticketId: NONE, ticketSubject: NONE, ticketType: NONE, ticketStatus: NONE,
      ticketPriority: NONE, ticketCategory: NONE, ticketSubcategory: NONE,
      ticketImpact: NONE, ticketUrgency: NONE, ticketChannel: NONE,
      ticketCreatedAt: NONE, ticketUpdatedAt: NONE, ticketSlaDue: NONE,
      ticketAssignee: NONE, ticketAssignmentGroup: NONE, ticketDevice: NONE,
      ticketDescription: NONE, ticketAttachments: NONE,
      ticketComments: [], ticketCommentCount: 0, ticketCommentsText: NONE, ticketLastComment: NONE,
    };
  }

  const comments = ticket.comments.map((c) => ({
    author: authorName(c, user),
    role: c.role,
    time: formatDateTime(c.time),
    text: c.text,
  }));
  const last = comments[comments.length - 1];

  return {
    ticketId: ticket.id,
    ticketSubject: ticket.subject,
    ticketType: ticket.type,
    ticketStatus: ticket.status,
    ticketPriority: ticket.priority,
    ticketCategory: ticket.category,
    ticketSubcategory: ticket.subcategory || NONE,
    ticketImpact: ticket.impact || NONE,
    ticketUrgency: ticket.urgency || NONE,
    ticketChannel: ticket.channel || NONE,
    ticketCreatedAt: formatDateTime(ticket.createdAt),
    ticketUpdatedAt: formatDateTime(ticket.updatedAt),
    ticketSlaDue: ticket.slaDue ? formatDateTime(ticket.slaDue) : NONE,
    ticketAssignee: ticket.assignee || NONE,
    ticketAssignmentGroup: ticket.assignmentGroup || NONE,
    ticketDevice: ticket.device || NONE,
    ticketDescription: ticket.description,
    ticketAttachments: ticket.attachments.length ? ticket.attachments.join(", ") : NONE,
    ticketComments: comments,
    ticketCommentCount: comments.length,
    ticketCommentsText: comments.length
      ? comments.map((c) => `[${c.time}] ${c.author} (${c.role}): ${c.text}`).join("\n")
      : NONE,
    ticketLastComment: last ? `${last.author}: ${last.text}` : NONE,
  };
}

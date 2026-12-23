/** 194: leaves a question written in aiRIM's box, not sent. Same key as the unsent draft of AiRimConversation, which clears it when the question is sent. */
export const leaveAiRimDraft194 = (ownerId: string | null | undefined, question: string) => {
  try { sessionStorage.setItem(`matchrim.airim_draft136:${ownerId ?? 'anonymous'}`, question.slice(0, 120)); } catch { /* aiRIM opens empty */ } };
// 197 (owner's iPhone): «Pregúntaselo a aiRIM» left the question written and it had to be sent again. It is asked once, on
// arrival; if it cannot be sent, the draft above still has it.
const ask197 = (ownerId: string | null | undefined) => `matchrim.airim_ask197:${ownerId ?? 'anonymous'}`;
export const askAiRim197 = (ownerId: string | null | undefined, question: string) => { leaveAiRimDraft194(ownerId, question);
  try { sessionStorage.setItem(ask197(ownerId), JSON.stringify({ at: Date.now(), question: question.slice(0, 120) })); } catch { /* the draft is there */ } };
/** The question to ask now, once: a minute later it is only a draft. */
export const takeAsk197 = (ownerId: string | null | undefined, now = Date.now()): string | null => { try { const raw = sessionStorage.getItem(ask197(ownerId)); if (!raw) return null; sessionStorage.removeItem(ask197(ownerId));
  const kept = JSON.parse(raw) as { at?: unknown; question?: unknown }; return typeof kept.at === 'number' && now - kept.at < 60_000 && typeof kept.question === 'string' && kept.question.trim() ? kept.question : null; } catch { return null; } };

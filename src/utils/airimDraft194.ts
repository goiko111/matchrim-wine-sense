/** 194: leaves a question written in aiRIM's box, not sent. Same key as the unsent draft of AiRimConversation, which clears it when the question is sent. */
export const leaveAiRimDraft194 = (ownerId: string | null | undefined, question: string) => {
  try { sessionStorage.setItem(`matchrim.airim_draft136:${ownerId ?? 'anonymous'}`, question.slice(0, 120)); } catch { /* aiRIM opens empty */ } };

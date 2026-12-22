/** 191: the parts of a tasting note, written into the person's own note. What was already there goes first and is never lost. */
export const NOTE_PARTS191 = ['Vista', 'Nariz', 'Boca', 'Final', 'Puntos (de 100)'] as const;
export const noteWithParts191 = (text: string): string => { const own = text.trim(), left = NOTE_PARTS191.filter(part => !own.includes(`${part}:`)).map(part => `${part}: `);
  return [own, left.join('\n')].filter(Boolean).join(own ? '\n\n' : ''); };

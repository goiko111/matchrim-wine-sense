// 166 (real iPhone, 30-nov-2026): the phone read «REMELLURI» as «Remellor» and the app answered «No vemos tu vino»
// although the store had put Remelluri Reserva forward. A reader's slip changes letters inside a long word; it does
// not add an ending. Two long words that start alike and differ by at most two letters are the same word misread,
// unless one is simply the other with letters added («minervois» / «minervoise» stay different on purpose).
const distance = (a: string, b: string) => { let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) { const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next; }
  return row[b.length]; };
export const ocrNear166 = (a: string, b: string) => {
  if (a === b) return true;
  if (a.length < 7 || b.length < 7 || Math.abs(a.length - b.length) > 2 || /\d/.test(a + b)) return false;
  if (a.startsWith(b) || b.startsWith(a)) return false;
  let same = 0; while (same < a.length && same < b.length && a[same] === b[same]) same += 1;
  return same >= 5 && distance(a, b) <= 2;
};

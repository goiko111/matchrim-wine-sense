// 199: Vivino gives the person's wines in a .zip. Only what is needed to read text files out of one: the directory at the
// end, and each entry stored as it is or deflated.
const MOST = 40_000_000;
const inflate = async (bytes: Uint8Array): Promise<Uint8Array> => { const stream = new Blob([bytes as unknown as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw' as CompressionFormat)), reader = stream.getReader(), parts: Uint8Array[] = []; let size = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.length; if (size > MOST) { void reader.cancel(); throw new Error('ZIP_BIG'); } parts.push(value); }
  const all = new Uint8Array(size); let at = 0; for (const part of parts) { all.set(part, at); at += part.length; } return all; };
export const readZip199 = async (bytes: Uint8Array, wanted: (name: string) => boolean): Promise<Array<{ name: string; bytes: Uint8Array }>> => {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength); let end = bytes.length - 22; while (end >= 0 && end > bytes.length - 65_558 && view.getUint32(end, true) !== 0x06054b50) end -= 1;
  if (end < 0 || view.getUint32(end, true) !== 0x06054b50) throw new Error('ZIP_END'); const out: Array<{ name: string; bytes: Uint8Array }> = []; let at = view.getUint32(end + 16, true);
  for (let left = view.getUint16(end + 10, true); left > 0 && out.length < 12; left -= 1) { if (view.getUint32(at, true) !== 0x02014b50) throw new Error('ZIP_ENTRY');
    const flags = view.getUint16(at + 8, true), method = view.getUint16(at + 10, true), packed = view.getUint32(at + 20, true), named = view.getUint16(at + 28, true), local = view.getUint32(at + 42, true), name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + named));
    if (wanted(name)) { if (flags & 1) throw new Error('ZIP_LOCKED'); const from = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true), body = bytes.subarray(from, from + packed);
      if (method !== 0 && method !== 8) throw new Error('ZIP_METHOD'); out.push({ name, bytes: method ? await inflate(body) : body }); }
    at += 46 + named + view.getUint16(at + 30, true) + view.getUint16(at + 32, true); }
  return out; };

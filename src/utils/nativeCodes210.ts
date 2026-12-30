import { Capacitor, registerPlugin } from '@capacitor/core';
import { prepareImageForAnalysis } from './imageAnalysis';
import { listCode210, type ListLink210 } from './listLink210';
import { inTurn197 } from './nativeOcrLines143';

// 210: the QR of a photo, read by the phone itself (Apple Vision). Whatever goes wrong the answer is null, and the photo is read as a list, as always.
const native = registerPlugin<{ readCodes(input: { requestId: string; image: string }): Promise<unknown> }>('MatchrimOCR');
const id = () => globalThis.crypto.randomUUID?.() ?? [8, 4, 4, 4, 12].map((size, part) => { const hex = Array.from(globalThis.crypto.getRandomValues(new Uint8Array(size)), byte => (byte & 15).toString(16)).join(''); return part === 2 ? `4${hex.slice(1)}` : part === 3 ? `8${hex.slice(1)}` : hex; }).join('-');
export const listInPhoto210 = async (file: File, signal?: AbortSignal): Promise<ListLink210 | null> => {
  if (!Capacitor.isNativePlatform() || !Capacitor.isPluginAvailable('MatchrimOCR')) return null;
  try {
    const { dataUrl } = await prepareImageForAnalysis(file, 1600, signal), requestId = id();
    const reply = await inTurn197(async () => signal?.aborted ? null : native.readCodes({ requestId, image: dataUrl })) as { requestId?: unknown; codes?: unknown } | null;
    return !signal?.aborted && reply?.requestId === requestId && Array.isArray(reply.codes) ? listCode210(reply.codes) : null;
  } catch { return null; }
};

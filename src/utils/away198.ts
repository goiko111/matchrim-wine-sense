// 198 (iOS): locking the phone or answering a call while a photo is read cuts the connection. The person came back to an
// error and had to start again; the photo was still there. What was cut that way is asked again by itself, once.
export const watchAway198 = () => {
  let away = document.visibilityState === 'hidden';
  const note = () => { if (document.visibilityState === 'hidden') away = true; };
  document.addEventListener('visibilitychange', note);
  return { away: () => away, stop: () => document.removeEventListener('visibilitychange', note),
    /** Back on screen, and a moment for the phone to find the network again. */
    back: () => new Promise<void>(resolve => { const soon = () => { window.setTimeout(resolve, 800); };
      if (document.visibilityState === 'visible') { soon(); return; }
      const seen = () => { if (document.visibilityState !== 'visible') return; document.removeEventListener('visibilitychange', seen); soon(); };
      document.addEventListener('visibilitychange', seen); }) }; };
export const againIfAway198 = async <T,>(read: () => Promise<T>, signal?: AbortSignal): Promise<T> => {
  const watch = watchAway198();
  try { return await read(); }
  catch (error) { if (signal?.aborted || !watch.away() || !(error instanceof TypeError)) throw error; // an answer of the server, even a bad one, is not a cut
    await watch.back(); if (signal?.aborted) throw error; return await read(); }
  finally { watch.stop(); } };

import { dropCopies199, isCopy199 } from './heal199';

// 199 (iOS): the phone gives the app five megabytes, two per letter, and the session lives there too. With no room left the
// renewed session could not be written (the person was signed out) and a finished taste test stopped half way. What can be
// asked for again gives way to everything else; if that is not enough, the write fails as it always did.
export const installRoom199 = () => {
  const put = Storage.prototype.setItem;
  Storage.prototype.setItem = function (this: Storage, key: string, value: string) {
    try { put.call(this, key, value); } catch (error) {
      if (this !== globalThis.localStorage || isCopy199(key)) throw error;
      if (dropCopies199()) try { put.call(this, key, value); return; } catch { /* still no room: the lists go too */ }
      if (!dropCopies199(true)) throw error;
      put.call(this, key, value);
    }
  };
};

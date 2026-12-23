import { useEffect, useRef, useState } from 'react';
import { Share } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { estimateListing139 } from '@/utils/storeListing139';
import { sendWine199, wineLink199, type SharedWine199 } from '@/utils/shareWine199';

type Store = { id: number; slug: string };
/** 199: «Enviar», in the bar of the two wine sheets. `find`: a wine of the person's without its Winerim page noted; it is
    looked up when the sheet opens (the same search the sheet does, answered from its cache), because the iPhone only opens
    its sheet right after the tap. */
export const ShareWine199 = ({ wine, store, find = false }: { wine: SharedWine199; store?: Store | null; find?: boolean }) => {
  const [found, setFound] = useState<Store | null>(null), busy = useRef(false);
  const { name, producer, vintage } = wine, known = Boolean(store);
  useEffect(() => { setFound(null); if (!find || known || !name.trim() || !producer?.trim()) return; const controller = new AbortController();
    void estimateListing139({ name, producer, vintage: vintage == null ? null : Number(vintage) || null }, controller.signal).then(match => { if (!controller.signal.aborted && match?.kind === 'exact') setFound({ id: match.estimate.row.id, slug: match.estimate.row.slugname }); }, () => undefined);
    return () => controller.abort(); }, [find, known, name, producer, vintage]);
  const send = async () => { if (busy.current) return; busy.current = true;
    try { const done = await sendWine199(wine, wineLink199(store ?? found));
      if (done === 'copied') toast({ title: 'Copiado', description: 'Pégalo en el mensaje que quieras.' });
      if (done === 'failed') toast({ title: 'No se ha podido enviar', description: 'Vuelve a intentarlo.', variant: 'destructive' }); } finally { busy.current = false; } };
  return <button type="button" onClick={() => void send()} aria-label="Enviar este vino a alguien" data-testid="share-wine199"
    className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 px-1 text-sm font-semibold text-red-900 [html.matchrim-accessibility-text_&]:min-h-[44px] [html.matchrim-accessibility-text_&]:min-w-[44px]">
    <Share className="h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[28px] [html.matchrim-accessibility-text_&]:w-[28px]" aria-hidden="true" /><span aria-hidden="true" className="[html.matchrim-accessibility-text_&]:hidden">Enviar</span></button>;
};

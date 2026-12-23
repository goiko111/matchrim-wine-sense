import { useEffect, useRef, useState } from 'react';
import { Share } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import type { PublicGlobalRow103 } from '@/utils/nativeGlobalCatalogue103';
import { savedWinerimRow186, type SavedReference186 } from '@/utils/savedWinerimRow186';
import { sendWine199, wineLink199, type SharedWine199 } from '@/utils/shareWine199';

/** 199: «Enviar», in the bar of the two wine sheets. A wine found brings its `row`. For one of the person's (`saved`: the
    page it was saved from, or null) the same row the sheet shows is looked up when it opens, answered from the same cache,
    because the iPhone only opens its own sheet right after the tap. Without `row` nor `saved` it goes without a page. */
export const ShareWine199 = ({ wine, row, saved }: { wine: SharedWine199; row?: PublicGlobalRow103; saved?: SavedReference186 }) => {
  const [found, setFound] = useState<PublicGlobalRow103 | null>(null), busy = useRef(false);
  const { name, producer, vintage } = wine, look = saved !== undefined, id = saved?.id, slug = saved?.slug;
  useEffect(() => { setFound(null); if (!look || !name.trim() || !producer?.trim()) return; const controller = new AbortController();
    void savedWinerimRow186({ name, producer, vintage }, id && slug ? { id, slug } : null, controller.signal).then(answer => { if (!controller.signal.aborted) setFound(answer); }, () => undefined);
    return () => controller.abort(); }, [look, name, producer, vintage, id, slug]);
  const send = async () => { if (busy.current) return; busy.current = true;
    try { const done = await sendWine199(wine, wineLink199(row ?? found, vintage));
      if (done === 'copied') toast({ title: 'Copiado', description: 'Pégalo en el mensaje que quieras.' });
      if (done === 'failed') toast({ title: 'No se ha podido enviar', description: 'Vuelve a intentarlo.', variant: 'destructive' }); } finally { busy.current = false; } };
  return <button type="button" onClick={() => void send()} aria-label="Enviar este vino a alguien" data-testid="share-wine199"
    className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 px-1 text-sm font-semibold text-red-900 [html.matchrim-accessibility-text_&]:min-h-[44px] [html.matchrim-accessibility-text_&]:min-w-[44px]">
    <Share className="h-5 w-5 shrink-0 [html.matchrim-accessibility-text_&]:h-[28px] [html.matchrim-accessibility-text_&]:w-[28px]" aria-hidden="true" /><span aria-hidden="true" className="[html.matchrim-accessibility-text_&]:hidden">Enviar</span></button>;
};

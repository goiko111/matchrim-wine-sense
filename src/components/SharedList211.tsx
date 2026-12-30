import { useEffect, useRef } from 'react';
import { FileText, Link2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SaidLink210, type ListLinkState210 } from '@/components/ListLink210';
import type { SharedList211 } from '@/utils/sharedList211';

const NAMES = { list: 'a la carta que tienes abierta', unsaved: 'a la carta que tienes abierta, que no has guardado', photos: 'a las fotos que aún no has leído' };
/** 211: the list that came with «Compartir». It is opened from here, never by itself; `link` is only given while what is being opened is this one. */
export const SharedListCard211 = ({ shared, link, replaces, wait, signedIn, onOpen, onSignIn, onDrop }: { shared: SharedList211; link: ListLinkState210 | null; replaces: keyof typeof NAMES | null; /** Something else is being read or saved. */ wait: boolean; signedIn: boolean; onOpen: () => void; onSignIn: () => void; onDrop: () => void }) => {
  const card = useRef<HTMLElement>(null), page = shared.kind === 'link' && shared.link.kind === 'web', sign = page && !signedIn, busy = Boolean(link?.busy), choosing = Boolean(link?.links.length);
  // Shared with this screen already open, somewhere down its list: the card is at the top.
  useEffect(() => { const timer = window.setTimeout(() => { const top = card.current?.getBoundingClientRect().top ?? 0; if (top < 0 || top > window.innerHeight * 0.7) card.current?.scrollIntoView({ block: 'start' }); }, 600); return () => window.clearTimeout(timer); }, [shared.id]);
  const text = shared.kind === 'other' ? 'Ese enlace no lleva a la carta de un restaurante. Comparte la página en la que se ven sus vinos.' : shared.kind === 'pdf' ? shared.name || 'Un PDF'
    : shared.link.kind === 'winerim' ? 'Se abre entera, con los vinos que publica el restaurante.' : sign ? `Está en ${shared.link.host}. Para leerla hay que iniciar sesión.` : `Está en ${shared.link.host}.`;
  const verb = shared.kind === 'link' && shared.link.kind === 'winerim' ? 'Abrir' : 'Leer';
  return <section ref={card} aria-labelledby="shared-title211" className="min-w-0 scroll-mt-24 space-y-3 rounded-2xl bg-white p-4 text-left ring-2 ring-red-900" data-testid="shared-list211">
    <div className="flex min-w-0 items-start gap-3">{shared.kind === 'pdf' ? <FileText aria-hidden="true" className="mt-[2px] h-6 w-6 shrink-0 text-red-900 [html.matchrim-accessibility-text_&]:hidden" /> : <Link2 aria-hidden="true" className="mt-[2px] h-6 w-6 shrink-0 text-red-900 [html.matchrim-accessibility-text_&]:hidden" />}
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]"><h2 id="shared-title211" className="text-lg font-bold leading-6 text-stone-950">{shared.kind === 'other' ? 'Lo que has compartido' : 'La carta que has compartido'}</h2><p className="mt-1 text-sm leading-5 text-stone-700">{text}</p></div>
      <button type="button" aria-label="Quitar lo que has compartido" className="-mr-2 -mt-2 flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full text-stone-700" onClick={onDrop} data-testid="shared-drop211"><X aria-hidden="true" style={{ width: 20, height: 20 }} /></button></div>
    {link && <SaidLink210 link={link} />}
    {shared.kind !== 'other' && !busy && !choosing && <>
      {replaces && !sign && <p className="text-sm leading-5 text-stone-700" data-testid="shared-replaces211">Sustituye {NAMES[replaces]}.</p>}
      {wait && <p role="status" className="text-sm leading-5 text-stone-700">Podrás abrirla cuando acabe lo que está en marcha.</p>}
      <Button type="button" disabled={wait} className="matchrim-pressable h-auto min-h-12 w-full whitespace-normal bg-red-900 text-white hover:bg-red-800" onClick={sign ? onSignIn : onOpen} data-testid="shared-open211">{sign ? 'Iniciar sesión' : link?.error ? 'Reintentar' : replaces ? `${verb} y sustituir` : `${verb} la carta`}</Button></>}
  </section>;
};

import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { loadRegions164, matchRegion164 } from '@/utils/wineMap164';
import { languages215, spokenName215, TONGUE215, tongueOf215, voice215, voiceFor215 } from '@/utils/wineVoice215';

/** 215: the name, said aloud by the iPhone in the wine's own language. It is only there when that language is known and the phone has its voice. */
export const SayName215 = ({ name, winery, country, region, className = '' }: { name: string; winery?: string | null; country?: string | null; region?: string | null; className?: string }) => {
  const [transport] = useState(voice215), [languages, setLanguages] = useState<readonly string[]>([]), [place, setPlace] = useState<{ of: string; country: string | null } | null>(null), [state, setState] = useState<'quiet' | 'saying' | 'silent' | 'failed'>('quiet'), turn = useRef(0);
  const of = `${region ?? ''}|${country ?? ''}`, from = country || (place?.of === of ? place.country : null), tongue = tongueOf215({ name, winery, country: from, region }), language = voiceFor215(tongue, languages);
  useEffect(() => { if (!transport) return; let live = true; void languages215(transport).then(list => { if (live) setLanguages(list); }); return () => { live = false; }; }, [transport]);
  // A list says «Borgoña» over its wines and not «Francia»: the map of the zones knows it.
  useEffect(() => { if (!transport || country || !region) return; let live = true; void loadRegions164().then(regions => { if (live) setPlace({ of, country: matchRegion164(regions, region, null)?.country ?? null }); }); return () => { live = false; }; }, [transport, country, region, of]);
  useEffect(() => { setState('quiet'); return () => { turn.current += 1; void transport?.stop().catch(() => undefined); }; }, [transport, name, winery]);
  if (!transport || !tongue || !language) return null;
  // A second tap is to have it quiet: in a restaurant it sounds even with the phone on silent. The first one is then answered, and says if nobody could hear it.
  const say = () => { if (state === 'saying') { transport.stop().catch(() => setState('quiet')); return; } const mine = ++turn.current; setState('saying'); const over = (next: typeof state) => { if (turn.current === mine) { turn.current += 1; setState(next); } };
    window.setTimeout(() => over('quiet'), 15_000);
    transport.say({ text: spokenName215(name, winery, tongue), language }).then(raw => over((raw as { silent?: unknown } | null)?.silent === true ? 'silent' : 'quiet'), () => over('failed')); };
  return <div className={`min-w-0 ${className}`}><button type="button" data-testid="say-name215" onClick={say} className="matchrim-pressable my-1 flex min-h-[48px] w-full min-w-0 items-center justify-center gap-2 rounded-full border border-stone-300 bg-transparent px-[16px] py-[10px] text-base font-semibold text-red-900">
    <Volume2 className={`shrink-0 ${state === 'saying' ? 'motion-safe:animate-pulse' : ''}`} style={{ width: 20, height: 20 }} aria-hidden="true" /><span className="min-w-0">Oír cómo se dice en {TONGUE215[tongue]}</span></button>
    <p role="status" className="text-center text-sm leading-5 text-stone-700 empty:hidden" data-testid="say-note215">{state === 'silent' ? 'Sube el volumen del iPhone para oírlo.' : state === 'failed' ? 'Ahora no se puede oír. Prueba otra vez.' : ''}</p></div>; };

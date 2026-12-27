import { useState } from 'react';
import { FileDown } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { shareWines191, type ExportWine191 } from '@/utils/exportWines191';

/** 191: every wine of the person with their notes, in a file. First it is prepared, then a second touch opens the share sheet (iOS asks for a touch right before it). */
export const ExportWines191 = ({ ownerId }: { ownerId: string }) => {
  const [wines, setWines] = useState<ExportWine191[] | null>(null), [state, setState] = useState<'idle' | 'loading' | 'error' | 'empty' | 'shared' | 'unavailable'>('idle');
  const prepare = async () => { setState('loading'); try {
    const all: ExportWine191[] = [];
    for (let from = 0; from < 5000; from += 500) { const { data, error } = await supabase.from('user_wines').select('id,name,producer,vintage,region,country,grape_varieties,status,quantity,rating,personal_note,consumption_place,consumption_date,price,is_favorite,place_details')
      .eq('user_id', ownerId).order('name').order('id').range(from, from + 499); if (error) throw error; all.push(...(data ?? []) as ExportWine191[]); if ((data ?? []).length < 500) break; }
    if (!all.length) { setState('empty'); return; } setWines(all); setState('idle');
  } catch { setState('error'); } };
  const share = async () => { if (!wines) return; const result = await shareWines191(wines); setState(result === 'cancelled' ? 'idle' : result); };
  const said = { idle: '', loading: 'Preparando tus vinos…', error: 'No hemos podido leer tus vinos. Comprueba la conexión.', empty: 'Todavía no tienes vinos guardados.', shared: 'Listo.', unavailable: 'Este teléfono no ha podido abrir el menú para guardar el archivo.' }[state];
  return <div className="mt-6 border-t border-stone-200 pt-3" data-testid="export-wines191">
    <button type="button" className="flex min-h-[44px] w-full items-center gap-2 text-left text-sm font-semibold text-red-900 disabled:opacity-60" disabled={state === 'loading'} onClick={() => void (wines ? share() : prepare())}>
      <FileDown aria-hidden="true" className="shrink-0" style={{ width: 18, height: 18 }} />{wines ? `Guardar o enviar el archivo (${wines.length} ${wines.length === 1 ? 'vino' : 'vinos'})` : 'Sacar mis vinos y mis notas a un archivo'}</button>
    <p role="status" className="text-xs leading-5 text-stone-500">{said || (wines ? 'Se abre en Numbers o en Excel. Tú eliges dónde va.' : '')}</p>
  </div>;
};

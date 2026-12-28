import { useAuth } from '@/contexts/AuthContext';
import { WINE_LEVELS188, clearLevel190, saveLevel188, useWineLevel188 } from '@/utils/wineLevel188';

// 188: «¿Cuánto sabes de vino?» in Perfil. Three choices, changed whenever the person wants.
export const WineLevelQuestion188 = () => {
  const { user } = useAuth();
  const level = useWineLevel188(user?.id);
  const chosen = WINE_LEVELS188.find(item => item.id === level);
  return <section aria-labelledby="profile-level188" className="rounded-2xl border border-stone-200 bg-white px-[16px] py-[16px]" data-testid="profile-level188">
    <h2 id="profile-level188" className="text-lg font-semibold text-stone-950">¿Cuánto sabes de vino?</h2>
    <p className="mt-1 text-sm leading-6 text-stone-600">Cambia con qué palabras te lo contamos y cuánto te explicamos. Los datos son los mismos y tus gustos no cambian.</p>
    <div role="group" aria-labelledby="profile-level188" className="mt-3 grid grid-cols-3 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-1">
      {WINE_LEVELS188.map(item => <button key={item.id} type="button" aria-pressed={level === item.id} onClick={() => level === item.id ? clearLevel190(user?.id) : saveLevel188(user?.id, item.id)}
        className={`matchrim-pressable min-h-11 rounded-full border px-2 py-2 text-sm font-semibold leading-5 ${level === item.id ? 'border-red-900 bg-red-900 text-white' : 'border-stone-300 bg-white text-stone-800'}`}>{item.label}</button>)}
    </div>
    <p role="status" className="mt-3 text-sm leading-6 text-stone-700">{chosen ? `${chosen.detail} Si prefieres no elegir, toca otra vez «${chosen.label}».` : 'Sin elegir, te hablamos como a quien se defiende.'} <span className="text-stone-500">Se guarda en este teléfono.</span></p>
  </section>;
};

// 189 (owner, 17-dic, asked whether the question should also be in the welcome: «¿tú qué harías?» — decided here,
// and removed by deleting this block from the tour): whoever is starting is the one who will not go to Perfil to
// look for it. So the first screen of the tour («No hace falta saber de vinos») asks it too. One tap, no need to
// answer: «Siguiente» and «Saltar guía» work the same without it, and the app then speaks as it always did.
export const WineLevelTour189 = ({ ownerId }: { ownerId: string | null }) => {
  const level = useWineLevel188(ownerId);
  const chosen = WINE_LEVELS188.find(item => item.id === level);
  return <div className="rounded-2xl bg-stone-100 px-[14px] py-[12px]" data-testid="tour-level189">
    <p id="tour-level189" className="text-base font-semibold text-stone-950">¿Cuánto sabes de vino?</p>
    <div role="group" aria-labelledby="tour-level189" className="mt-2 grid grid-cols-3 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-1 [html.matchrim-accessibility-text_&]:gap-[8px]">
      {WINE_LEVELS188.map(item => <button key={item.id} type="button" aria-pressed={level === item.id} onClick={() => level === item.id ? clearLevel190(ownerId) : saveLevel188(ownerId, item.id)}
        className={`matchrim-pressable min-h-11 rounded-full border px-2 py-2 text-sm font-semibold leading-5 [html.matchrim-accessibility-text_&]:min-h-[56px] [html.matchrim-accessibility-text_&]:px-[12px] [html.matchrim-accessibility-text_&]:py-[8px] [html.matchrim-accessibility-text_&]:leading-tight ${level === item.id ? 'border-red-900 bg-red-900 text-white' : 'border-stone-300 bg-white text-stone-800'}`}>{item.label}</button>)}
    </div>
    <p role="status" className="mt-2 text-sm leading-5 text-stone-600 [html.matchrim-accessibility-text_&]:leading-tight">{chosen ? chosen.detail : 'No hace falta contestar. Si lo haces, te lo contamos a tu medida.'} Se cambia cuando quieras en Perfil.</p>
  </div>;
};

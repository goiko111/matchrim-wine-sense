import { useAuth } from '@/contexts/AuthContext';
import { WINE_LEVELS188, saveLevel188, useWineLevel188 } from '@/utils/wineLevel188';

// 188: «¿Cuánto sabes de vino?» in Perfil. Three choices, changed whenever the person wants.
export const WineLevelQuestion188 = () => {
  const { user } = useAuth();
  const level = useWineLevel188(user?.id);
  const chosen = WINE_LEVELS188.find(item => item.id === level);
  return <section aria-labelledby="profile-level188" className="rounded-2xl border border-stone-200 bg-white px-[16px] py-[16px]" data-testid="profile-level188">
    <h2 id="profile-level188" className="text-lg font-semibold text-stone-950">¿Cuánto sabes de vino?</h2>
    <p className="mt-1 text-sm leading-6 text-stone-600">Cambia con qué palabras te lo contamos y cuánto te explicamos. Los datos son los mismos y tus gustos no cambian.</p>
    <div role="group" aria-labelledby="profile-level188" className="mt-3 grid grid-cols-3 gap-2 [html.matchrim-accessibility-text_&]:grid-cols-1">
      {WINE_LEVELS188.map(item => <button key={item.id} type="button" aria-pressed={level === item.id} onClick={() => saveLevel188(user?.id, item.id)}
        className={`matchrim-pressable min-h-11 rounded-full border px-2 py-2 text-sm font-semibold leading-5 ${level === item.id ? 'border-red-900 bg-red-900 text-white' : 'border-stone-300 bg-white text-stone-800'}`}>{item.label}</button>)}
    </div>
    <p role="status" className="mt-3 text-sm leading-6 text-stone-700">{chosen ? chosen.detail : 'Sin elegir, te hablamos como a quien se defiende.'} <span className="text-stone-500">Se guarda en este teléfono.</span></p>
  </section>;
};

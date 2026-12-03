import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { STYLE_DESCRIPTIONS, styleTraits175 } from '@/utils/styleFacts175';
import type { PublicWineStyle } from '@/lib/winerimClassifier';

type Example = { name: string; region: string; grape: string };

/** iOS page of one wine style: what it tastes like, what to ask for, what food it goes with. See styleFacts175. */
export const NativeStyleDetail175 = ({ name, examples, foods }: { name: string; examples: Example[]; foods: string[] }) => {
  const navigate = useNavigate();
  // Seen on the owner's iPhone: tapped while the profile was still gliding, the page opened with its title hidden,
  // because the glide went on after the app's own jump to the top. Go to the top again once the glide has had a frame.
  useEffect(() => { const frame = requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' })); return () => cancelAnimationFrame(frame); }, [name]);
  const traits = styleTraits175(name);
  const description = STYLE_DESCRIPTIONS[name as PublicWineStyle];
  return (
    <div className="min-h-screen bg-[#f3efe9]" data-testid="native-style175">
      <main className="mx-auto max-w-3xl px-4 pb-10 pt-[calc(8px+var(--matchrim-safe-top,0px))]">
        <button type="button" onClick={() => navigate('/wine-styles')} className="-ml-2 flex min-h-11 items-center gap-2 rounded-lg px-2 text-base font-medium text-stone-700">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />Volver a Estilos
        </button>
        <h1 className="mt-2 text-2xl font-bold leading-8 text-stone-950">{name}</h1>
        {description && <p className="mt-2 text-base leading-6 text-stone-700">{description}</p>}
        {traits.length > 0 && (
          <section className="mt-6 rounded-2xl bg-white p-4" aria-labelledby="style-traits175">
            <h2 id="style-traits175" className="text-lg font-semibold text-stone-950">Cómo suele ser</h2>
            <dl className="mt-2 divide-y divide-stone-100">
              {traits.map(trait => (
                <div key={trait.label} className="flex items-baseline justify-between gap-4 py-2 text-base leading-6">
                  <dt className="text-stone-600">{trait.label}</dt>
                  <dd className="text-right font-medium text-stone-950">{trait.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {examples.length > 0 && (
          <section className="mt-4 rounded-2xl bg-white p-4" aria-labelledby="style-ask175">
            <h2 id="style-ask175" className="text-lg font-semibold text-stone-950">Qué pedir para probarlo</h2>
            <p className="mt-1 text-sm leading-5 text-stone-600">Tipos de vino que suelen ser de este estilo. Son una pista, no una garantía: cada botella es distinta.</p>
            <ul className="mt-2 divide-y divide-stone-100">
              {examples.map(example => (
                <li key={example.name} className="py-2">
                  <p className="text-base font-medium leading-6 text-stone-950">{example.name}</p>
                  <p className="text-sm leading-5 text-stone-600">{example.region} · {example.grape}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        {foods.length > 0 && (
          <section className="mt-4 rounded-2xl bg-white p-4" aria-labelledby="style-food175">
            <h2 id="style-food175" className="text-lg font-semibold text-stone-950">Con qué comida suele ir bien</h2>
            <p className="mt-2 text-base leading-6 text-stone-800">{foods.join(', ')}.</p>
          </section>
        )}
      </main>
    </div>
  );
};

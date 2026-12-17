// 185 (owner, 16-dic: «según pruebes un vino te diga… intenta detectar esto u esto otro o prueba a oler no sé qué»).
// «A qué sabe» is text to read; this turns it into up to three short steps to follow while drinking: smell, taste,
// finish. Each step asks for ONE thing and takes a one-tap answer. Only what Winerim's data says about this wine is
// used: the note's own words pick what to look for, and the sensory numbers pick what to feel in the mouth. A part
// the data does not cover gives no step, and a wine with fewer than two steps gives no guided tasting at all.
// The answers stay on the phone, per wine, and train nothing (like the aromas game of 164).
import { flavours157, type FlavourId157 } from './flavours157';
import type { WineLevel188 } from './wineLevel188';


export type TastingStepId185 = 'nose' | 'mouth' | 'finish';
export type TastingAnswer185 = 'yes' | 'no' | 'unsure';
export interface TastingStep185 { id: TastingStepId185; title: string; how: string; look: string; quote: string | null; tip: string }
export type TastingAnswers185 = Partial<Record<TastingStepId185, TastingAnswer185>>;

const fold = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const named = (text: string | null | undefined, skip: FlavourId157[] = []) => flavours157([text]).filter(item => !skip.includes(item.id)).slice(0, 2);
// The families keep the names of the picture cards shown above them (157), in lower case.
const both = (items: { label: string }[]) => items.map(item => item.label.toLowerCase()).join(' · ');
const clean = (text: string | null | undefined) => { const value = (text ?? '').replace(/\s+/g, ' ').trim(); return value ? (/[.!?…]$/.test(value) ? value : `${value}.`) : null; };

type Sensory185 = { power: number; acidity: number; sweetness: number; tannin: number } | null | undefined;
// What to feel in the mouth, from the wine's sensory numbers (0–5). One cue: the one a beginner can check best.
// 189: «Sé bastante» gets the same question with the tasting word first and no explanation of it.
const mouthCue = (sensory: Sensory185, level: WineLevel188 | null = null): string | null => !sensory ? null : level === 'expert'
  ? (sensory.tannin >= 3.5 ? 'Tanino marcado: ¿te seca las encías?'
    : sensory.sweetness >= 2.5 ? 'Azúcar residual: ¿lo notas en la punta de la lengua?'
      : sensory.acidity >= 3.5 ? 'Acidez alta: ¿salivas justo después de tragar?'
        : sensory.power >= 4 ? 'Cuerpo alto: ¿lo notas denso, con volumen en boca?'
          : sensory.power <= 2 ? 'Cuerpo ligero: ¿pasa casi sin peso?' : null)
  : sensory.tannin >= 3.5 ? '¿Te deja las encías algo secas, como un té cargado? Eso son los taninos.'
    : sensory.sweetness >= 2.5 ? '¿Notas dulzor en la punta de la lengua?'
      : sensory.acidity >= 3.5 ? '¿Se te hace la boca agua justo después de tragar? Es la acidez, lo que lo hace fresco.'
        : sensory.power >= 4 ? '¿Lo notas denso, que llena la boca? Eso es el cuerpo.'
          : sensory.power <= 2 ? '¿Pasa ligero, casi sin peso? Es un vino de poco cuerpo.' : null;

/** The sentence of the note that speaks of the finish: Winerim's own «final», or the part of «en boca» that names it. */
const finishText = (finish: string | null | undefined, palate: string | null | undefined) => clean(finish)
  ?? clean((palate ?? '').split(/[.;]\s*/).find(part => /\bfinal\b|posgusto|retrogusto|persisten/.test(fold(part))) ?? null);
// Real notes almost always call the finish long (measured 17-dic on 18 public sheets: 17), so the step also names
// what the note says the finish leaves; otherwise the third step would read the same on every wine.
const finishCue = (text: string): string | null => { const plain = fold(text), left = named(text), what = left.length > 0 ? ` (${both(left)})` : '';
  if (/\b(corto|breve)\b/.test(plain)) return `La nota dice que el final es corto${what}. ¿Se va el sabor en dos o tres segundos?`;
  if (/poco persistente|no (es )?(muy |demasiado )?(largo|persistente)/.test(plain)) return `La nota dice que el final no es muy largo${what}. ¿Se va el sabor en dos o tres segundos?`;
  if (/\blarg[oa]\b|persisten|prolongad|duradero|interminable/.test(plain)) return `La nota habla de un final largo${what}. ¿Sigue el sabor pasados cinco segundos?`;
  if (/\bfinal medio\b|persistencia media|\bde longitud media\b/.test(plain)) return `La nota habla de un final medio${what}. ¿Dura el sabor tres o cuatro segundos?`;
  return left.length > 0 ? `Busca lo que queda: ${both(left)}.` : null; };

// 189: how each step is done, by level. «Empiezo» is a first tasting: it says how to move the glass, how long to keep
// the sip and how to count the finish. «Sé bastante» gets the short technical version. The steps, what each one
// looks for and the quote of the note are the same for everybody (check-matchrim-level189).
const HOW189: Record<TastingStepId185, { starting: string; expert: string }> = {
  nose: { starting: 'Apoya la copa en la mesa y hazla girar dos o tres veces. Mete la nariz en la copa y respira despacio. Hazlo dos veces: a la segunda se nota más.',
    expert: 'Primero a copa parada; después agítala y vuelve a oler.' },
  mouth: { starting: 'Da un sorbo pequeño y paséalo por toda la boca tres o cuatro segundos antes de tragar. No busques nada más que lo que te pregunto.',
    expert: 'Un sorbo, pásalo por toda la boca y deja entrar algo de aire.' },
  finish: { starting: 'Traga y no bebas ni comas nada. Cuenta despacio: uno, dos, tres… hasta que deje de saber.',
    expert: 'Traga y cuenta los segundos que dura el sabor.' },
};
export const guidedTasting185 = (note: { nose?: string | null; palate?: string | null; finish?: string | null }, sensory?: Sensory185, level: WineLevel188 | null = null): TastingStep185[] => {
  const steps = tastingSteps185(note, sensory, level);
  return level === 'starting' || level === 'expert' ? steps.map(step => ({ ...step, how: HOW189[step.id][level] })) : steps;
};
const tastingSteps185 = (note: { nose?: string | null; palate?: string | null; finish?: string | null }, sensory: Sensory185, level: WineLevel188 | null): TastingStep185[] => {
  const steps: TastingStep185[] = [];
  const nose = named(note.nose);
  if (nose.length > 0) steps.push({ id: 'nose', title: 'Huele', how: 'Mueve la copa, acerca la nariz y respira despacio.', look: `Busca: ${both(nose)}.`, quote: clean(note.nose),
    tip: 'Mueve más la copa y huele con la boca un poco abierta.' });
  const cue = mouthCue(sensory, level), palate = named(note.palate, nose.map(item => item.id));
  if (cue || palate.length > 0) steps.push({ id: 'mouth', title: 'Prueba', how: 'Da un sorbo y pásalo por toda la boca antes de tragar.', look: cue ?? `Busca: ${both(palate)}.`,
    quote: cue ? null : clean(note.palate), tip: 'Prueba con un sorbo más largo y tenlo unos segundos en la boca.' });
  const end = finishText(note.finish, note.palate), endCue = end ? finishCue(end) : null;
  if (end && endCue) steps.push({ id: 'finish', title: 'El final', how: 'Traga y espera sin beber ni comer nada.', look: endCue, quote: end,
    tip: 'Cuenta despacio desde que tragas hasta que deja de saber.' });
  return steps.length >= 2 ? steps : [];
};

const KEY = 'matchrim.cata185.v1';
const valid = (value: unknown): value is TastingAnswer185 => value === 'yes' || value === 'no' || value === 'unsure';
// A store that cannot be read counts as empty, so the next answer repairs it.
const load = (): Record<string, unknown> => { try { const all = JSON.parse(globalThis.localStorage?.getItem(KEY) || '{}'); return all && typeof all === 'object' && !Array.isArray(all) ? all : {}; } catch { return {}; } };
export const readTasting185 = (wineId: string): TastingAnswers185 => { const one = load()[wineId];
  return one && typeof one === 'object' ? Object.fromEntries(Object.entries(one).filter(([key, value]) => ['nose', 'mouth', 'finish'].includes(key) && valid(value))) : {}; };
export const writeTasting185 = (wineId: string, answers: TastingAnswers185) => { const next = load(); delete next[wineId];
  if (Object.keys(answers).length > 0) next[wineId] = answers;
  const keys = Object.keys(next); if (keys.length > 300) delete next[keys[0]];
  try { globalThis.localStorage?.setItem(KEY, JSON.stringify(next)); } catch { /* the tasting still works for this visit */ } };
export const tastingSummary185 = (steps: TastingStep185[], answers: TastingAnswers185) => { const done = steps.filter(step => answers[step.id]).length, yes = steps.filter(step => answers[step.id] === 'yes').length;
  return done < steps.length ? null : yes === steps.length ? `Lo has notado todo (${yes} de ${steps.length}).` : yes === 0 ? 'Esta vez no ha salido. Es normal: cada persona nota cosas distintas.' : `Has notado ${yes} de ${steps.length}.`; };

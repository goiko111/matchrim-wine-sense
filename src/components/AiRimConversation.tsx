import { vintageFacts192 } from '@/utils/vintageFacts192';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BrainCircuit, LoaderCircle, ScanLine, Send, Sparkles, UserRound } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { calculateLearnedMatchrimProfile, NATIVE_MATCHRIM_LEARNING_MODEL, type TrainableWine } from '@/utils/matchrimLearningPlatform';
import { generateMatchrimCode, type MatchrimProfileLike } from '@/utils/matchrimPassport';
import { airimLevelLine188, readLevel188 } from '@/utils/wineLevel188';
import { AIRIM_EVIDENCE_GUARDRAILS, AIRIM_PLAIN_STYLE172, previousExchange178, plainContext178, historyTurns179 } from '@/utils/aiRimGrounding';
import AiRimMark from '@/components/AiRimMark';
import { answerPicks197, choosesWine197, recommendedGrapes197, type AnswerPicks197 } from '@/utils/answerPicks197';
import { asksOwnWines197, asksToOpen203, ownBottles197, namedInAnswer204, ownAnswerOf197, ownWinesText197, rememberOwnAnswer197, ownLine197, ownWineRoute197, saidOfNamed202, sentence197, sentScores202, type OwnAnswer197 } from '@/utils/ownWines197';
import { ownWines197 } from '@/utils/readOwnWines197';
import { useRatedWines157 } from '@/hooks/useRatedWines157';
import { takeAsk197 } from '@/utils/airimDraft194';
import { answerWords193 } from '@/utils/answerWords193';
import { NativeAiRimChat99, type AiRimQuickAction99 } from '@/components/NativeAiRimChat99';
import { cellarTrainingRows } from '@/utils/bodegaAffinity';
import { loadMatchrimScanProfile } from '@/services/matchrimScanProfile';
import { aiRimRequestContext95, safeAiRimAnswer182, wholeAnswer202, buildAiRimConsumer95, loadAiRimConsumer95, pendingAiRimConsumer95, type AiRimConsumerContext95 } from '@/utils/aiRimConsumer95';
import { yearAfter212 } from '@/utils/yearAfter212';

type ConversationMessage = {
  id: string;
  role: 'assistant' | 'user';
  text: string;
};

// 135 (iOS): leaving aiRIM (scan, tabs, back) unmounted the chat and lost it. The conversation is
// kept for this app session in sessionStorage, per owner, at most 40 messages.
const AIRIM_WELCOME: ConversationMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Cuéntame qué vino, plato, carta u ocasión tienes delante. Te daré una decisión concreta y señalaré lo que no pueda saber.',
};
const airimStoreKey135 = (ownerId: string | null | undefined) => `matchrim.airim_messages135:${ownerId ?? 'anonymous'}`;
// 136: the toast says "Tu pregunta no se ha perdido", but leaving the tab emptied the box. The unsent draft is kept too.
const airimDraftKey136 = (ownerId: string | null | undefined) => `matchrim.airim_draft136:${ownerId ?? 'anonymous'}`;
const readAiRimDraft136 = (ownerId: string | null | undefined) => {
  try { return sessionStorage.getItem(airimDraftKey136(ownerId)) ?? ''; } catch { return ''; }
};
const readAiRimMessages135 = (ownerId: string | null | undefined): ConversationMessage[] => {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(airimStoreKey135(ownerId)) || 'null');
    const valid = Array.isArray(parsed) ? parsed.filter((item): item is ConversationMessage => Boolean(item) && typeof item.id === 'string'
      && (item.role === 'assistant' || item.role === 'user') && typeof item.text === 'string' && item.text.length <= 8000) : [];
    // A question left without its answer (the screen closed mid-request) is not restored as pending.
    while (valid.length > 1 && valid[valid.length - 1].role === 'user') valid.pop();
    return valid.length && valid[0].id === 'welcome' ? valid : [AIRIM_WELCOME];
  } catch { return [AIRIM_WELCOME]; }
};

interface AiRimConversationProps {
  onBack: () => void;
  initialQuestion?: string;
  onSelectFunction?: (action: AiRimQuickAction99) => void;
}

const AiRimConversation = ({ onBack, initialQuestion = '', onSelectFunction }: AiRimConversationProps) => {
  const isNative = Capacitor.isNativePlatform();
  const navigate = useNavigate();
  const { user } = useAuth();
  const ownerId = user?.id ?? null;
  const currentOwner = useRef(ownerId);
  currentOwner.current = ownerId;
  const [input, setInput] = useState(() => initialQuestion || (isNative ? readAiRimDraft136(ownerId) : ''));
  const [isLoading, setIsLoading] = useState(false);
  const [soFar202, setSoFar202] = useState(''); // 202 (iOS): the sentences of the answer being written. Not a message: it is neither kept nor sent.
  const [ownAnswer197, setOwnAnswer197] = useState<OwnAnswer197 | null>(() => ownAnswerOf197(ownerId));
  const rated202 = useRef<ReturnType<typeof useRatedWines157>>([]); rated202.current = useRatedWines157(isNative); // 202: what they said of the wines under an answer
  const palate197 = useRef<{ ownerId: string | null; profile: MatchrimProfileLike | null } | null>(null);
  // 186 (owner's iPhone, no connection): the question came back to the box and the only explanation was a message
  // that left by itself. What happened now stays written beside the send button until the next attempt.
  const [problem186, setProblem186] = useState<string | null>(null);
  const [profileContext, setProfileContext] = useState<string | null>(null);
  const [learningSamples, setLearningSamples] = useState(0);
  const [nativeProfile, setNativeProfile] = useState(() => buildAiRimConsumer95(ownerId, null));
  const [nativeRequestContext, setNativeRequestContext] = useState<AiRimConsumerContext95 | null>(null);
  const pendingNativeMessage = useRef<ConversationMessage | null>(null);
  const requestController = useRef<AbortController | null>(null);
  const historyServer179 = useRef(false);
  const contextOwner = useRef(user?.id);
  useEffect(() => () => {
    requestController.current?.abort();
    if (isNative) requestController.current = null;
  }, [user?.id, isNative]);
  const [messages, setMessages] = useState<ConversationMessage[]>(() => isNative ? readAiRimMessages135(ownerId) : [AIRIM_WELCOME]);
  useEffect(() => {
    if (!isNative || contextOwner.current !== user?.id) return;
    try { if (input.trim()) sessionStorage.setItem(airimDraftKey136(ownerId), input); else sessionStorage.removeItem(airimDraftKey136(ownerId)); } catch { /* best effort */ }
  }, [input, isNative, ownerId, user?.id]);
  useEffect(() => {
    if (!isNative || contextOwner.current !== user?.id) return;
    try { sessionStorage.setItem(airimStoreKey135(ownerId), JSON.stringify(messages.slice(0, 1).concat(messages.slice(1).slice(-39)))); } catch { /* best effort */ }
  }, [messages, isNative, ownerId, user?.id]);

  useEffect(() => {
    if (contextOwner.current !== user?.id) {
      requestController.current?.abort();
      requestController.current = null;
      setMessages((current) => isNative ? readAiRimMessages135(ownerId) : current.filter(message => message.id === 'welcome'));
      setInput(isNative ? readAiRimDraft136(ownerId) : '');
      setIsLoading(false);
      if (isNative) { setNativeRequestContext(null); pendingNativeMessage.current = null; setSoFar202(''); }
      contextOwner.current = user?.id;
    }
    if (isNative) {
      const controller = new AbortController();
      setNativeProfile(buildAiRimConsumer95(ownerId, null));
      void loadAiRimConsumer95(ownerId, controller.signal, signal => loadMatchrimScanProfile(ownerId, signal).then(snapshot => { palate197.current = { ownerId, profile: snapshot.profile as MatchrimProfileLike | null }; return snapshot; }))
        .then(context => {
          if (!controller.signal.aborted && currentOwner.current === ownerId) setNativeProfile(context);
        }).catch(() => { /* Owner change/unmount cancels this context, never the next owner's. */ });
      return () => controller.abort();
    }
    if (!user) {
      setProfileContext(null);
      setLearningSamples(0);
      return;
    }

    let cancelled = false;
    setProfileContext(null);
    setLearningSamples(0);

    const loadContext = async () => {
      const [{ data: baseProfile }, { data: trainingWines }] = await Promise.all([
        supabase
          .from('quiz_results')
          .select('potente, acidez, dulce, tanico, afrutado')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle(),
        supabase
          .from('user_wines')
          .select('id, name, producer, vintage, region, country, place_details, rating, sensory_attributes, use_for_profile_training, created_at, updated_at')
          .eq('user_id', user.id)
          .eq('use_for_profile_training', true)
          .not('rating', 'is', null)
          .not('sensory_attributes', 'is', null),
      ]);

      if (cancelled || !baseProfile) return;
      const learned = calculateLearnedMatchrimProfile(
        baseProfile as MatchrimProfileLike,
        cellarTrainingRows((trainingWines || []) as TrainableWine[], isNative),
      );
      const active = learned.samples > 0 ? learned.profile : (baseProfile as MatchrimProfileLike);
      setLearningSamples(learned.samples);
      setProfileContext([
        `Código Matchrim estable: ${generateMatchrimCode(baseProfile as MatchrimProfileLike)}.`,
        `Perfil activo 0-5: potencia ${active.potente}, acidez ${active.acidez}, dulzura ${active.dulce}, taninos ${active.tanico}, fruta ${active.afrutado}.`,
        learned.samples > 0
          ? `Aprendizaje basado en ${learned.samples} valoraciones explícitas; confianza ${learned.confidence}%, coherencia ${learned.calibration.consistency}% y diversidad ${learned.calibration.diversity}%.${learned.calibration.conflicting ? ' Las señales se contradicen: dilo y no presentes la afinidad como estable.' : ''}`
          : 'Sin aprendizaje por valoraciones todavía; usa únicamente el test base.',
        AIRIM_EVIDENCE_GUARDRAILS,
      ].join('\n'));
    };

    loadContext();
    return () => {
      cancelled = true;
    };
  }, [user, isNative, ownerId]);

  const nativeContext = nativeProfile.ownerId === ownerId ? nativeProfile : pendingAiRimConsumer95(ownerId);
  const sentNativeContext = nativeRequestContext?.ownerId === ownerId ? nativeRequestContext : null;
  const nativeCanSend = Boolean(aiRimRequestContext95(ownerId, nativeContext));

  const memoryLabel = useMemo(() => {
    if (isNative) return (sentNativeContext ?? nativeContext).label;
    if (!user) return 'Sin memoria personal';
    if (learningSamples > 0) return `Perfil + ${learningSamples} ${learningSamples === 1 ? 'valoración' : 'valoraciones'}`;
    if (profileContext) return 'Perfil Matchrim base';
    return 'Perfil aún no disponible';
  }, [learningSamples, profileContext, user, isNative, sentNativeContext, nativeContext]);

  const cancelNativeMessage = () => {
    requestController.current?.abort();
    requestController.current = null;
    const pending = pendingNativeMessage.current;
    pendingNativeMessage.current = null;
    if (pending && currentOwner.current === ownerId) {
      setMessages(current => current.filter(message => message.id !== pending.id));
      setInput(pending.text);
    }
    setSoFar202('');
    setIsLoading(false);
  };

  // 166 (real iPhone): a suggested question is asked as it is tapped; it only filled the box and nothing answered.
  const sendMessage = async (asked?: string) => {
    const question = (typeof asked === 'string' ? asked : input).trim();
    if (!question || isLoading) return;
    const requestContext = isNative ? aiRimRequestContext95(ownerId, nativeContext) : null;
    if (isNative && (!requestContext || requestController.current)) return;

    const userMessage: ConversationMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: question,
    };
    setMessages((current) => [...current, userMessage]);
    setInput('');
    setProblem186(null);
    setIsLoading(true);
    const controller = new AbortController();
    requestController.current = controller;
    if (isNative) { setNativeRequestContext(requestContext); pendingNativeMessage.current = userMessage; }
    let begun202 = false; // 202: some sentence of this answer was already on screen

    try {
      // 197: a question about the person's own wines goes with their list (also «¿y si fuera pescado?» right after one).
      const asked197 = isNative && Boolean(ownerId) && [question, messages.filter(message => message.role === 'user').at(-1)?.text ?? ''].some(asksOwnWines197);
      const own197 = asked197 ? await ownWines197(ownerId!, controller.signal) : null;
      if (controller.signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
      const vintages192 = isNative ? await vintageFacts192(question, controller.signal) : ''; // 192: what Winerim says of the vintages asked about
      if (controller.signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
      // The server reads 8,000 characters: with many wines the list is what gives way.
      const mine197 = own197 ? ownWinesText197(own197.wines, own197.advice, vintages192 ? 1800 : 2600) : isNative ? saidOfNamed202(rated202.current, question) : ''; // 202: and what they said of a wine it names
      const scores202 = isNative ? sentScores202(mine197, ...messages.filter(message => message.role === 'assistant').map(message => message.text)) : []; // their own numbers, which the answer can say back
      const { data: received, error } = await supabase.functions.invoke('ai-wine-chat', {
        signal: controller.signal,
        body: {
          message: question,
          ...(isNative ? { matchrimLearningModel: NATIVE_MATCHRIM_LEARNING_MODEL } : {}),
          ...(isNative ? { answer_parts: true } : {}), // 202: sentence by sentence; a server that does not know it answers whole
          // 179: real turns when this server has said it reads them; otherwise the 178 line inside the context.
          ...(isNative && historyServer179.current && historyTurns179(messages).length ? { history: historyTurns179(messages) } : {}),
          context: [
            'aiRIM dentro de Matchrim. Responde con una recomendación accionable, breve y trazable.',
            isNative ? requestContext!.context : profileContext,
            vintages192,
            mine197,
            AIRIM_EVIDENCE_GUARDRAILS,
            isNative ? AIRIM_PLAIN_STYLE172 : '',
            isNative ? airimLevelLine188(readLevel188(user?.id)) : '', // 188: how much the person says they know
            isNative && !historyServer179.current ? previousExchange178(messages) : '',
          ].filter(Boolean).join('\n'),
        },
      });
      const mine202 = () => requestController.current === controller && !controller.signal.aborted && (!isNative || currentOwner.current === ownerId);
      const data = isNative && !error && mine202() ? await wholeAnswer202(received, text => { if (mine202()) { begun202 = true; setSoFar202(text); } }, controller.signal, scores202) : received;
      if (controller.signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
      if (requestController.current !== controller) return;
      if (isNative && currentOwner.current !== ownerId) return;
      if (error) throw error;
      if (!data?.success || !data?.response) throw new Error(data?.error || 'Respuesta vacía');
      if (typeof data.history_turns === 'number') historyServer179.current = true;

      let answer = String(data.response);
      if (isNative) {
        answer = safeAiRimAnswer182(answer, scores202);
        pendingNativeMessage.current = null;
      }
      const answerId = `assistant-${Date.now()}`;
      if (isNative) { const named = own197 ? { id: answerId, wines: namedInAnswer204(own197.wines, answer), noBottles203: !own197.wines.some(wine => ownBottles197(wine) > 0) } : null; setOwnAnswer197(named); rememberOwnAnswer197(ownerId, named); }
      setMessages((current) => [...current, {
        id: answerId,
        role: 'assistant',
        text: answer,
      }]);
    } catch (error) {
      if (requestController.current !== controller) return;
      if (isNative && currentOwner.current !== ownerId) return;
      setMessages((current) => current.filter(message => message.id !== userMessage.id));
      setInput(question);
      if (controller.signal.aborted) return;
      console.error('Error asking aiRIM:', error);
      // 202: «no ha contestado» was not true for who had already read half of the answer.
      const cut202 = begun202 && navigator.onLine !== false;
      toast.error(cut202 ? 'La respuesta se ha cortado. Tu pregunta no se ha perdido.' : 'aiRIM no está disponible ahora. Tu pregunta no se ha perdido.');
      setProblem186(cut202 ? 'La respuesta se ha cortado. Tu pregunta sigue escrita: prueba a enviarla otra vez.' : typeof navigator !== 'undefined' && navigator.onLine === false
        ? 'Sin conexión. Tu pregunta sigue escrita: envíala cuando vuelvas a tener red.'
        : 'aiRIM no ha contestado. Tu pregunta sigue escrita: prueba a enviarla otra vez.');
    } finally {
      if (requestController.current === controller && (!isNative || currentOwner.current === ownerId)) {
        requestController.current = null;
        if (isNative) { pendingNativeMessage.current = null; setSoFar202(''); }
        setIsLoading(false);
      }
    }
  };

  // 197: the wines under the last answer. About the person's own wines, the ones it names; if it names grapes, wines made
  // with them; otherwise the ones Home had, as before.
  const last197 = messages.at(-1), answered197 = isNative && !isLoading && last197?.role === 'assistant' && last197.id !== 'welcome' ? last197 : null;
  const question197 = answered197 ? [...messages].reverse().find(message => message.role === 'user')?.text ?? '' : '';
  // A question right after one about them may be about something else: then the answer names none of them.
  // 203: «¿qué abro esta noche con cordero?», with no bottle at home, was answered with a grape and no wine under it.
  const mine203 = answered197 && ownAnswer197?.id === answered197.id ? ownAnswer197 : null, none203 = Boolean(mine203?.noBottles203) && asksToOpen203(question197);
  const about197 = Boolean(answered197) && (Boolean(mine203?.wines.length) || (asksOwnWines197(question197) && !none203));
  const [found197, setFound197] = useState<{ id: string; picks: AnswerPicks197 | null } | null>(null);
  const answerId197 = answered197?.id ?? null, answerText197 = answered197?.text ?? '';
  useEffect(() => {
    if (!answerId197 || about197 || !nativeCanSend) return; // the palate is read first
    const controller = new AbortController(); setFound197({ id: answerId197, picks: null });
    void answerPicks197(ownerId, question197, answerText197, palate197.current?.ownerId === ownerId ? palate197.current.profile : null, controller.signal, undefined, undefined, rated202.current)
      .then(picks => { if (!controller.signal.aborted) setFound197({ id: answerId197, picks }); }, () => { if (!controller.signal.aborted) setFound197({ id: answerId197, picks: { picks: [], grapes: [] } }); });
    return () => controller.abort();
  }, [answerId197, about197, answerText197, question197, ownerId, nativeCanSend]);
  // 197: the question of the search is asked on arrival, once.
  useEffect(() => { if (!isNative || !nativeCanSend || isLoading || contextOwner.current !== user?.id) return; const asked = takeAsk197(ownerId); if (asked) void sendMessage(asked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isNative, nativeCanSend, ownerId]);
  const own197 = about197 && ownAnswer197?.id === answerId197 ? ownAnswer197.wines : [], picks197 = !about197 && found197?.id === answerId197 ? found197.picks : null;

  if (isNative && contextOwner.current !== user?.id) return <p role="status">Actualizando el contexto de esta cuenta...</p>;

  if (isNative) return <NativeAiRimChat99 input={input} messages={messages} loading={isLoading} soFar={isLoading ? soFar202 : ''} canSend={nativeCanSend}
    memoryLabel="" notice={plainContext178(sentNativeContext ?? nativeContext, Boolean(sentNativeContext))} contextSent={Boolean(sentNativeContext)} problem={problem186}
    onInput={setInput} onSend={() => void sendMessage()} onAsk={text => void sendMessage(text)} onCancel={cancelNativeMessage}
    onBack={() => { cancelNativeMessage(); onBack(); }}
    onProfile={() => navigate(user ? '/profile' : '/matchrim')}
    onScan={() => { cancelNativeMessage(); navigate('/escanear'); }}
    onRestaurant={() => { cancelNativeMessage(); navigate('/restaurante'); }}
    onSelectFunction={onSelectFunction ? action => { cancelNativeMessage(); onSelectFunction(action); } : undefined}
    onFindGrape={grape => navigate('/', { state: { openSearch191: grape.toLowerCase() } })}
    words={!isLoading && messages.at(-1)?.role === 'assistant' && messages.at(-1)?.id !== 'welcome' ? answerWords193(messages.at(-1)?.text ?? '', readLevel188(user?.id)) : []}
    picks={own197.length ? own197.map(wine => ({ id: wine.id, name: `${wine.name}${yearAfter212(wine.name, wine.vintage)}`, winery: wine.producer ?? '', type: '', region: wine.region ?? '', score: null, line: ownLine197(wine) })) : picks197?.picks ?? []}
    picksTitle={own197.length ? 'De Mis vinos' : picks197?.grapes.length ? `${sentence197(picks197.grapes)} en Winerim, para tu paladar` : undefined}
    picksNote={own197.length ? 'Toca uno para ver su ficha.' : none203 ? 'No los tienes en casa: son ideas para comprar. No sabemos su precio.' : undefined} picksLoading={!about197 && Boolean(answered197) && found197?.id === answerId197 && !found197?.picks && recommendedGrapes197(answerText197).length > 0 && choosesWine197(question197)}
    onRestart={() => { cancelNativeMessage(); const before = messages, typed = input, sent204 = nativeRequestContext; setNativeRequestContext(null); setMessages([AIRIM_WELCOME]); setInput(''); setProblem186(null);
      // 198: one tap erased the whole conversation. The notice brings it back while nothing new has been asked.
      if (before.some(message => message.role === 'user')) toast('Conversación borrada', { duration: 9000, action: { label: 'Deshacer', onClick: () => {
        setMessages(current => current.some(message => message.role === 'user') ? current : before); setInput(current => current || typed); setNativeRequestContext(current => current ?? sent204); } } }); }}
    onFind={() => { cancelNativeMessage(); navigate('/escanear/encontrar-vino'); }}
    onPick={id => { const mine = own197.find(wine => wine.id === id), row = picks197?.picks.find(pick => pick.id === id)?.row;
      if (mine) navigate(ownWineRoute197(mine), { state: { openOwn197: mine.id } }); else navigate('/', { state: row ? { openRow197: row } : { openPick172: id } }); }} />;

  return (
    <main className="matchrim-native-safe-x mx-auto w-full max-w-2xl pb-[calc(8rem+var(--matchrim-safe-bottom))] pt-[calc(1rem+var(--matchrim-safe-top))] sm:pt-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={isNative ? () => { cancelNativeMessage(); onBack(); } : onBack}
          className="matchrim-pressable flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm"
          aria-label="Volver a aiRIM"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-red-800">aiRIM</p>
          <h1 className={isNative ? 'text-xl font-bold text-slate-950' : 'truncate text-xl font-bold text-slate-950'}>Decide con contexto</h1>
        </div>
      </div>

      <button
        type="button"
        onClick={() => navigate(user ? '/profile' : '/matchrim')}
        className={isNative ? 'matchrim-pressable mt-5 grid min-h-14 w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 rounded-lg border border-slate-200 bg-white px-3 py-3 text-left shadow-sm' : 'matchrim-pressable mt-5 flex min-h-14 w-full items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 text-left shadow-sm'}
      >
        <span className={isNative ? 'row-span-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-900' : 'flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-900'}>
          <Sparkles className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-medium text-slate-500">{isNative ? sentNativeContext ? 'Contexto enviado en esta consulta' : 'Contexto para tu próxima consulta' : 'Memoria usada en esta conversación'}</span>
          <span className={isNative ? 'block text-sm font-semibold text-slate-900' : 'block truncate text-sm font-semibold text-slate-900'}>{memoryLabel}</span>
        </span>
        <span className={isNative ? 'col-start-2 text-xs font-semibold text-red-900' : 'text-xs font-semibold text-red-900'}>Gestionar</span>
      </button>

      {isNative && <div className="mt-3 text-sm leading-6 text-slate-600" data-testid="airim-consumer-context">
        <p role="status">{(sentNativeContext ?? nativeContext).notice}</p>
        <p>Un consejo general no es una afinidad personal con una botella.</p>
        <Button variant="ghost" className="min-h-11 gap-2" onClick={() => { cancelNativeMessage(); navigate('/escanear'); }}><ScanLine className="h-4 w-4" />Escanear etiqueta o carta</Button>
      </div>}

      <section className="mt-6 space-y-3" aria-label="Conversación con aiRIM" aria-live="polite">
        {(isNative && contextOwner.current !== user?.id ? messages.filter(message => message.id === 'welcome') : messages).map((message) => (
          <div key={message.id} className={`flex gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {message.role === 'assistant' && (
              isNative ? (
                <AiRimMark className="mt-1 h-8 w-8 rounded-full bg-red-950 text-white ring-red-950" iconClassName="h-4 w-4" />
              ) : (
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-950 text-white">
                  <BrainCircuit className="h-4 w-4" />
                </span>
              )
            )}
            <div className={`max-w-[84%] rounded-lg px-4 py-3 text-sm leading-6 ${
              message.role === 'user'
                ? 'bg-slate-950 text-white'
                : 'border border-slate-200 bg-white text-slate-700 shadow-sm'
            }`}>
              <p className="whitespace-pre-wrap">{message.text}</p>
            </div>
            {message.role === 'user' && (
              <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-700">
                <UserRound className="h-4 w-4" />
              </span>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span role="status" className="flex items-center gap-2"><LoaderCircle className="h-4 w-4 animate-spin text-red-800" />Contrastando tu perfil y la consulta...</span>
            <Button variant="ghost" className="min-h-11" onClick={isNative ? cancelNativeMessage : () => requestController.current?.abort()}>Cancelar consulta</Button>
          </div>
        )}
      </section>

      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
        <label htmlFor="airim-question" className="sr-only">Pregunta para aiRIM</label>
        <Textarea
          id="airim-question"
          value={isNative && contextOwner.current !== user?.id ? '' : input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              void sendMessage();
            }
          }}
          placeholder="Ej. Tengo lubina, 25 € por botella y prefiero vinos frescos"
          className="min-h-24 resize-none border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
          disabled={isLoading}
        />
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-1 pt-2">
          <p className="text-xs leading-4 text-slate-500">No inventaré datos que no estén disponibles.</p>
          <Button
            type="button"
            size="icon"
            onClick={() => void sendMessage()}
            disabled={!input.trim() || isLoading || (isNative && !nativeCanSend)}
            className="matchrim-pressable h-11 w-11 shrink-0 rounded-full bg-red-900 hover:bg-red-950"
            aria-label="Enviar pregunta"
            title="Enviar"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </main>
  );
};

export default AiRimConversation;

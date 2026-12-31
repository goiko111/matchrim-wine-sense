import { homeWines193 } from '@/utils/homeWines193';
import { grapesForStyle168 } from '@/utils/profileGrapes168';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { nativeTasteSummary240 } from '@/utils/nativeTasteSummary240';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/contexts/AuthContext';
import { useQuizResults } from '@/hooks/useQuizResults';
import { AnonymousTest196 } from '@/components/AnonymousTest196';
import { Wine, User, History, Droplet, Diamond, Zap, Grape, Flame, Clock, Beaker, Mountain, Shield, Sword, Heart, Feather, Sun, Utensils, Leaf, MapPin, Loader2, RefreshCw, ArrowRight, type LucideIcon } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import AppNav from '@/components/AppNav';
import NativeAccountActions from '@/components/NativeAccountActions';
import { NativeProfileBody138 } from '@/components/NativeProfileBody138';
import { TeachOlder200 } from '@/components/TeachOlder200';
import { TAUGHT200 } from '@/services/teach200';
import type { Why200 } from '@/utils/teach200';
import { evolutionPattern164 } from '@/utils/evolution164';
import NativeProfileLayout133 from '@/components/NativeProfileLayout133';
import MatchrimPassport from '@/components/MatchrimPassport';
import WineCard from '@/components/WineCard';
import {
  generateMatchrimName,
  generateWineStyles,
  generateGrapeRecommendations,
  generateRegionRecommendations
} from '@/utils/profileUtils';
import { calculateLearnedMatchrimProfile, type TrainableWine } from '@/utils/matchrimLearningPlatform';
import { lastMove203 as tellLastMove203 } from '@/utils/movedBy202';
import { TasteStory214 } from '@/components/TasteStory214';
import { LEAST214, towards214 } from '@/utils/tasteStory214';
import { useWineLevel188 } from '@/utils/wineLevel188';
import { ownWineRoute197 } from '@/utils/ownWines197';
import { Capacitor } from '@capacitor/core';
import { allRows199 } from '@/utils/allRows199';
import { cellarTrainingRows } from '@/utils/bodegaAffinity';
import { buildAuthRedirectPath } from '@/utils/navigation';
import { readCellar198 } from '@/utils/privateDraft198';
import type { MatchrimProfileLike } from '@/utils/matchrimPassport';
import { fetchWinesByAttributes, type WinerimWineWithMatch } from '@/services/winerimApi';
import { aggregateGrapes, aggregateRegions } from '@/utils/winerimDataAggregation';
import { STYLE_RANGES, WINE_STYLE_CATALOG, suggestWineStylesForProfile, type PublicWineStyle } from '@/lib/winerimClassifier';
import { PilotFeedback130 } from '@/components/PilotFeedback130';
import { STYLE_DESCRIPTIONS, STYLE_WORDS204 } from '@/utils/styleFacts175';
import { pickStyles205, tasteStyles205, type Said205 } from '@/utils/tasteStyles205';
import { lovedKind205, rejectedKinds205 } from '@/utils/typeLeaning195';
import { ratedKnown205, useRatedWines157 } from '@/hooks/useRatedWines157';
import { toCount205 } from '@/utils/ratedKept205';
import { useSharedTaste211 } from '@/utils/sharedList211';

const RegionMap = React.lazy(() => import('@/components/RegionMap'));


type StyleRangeKey = 'P' | 'A' | 'D' | 'T' | 'Af';
const MAX_PROFILE_FACET_CARDS = 6;
const MAX_PROFILE_WINE_CARDS = 3;

const clampProfileValue = (value: unknown, fallback = 3, minimum = 1) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return fallback;
  return Math.max(minimum, Math.min(5, numeric));
};

const normalizeProfileForDisplay = <T extends MatchrimProfileLike>(profile: T | null, preserveQuizRange = false): T | null => {
  if (preserveQuizRange) return profile && typeof profile === 'object' && !Array.isArray(profile)
    && (['potente', 'acidez', 'dulce', 'tanico', 'afrutado'] as const).every(key =>
      typeof profile[key] === 'number' && Number.isFinite(profile[key]) && profile[key] >= 0 && profile[key] <= 5)
    ? profile : null;
  const displayValue = (value: unknown) => {
    const clamped = clampProfileValue(value, 3, preserveQuizRange ? 0 : 1);
    return preserveQuizRange ? clamped : Math.round(clamped * 10) / 10;
  };
  return {
    ...profile,
    potente: displayValue(profile.potente),
    acidez: displayValue(profile.acidez),
    dulce: displayValue(profile.dulce),
    tanico: displayValue(profile.tanico),
    afrutado: displayValue(profile.afrutado),
  };
};

const normalizeProfileForClassifier = (profile: MatchrimProfileLike): MatchrimProfileLike => ({
  potente: Math.round(clampProfileValue(profile.potente)),
  acidez: Math.round(clampProfileValue(profile.acidez)),
  dulce: Math.round(clampProfileValue(profile.dulce)),
  tanico: Math.round(clampProfileValue(profile.tanico)),
  afrutado: Math.round(clampProfileValue(profile.afrutado)),
});

// Classification stays discrete; native display, passport and affinity keep the exact vector.
const selectProfileWineQuery = (profile: MatchrimProfileLike, native: boolean): MatchrimProfileLike | null =>
  native ? normalizeProfileForDisplay(profile, true) : normalizeProfileForClassifier(profile);

// 205: whoever never gives more than 80 (lowScale205).
const LOW_SCALE205 = ' Sueles poner notas más bajas que las que calculamos: lo tenemos en cuenta al ajustar tus gustos.';

const getSafeProfileStyles = (profile: MatchrimProfileLike | null, native = false, said205?: Said205): string[] => {
  if (!profile) return [];
  if (native) return tasteStyles205(profile, said205); // 205: the same ones as the result of the test

  try {
    const classifierProfile = normalizeProfileForClassifier(profile);
    const generatedStyles = generateWineStyles(classifierProfile);
    const suggestedStyles = suggestWineStylesForProfile(classifierProfile, 3);
    return Array.from(new Set([...generatedStyles, ...suggestedStyles])).slice(0, 3);
  } catch (error) {
    console.error('Error generating safe profile styles:', error);
    return [];
  }
};

const normalizeWineIdentityText = (value?: string | number | null) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const buildSavedWineKeys = (wine: {
  name?: string | null;
  producer?: string | null;
  vintage?: string | number | null;
  place_details?: unknown;
}) => {
  const keys = new Set<string>();
  const name = normalizeWineIdentityText(wine.name);
  const producer = normalizeWineIdentityText(wine.producer);
  const vintage = normalizeWineIdentityText(wine.vintage);

  if (name) keys.add(`name:${name}`);
  if (name || producer || vintage) keys.add(`full:${name}|${producer}|${vintage}`);

  const details = wine.place_details;
  if (details && typeof details === 'object' && !Array.isArray(details)) {
    const record = details as Record<string, unknown>;
    const winerimId = normalizeWineIdentityText(record.winerim_wine_id as string | number | null);
    if (winerimId) keys.add(`winerim:${winerimId}`);
  }

  return keys;
};

const wineHasAlreadyBeenSaved = (wine: WinerimWineWithMatch, savedWineKeys: Set<string>) => {
  const keys = buildSavedWineKeys({
    name: wine.name,
    producer: wine.winery || wine.subname || null,
    vintage: wine.vintage ?? null,
  });

  keys.add(`winerim:${normalizeWineIdentityText(wine.id)}`);

  return Array.from(keys).some((key) => savedWineKeys.has(key));
};

const STYLE_ATTRIBUTE_UI: Array<{
  key: StyleRangeKey;
  profileKey: keyof Pick<MatchrimProfileLike, 'potente' | 'acidez' | 'dulce' | 'tanico' | 'afrutado'>;
  short: string;
  label: string;
}> = [
  { key: 'P', profileKey: 'potente', short: 'Pot.', label: 'Potencia' },
  { key: 'A', profileKey: 'acidez', short: 'Ac.', label: 'Acidez' },
  { key: 'D', profileKey: 'dulce', short: 'Dul.', label: 'Dulzor' },
  { key: 'T', profileKey: 'tanico', short: 'Tan.', label: 'Tanino' },
  { key: 'Af', profileKey: 'afrutado', short: 'Frut.', label: 'Fruta' },
];

const toDisplayRange = (range: readonly [number, number]): [number, number] => [
  Math.max(1, range[0]),
  Math.max(1, range[1]),
];

const formatRange = (range: readonly [number, number]) => {
  const [min, max] = toDisplayRange(range);
  return min === max ? `${min}` : `${min}-${max}`;
};

const StyleRangePreview = ({
  styleName,
  profile,
}: {
  styleName: string;
  profile: MatchrimProfileLike | null;
}) => {
  const ranges = STYLE_RANGES[styleName as PublicWineStyle];

  if (!ranges) return null;

  return (
    <div className="mt-4 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
          Rango Winerim
        </span>
        <span className="text-xs font-semibold text-stone-500">Escala 1-5</span>
      </div>
      <div className="space-y-2">
        {STYLE_ATTRIBUTE_UI.map((attribute) => {
          const rawRange = ranges[attribute.key];
          const [min, max] = toDisplayRange(rawRange);
          const value = profile ? Number(profile[attribute.profileKey]) : null;
          const valueIsInside = value !== null && Number.isFinite(value) && value >= rawRange[0] && value <= max; // 134: a 0 (dry, no tannin) is inside a range that starts at 0
          const left = ((min - 1) / 5) * 100;
          const width = ((max - min + 1) / 5) * 100;

          return (
            <div key={attribute.key} className="grid grid-cols-[3.25rem_1fr_2.5rem] items-center gap-2">
              <span className="text-xs font-semibold text-stone-700">{attribute.short}</span>
              <div className="relative h-2 rounded-full bg-stone-200">
                <span
                  className="absolute top-0 h-2 rounded-full bg-red-800"
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
                {value !== null && Number.isFinite(value) && (
                  <span
                    className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-white shadow ${
                      valueIsInside ? 'bg-red-900' : 'bg-amber-500'
                    }`}
                    style={{ left: `calc(${((Math.min(Math.max(value, 1), 5) - 1) / 4) * 100}% - 0.5rem)` }}
                    aria-label={`${attribute.label}: tu valor ${value}`}
                  />
                )}
              </div>
              <span className="text-right text-xs font-bold text-stone-800">{formatRange(rawRange)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface WineStyle {
  id: string;
  name: string;
  description: string | null;
  potente: number;
  acidez: number;
  dulce: number;
  tanico: number;
  afrutado: number;
}

interface ProfileHistoryItem extends MatchrimProfileLike {
  id?: string;
  created_at?: string | null;
}

interface StyleCardConfig {
  bg: string;
  border: string;
  iconBg: string;
  icon: LucideIcon;
  iconColor: string;
}

const Profile = () => {
  const isNative = Capacitor.isNativePlatform();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { getQuizHistory } = useQuizResults();
  const [quizHistory, setQuizHistory] = useState<ProfileHistoryItem[]>([]);
  const [currentProfile, setCurrentProfile] = useState<ProfileHistoryItem | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [styleDetails, setStyleDetails] = useState<WineStyle[]>([]);
  const [isLoadingStyles, setIsLoadingStyles] = useState(true);
  const [evolutionNote164, setEvolutionNote164] = useState<string | null>(null);
  const [ratedZones164, setRatedZones164] = useState<Array<{ region: string | null; country: string | null; rating: string | null; place_details?: unknown; /** 214: to open one of them */ id?: string; status?: string | null }>>([]);
  const [trainingWines, setTrainingWines] = useState<TrainableWine[]>([]);
  const [taught200, setTaught200] = useState(0), shown200 = useRef(0);
  // 200: a wine rated just before opening Perfil gets its flavour while the person is here. (The ones asked for here are told by their card.)
  useEffect(() => { if (!isNative) return; let timer: number | undefined;
    const taught = (event: Event) => { if ((event as CustomEvent<{ why: Why200 }>).detail.why === 'asked') return; window.clearTimeout(timer); timer = window.setTimeout(() => setTaught200(value => value + 1), 1500); };
    window.addEventListener(TAUGHT200, taught); return () => { window.removeEventListener(TAUGHT200, taught); window.clearTimeout(timer); }; }, [isNative]);
  const [savedWineKeys, setSavedWineKeys] = useState<Set<string>>(new Set());
  const [profileWinerimWines, setProfileWinerimWines] = useState<WinerimWineWithMatch[]>([]);
  const [loadingProfileWinerimWines, setLoadingProfileWinerimWines] = useState(isNative); // 202: before asking, iOS said for half a second that there were no wines
  const [profileWinerimError, setProfileWinerimError] = useState<string | null>(null);
  const [profileWinerimRetryKey, setProfileWinerimRetryKey] = useState(0);
  const [expandedRegionMap, setExpandedRegionMap] = useState<string | null>(null);
  const [nativeHistoryError, setNativeHistoryError] = useState(false);
  const [nativeHistoryRetry, setNativeHistoryRetry] = useState(0);
  // 211: the tastes of a friend are seen in «Mis gustos», wherever Perfil was.
  const taste211 = useSharedTaste211(), [tab211, setTab211] = useState('profile'); useEffect(() => { if (taste211) setTab211('profile'); }, [taste211]);
  const baseProfile = isNative ? normalizeProfileForDisplay(currentProfile, true) : currentProfile;
  // 202 (iOS): Perfil read one thing after another: the test, then the wines that teach, then 350 ms of waiting, and only then asked for the
  // wines to try. What teaches is read together with the test, and as soon as it has answered (`learned202`) the wines and the styles are
  // asked for, once, for the profile that stays. 350 ms after the test, at most: then with what there is, and again if it changes, as before.
  // The list waits for the wines the person already has (`saved202`), so that none of them is shown and then taken away: 350 ms at
  // most, what was waited before asking for the wines. If that reading is slower, the ones this phone keeps of «Mis vinos» are left out meanwhile.
  const [read214, setRead214] = useState<'waiting' | 'read' | 'failed'>('waiting'); // 214: whether the wines that teach were read, for Evolución
  const [learned202, setLearned202] = useState(!isNative), [saved202, setSaved202] = useState(!isNative);
  const taughtBase202 = isNative ? null : baseProfile, taughtRetry202 = isNative ? nativeHistoryRetry : 0;

  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      navigate(buildAuthRedirectPath('/profile'));
      return;
    }

    let cancelled = false;
    const controller = isNative ? new AbortController() : null;
    let deadline: number | undefined;

    const loadQuizHistory = async () => {
      setIsLoadingProfile(true);
      if (isNative) { setNativeHistoryError(false); setQuizHistory([]); setCurrentProfile(null); }
      try {
        const history = controller ? await Promise.race([
          getQuizHistory({ signal: controller.signal, throwOnError: true }),
          new Promise<never>((_resolve, reject) => {
            deadline = window.setTimeout(() => { controller.abort(); reject(new Error('PROFILE_HISTORY_TIMEOUT')); }, typeof navigator !== 'undefined' && navigator.onLine === false ? 3000 : 12000); // 192: without network the notice comes at once
          }),
        ]) : await getQuizHistory();
        if (cancelled) return;

        setQuizHistory(history as ProfileHistoryItem[]);
        setCurrentProfile(history.length > 0 ? history[0] as ProfileHistoryItem : null);
      } catch {
        if (isNative && !cancelled) setNativeHistoryError(true);
      } finally {
        if (deadline !== undefined) window.clearTimeout(deadline);
        if (!cancelled) setIsLoadingProfile(false);
      }
    };

    loadQuizHistory();

    return () => {
      cancelled = true;
      controller?.abort();
      if (deadline !== undefined) window.clearTimeout(deadline);
    };
  }, [authLoading, user, navigate, getQuizHistory, isNative, nativeHistoryRetry]);

  useEffect(() => {
    if (!user) {
      setSavedWineKeys(new Set());
      return;
    }

    let cancelled = false;

    const loadSavedWineKeys = async () => {
      const { data, error } = await supabase
        .from('user_wines')
        .select('name, producer, vintage, place_details')
        .eq('user_id', user.id);

      if (cancelled) return;

      if (error) {
        console.error('Error loading saved wine identities:', error);
        setSavedWineKeys(new Set());
        setSaved202(true);
        return;
      }

      const keys = new Set<string>();
      (data || []).forEach((wine) => {
        buildSavedWineKeys(wine).forEach((key) => keys.add(key));
      });
      setSavedWineKeys(keys);
      setSaved202(true);
    };

    loadSavedWineKeys();

    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    let cancelled = false;
    // 200: when more of the person's wines count, the profile goes from one to the other without passing through the test's.
    if (shown200.current === taught200) { setTrainingWines([]); setEvolutionNote164(null); setRatedZones164([]); if (isNative) { setLearned202(false); setRead214('waiting'); } }
    shown200.current = taught200;
    if (!user || (!isNative && !taughtBase202)) return;

    const loadTrainingWines = async () => {
      const { data, error } = await allRows199<TrainableWine>((from, to) => supabase
        .from('user_wines')
        .select('id, name, producer, vintage, region, country, place_details, rating, sensory_attributes, use_for_profile_training, created_at, updated_at')
        .eq('user_id', user.id)
        .eq('use_for_profile_training', true)
        .not('rating', 'is', null)
        .not('sensory_attributes', 'is', null)
        .order('id').range(from, to)).then(rows => ({ data: rows, error: null }), (unread: unknown) => ({ data: null, error: unread }));

      if (cancelled) return;
      setLearned202(true); if (isNative) setRead214(was => !error && data ? 'read' : was === 'read' ? was : 'failed');
      if (error || !data) {
        console.error('Error loading training wines:', error); // 200: what was on screen stays
        return;
      }

      setTrainingWines(cellarTrainingRows(data, Capacitor.isNativePlatform()));
    };
    // 164: wines that changed in the glass; a pattern is shown only when it repeats (see evolution164).
    const loadEvolution164 = async () => {
      const { data, error } = await supabase.from('user_wines').select('id, status, place_details, region, country, rating, updated_at').eq('user_id', user.id).not('rating', 'is', null).limit(1000);
      if (!cancelled && !error) { setEvolutionNote164(evolutionPattern164(data || [])); setRatedZones164(data || []); }
    };
    if (Capacitor.isNativePlatform()) void loadEvolution164();

    loadTrainingWines();
    return () => { cancelled = true; };
  }, [user, isNative, taughtBase202, taughtRetry202, taught200]);

  useEffect(() => {
    if (learned202 || !baseProfile) return;
    const late = window.setTimeout(() => setLearned202(true), 350);
    return () => window.clearTimeout(late);
  }, [learned202, baseProfile]);
  useEffect(() => {
    if (saved202 || !profileWinerimWines.length) return;
    const late = window.setTimeout(() => {
      if (user) setSavedWineKeys(new Set(['collection', 'tasted', 'wishlist', 'rejected'].flatMap(section => (readCellar198<Parameters<typeof buildSavedWineKeys>[0] & { id: string; name: string }>(user.id, section)?.rows ?? []).flatMap(wine => [...buildSavedWineKeys(wine)]))));
      setSaved202(true);
    }, 350);
    return () => window.clearTimeout(late);
  }, [saved202, profileWinerimWines, user]);

  const learnedProfile = useMemo(
    () => baseProfile ? calculateLearnedMatchrimProfile(baseProfile, trainingWines) : null,
    [baseProfile, trainingWines]
  );
  // 203: worked out once Perfil is on screen; it counts the tastes again without the last wine they rated.
  const [lastMove203, setLastMove203] = useState<string | null>(null);
  useEffect(() => { if (!isNative || !baseProfile || !learnedProfile?.samples) { setLastMove203(null); return; }
    const wait = window.setTimeout(() => setLastMove203(tellLastMove203(baseProfile, trainingWines, learnedProfile.profile, currentProfile?.created_at, ratedZones164)), 250); return () => window.clearTimeout(wait);
  }, [isNative, baseProfile, trainingWines, learnedProfile, currentProfile?.created_at, ratedZones164]);

  const activeProfile = learnedProfile && learnedProfile.samples > 0
    ? learnedProfile.profile
    : baseProfile;
  const activeDisplayProfile = useMemo(
    () => activeProfile ? normalizeProfileForDisplay(activeProfile, Capacitor.isNativePlatform()) : null,
    [activeProfile]
  );
  const activeClassifierProfile = useMemo(
    () => activeProfile ? normalizeProfileForClassifier(activeProfile) : null,
    [activeProfile]
  );
  const wineQueryProfile = useMemo(
    () => activeProfile ? selectProfileWineQuery(activeProfile, Capacitor.isNativePlatform()) : null,
    [activeProfile]
  );
  const currentDisplayProfile = useMemo(
    () => baseProfile ? normalizeProfileForDisplay(baseProfile, Capacitor.isNativePlatform()) : null,
    [baseProfile]
  );
  const passportProfile = useMemo(
    () => baseProfile ? isNative ? baseProfile : normalizeProfileForClassifier(baseProfile) : null,
    [baseProfile, isNative]
  );

  // Generate profile data
  const profileName = passportProfile ? generateMatchrimName(passportProfile) : "";
  const rated205 = useRatedWines157(isNative), points205 = learnedProfile?.lowScale ?? 0, said205 = useMemo((): Said205 => ({ without: rejectedKinds205(toCount205(rated205), points205), loved: lovedKind205(toCount205(rated205), points205) }), [rated205, points205]);
  // The styles wait for what they have said of their wines too, 350 ms at most after the test: none is shown to be taken away a moment later.
  const [late205, setLate205] = useState(!isNative), tested205 = Boolean(baseProfile), settled205 = learned202 && (late205 || ratedKnown205(rated205));
  useEffect(() => { if (late205 || !tested205) return; const late = window.setTimeout(() => setLate205(true), 350); return () => window.clearTimeout(late); }, [late205, tested205]);
  const wineStyles = useMemo(
    () => getSafeProfileStyles(activeClassifierProfile, isNative, said205),
    [activeClassifierProfile, isNative, said205]
  );
  // 214: how their tastes have moved, from the first test they did. The tests as they come, without the ones that are not whole.
  const level214 = useWineLevel188(user?.id), tests214 = useMemo(() => isNative ? quizHistory.flatMap(test => normalizeProfileForDisplay(test, true) ?? []) : [], [isNative, quizHistory]);
  const moved214 = isNative && learnedProfile && learnedProfile.samples >= LEAST214 && tests214.length ? towards214(tests214[tests214.length - 1], learnedProfile.profile) : null;
  const open214 = (id: string) => { const wine = ratedZones164.find(row => row.id === id); if (wine?.status) navigate(ownWineRoute197(wine), { state: { openOwn197: id } }); };
  const recommendedGrapes = activeDisplayProfile ? generateGrapeRecommendations(activeDisplayProfile) : [];
  const recommendedRegions = activeDisplayProfile ? generateRegionRecommendations(activeDisplayProfile) : [];
  const winerimGrapeRecommendations = useMemo(
    () => {
      try {
        return aggregateGrapes(profileWinerimWines);
      } catch (error) {
        console.error('Error aggregating Winerim grapes:', error);
        return [];
      }
    },
    [profileWinerimWines]
  );
  const winerimRegionRecommendations = useMemo(
    () => {
      try {
        return aggregateRegions(profileWinerimWines);
      } catch (error) {
        console.error('Error aggregating Winerim regions:', error);
        return [];
      }
    },
    [profileWinerimWines]
  );
  const nextWinerimWines = useMemo(
    () => profileWinerimWines.filter((wine) => {
      try {
        return !wineHasAlreadyBeenSaved(wine, savedWineKeys);
      } catch (error) {
        console.error('Error checking saved Winerim wine:', error, wine);
        return true;
      }
    }),
    [profileWinerimWines, savedWineKeys]
  );

  // Fetch wine style details from database
  useEffect(() => {
    const fetchStyleDetails = async () => {
      if (!currentProfile || wineStyles.length === 0) {
        if (isNative && currentProfile) setStyleDetails([]);
        setIsLoadingStyles(false);
        return;
      }
      if (isNative ? !settled205 : !learned202) return;
      if (isNative) { // 205: the phone says each style with its own words (STYLE_WORDS204): there is nothing to ask for
        setStyleDetails(wineStyles.map(name => ({ id: `local-${name}`, name, description: STYLE_WORDS204[name as PublicWineStyle], potente: 0, acidez: 0, dulce: 0, tanico: 0, afrutado: 0 }))); setIsLoadingStyles(false); return; }

      try {
        const { data, error } = await supabase
          .from('wine_styles')
          .select('*')
          .in('name', wineStyles);

        if (error) throw error;

        const ordered = wineStyles.map((styleName) => {
          const remoteStyle = data?.find((s) => s.name === styleName);
          if (remoteStyle) return remoteStyle as WineStyle;

          const publicStyle = styleName as PublicWineStyle;
          const catalogItem = WINE_STYLE_CATALOG.find((item) => item.estilo === publicStyle);
          const ranges = STYLE_RANGES[publicStyle];

          return {
            id: `local-${catalogItem?.id ?? styleName}`,
            name: styleName,
            description: STYLE_DESCRIPTIONS[publicStyle] ?? 'Estilo de vino que se adapta a tu perfil sensorial.',
            potente: ranges ? Math.round((ranges.P[0] + ranges.P[1]) / 2) : 0,
            acidez: ranges ? Math.round((ranges.A[0] + ranges.A[1]) / 2) : 0,
            dulce: ranges ? Math.round((ranges.D[0] + ranges.D[1]) / 2) : 0,
            tanico: ranges ? Math.round((ranges.T[0] + ranges.T[1]) / 2) : 0,
            afrutado: ranges ? Math.round((ranges.Af[0] + ranges.Af[1]) / 2) : 0,
          } satisfies WineStyle;
        });

        setStyleDetails(ordered);
      } catch (error) {
        console.error('Error fetching wine styles:', error);
        setStyleDetails(wineStyles.map((styleName) => {
          const publicStyle = styleName as PublicWineStyle;
          const ranges = STYLE_RANGES[publicStyle];

          return {
            id: `local-${styleName}`,
            name: styleName,
            description: STYLE_DESCRIPTIONS[publicStyle] ?? 'Estilo de vino que se adapta a tu perfil sensorial.',
            potente: ranges ? Math.round((ranges.P[0] + ranges.P[1]) / 2) : 0,
            acidez: ranges ? Math.round((ranges.A[0] + ranges.A[1]) / 2) : 0,
            dulce: ranges ? Math.round((ranges.D[0] + ranges.D[1]) / 2) : 0,
            tanico: ranges ? Math.round((ranges.T[0] + ranges.T[1]) / 2) : 0,
            afrutado: ranges ? Math.round((ranges.Af[0] + ranges.Af[1]) / 2) : 0,
          } satisfies WineStyle;
        }));
      } finally {
        setIsLoadingStyles(false);
      }
    };

    fetchStyleDetails();
  }, [currentProfile, wineStyles, learned202, settled205, isNative]);

  useEffect(() => {
    if (!wineQueryProfile) {
      setProfileWinerimWines([]);
      setProfileWinerimError(null);
      if (isNative) setLoadingProfileWinerimWines(true); // still to be asked for
      return;
    }
    if (!learned202) return;

    let cancelled = false;
    const timer = window.setTimeout(() => {
      setLoadingProfileWinerimWines(true);
      setProfileWinerimError(null);

      fetchWinesByAttributes(wineQueryProfile, {
        affinityCalibrationConfidence: learnedProfile?.confidence ?? 0,
      })
        .then((wines) => {
          if (!cancelled) {
            setProfileWinerimWines(Capacitor.isNativePlatform() ? homeWines193(wines) : wines);
          }
        })
        .catch((error) => {
          console.error('Error fetching Winerim profile wines:', error);
          if (!cancelled) {
            setProfileWinerimWines([]);
            setProfileWinerimError(
              error instanceof Error
                ? `No se pudieron cargar los vinos Winerim para tu perfil: ${error.message}`
                : 'No se pudieron cargar los vinos Winerim para tu perfil.'
            );
          }
        })
        .finally(() => {
          if (!cancelled) {
            setLoadingProfileWinerimWines(false);
          }
        });
    }, isNative ? 0 : 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [wineQueryProfile, learnedProfile?.confidence, profileWinerimRetryKey, learned202, isNative]);

  const chartData = currentDisplayProfile && activeDisplayProfile ? [
    { attribute: "Potente", baseValue: currentDisplayProfile.potente, activeValue: activeDisplayProfile.potente },
    { attribute: "Acidez", baseValue: currentDisplayProfile.acidez, activeValue: activeDisplayProfile.acidez },
    { attribute: "Dulce", baseValue: currentDisplayProfile.dulce, activeValue: activeDisplayProfile.dulce },
    { attribute: "Tánico", baseValue: currentDisplayProfile.tanico, activeValue: activeDisplayProfile.tanico },
    { attribute: "Afrutado", baseValue: currentDisplayProfile.afrutado, activeValue: activeDisplayProfile.afrutado },
  ] : [];

  const tasteWords137 = activeDisplayProfile ? nativeTasteSummary240(activeDisplayProfile) : null;
  const hasLearnedProfile = Boolean(learnedProfile && learnedProfile.samples > 0);
  const hasLearnedAdjustments = hasLearnedProfile && chartData.some((item) => item.baseValue !== item.activeValue);
  const confidenceCopy = learnedProfile
    ? learnedProfile.samples < 3
      ? isNative ? 'De momento manda tu test: con tan pocos vinos solo lo ajustamos un poco.' : 'Señal temprana: útil para ajustar, todavía no definitiva.'
      : learnedProfile.samples < 12
        ? isNative ? 'Tus vinos ya cuentan: cada uno que valoras ajusta un poco más tus gustos.' : 'Personalización en progreso: cada valoración afina el mapa.'
        : isNative ? 'Tus vinos ya pesan bastante en lo que te recomendamos.' : 'Personalización fuerte: tu historial ya pesa bastante en las recomendaciones.'
    : '';

  const getCardConfig = (styleName: string) => {
    const configs: Record<string, StyleCardConfig> = {
      'Burbuja Fresca': { bg: 'bg-green-50', border: 'border-green-100', iconBg: 'bg-green-200', icon: Droplet, iconColor: 'text-white' },
      'Brut Elegante': { bg: 'bg-green-50', border: 'border-green-100', iconBg: 'bg-green-600', icon: Diamond, iconColor: 'text-white' },
      'Blanco Vital': { bg: 'bg-yellow-50', border: 'border-yellow-100', iconBg: 'bg-yellow-300', icon: Zap, iconColor: 'text-white' },
      'Blanco Goloso': { bg: 'bg-orange-50', border: 'border-orange-100', iconBg: 'bg-orange-300', icon: Grape, iconColor: 'text-white' },
      'Dulce Intenso': { bg: 'bg-amber-50', border: 'border-amber-100', iconBg: 'bg-amber-500', icon: Flame, iconColor: 'text-white' },
      'Oxidativo/Maduro': { bg: 'bg-amber-50', border: 'border-amber-100', iconBg: 'bg-amber-700', icon: Clock, iconColor: 'text-white' },
      'Experimental': { bg: 'bg-orange-50', border: 'border-orange-100', iconBg: 'bg-orange-400', icon: Beaker, iconColor: 'text-white' },
      'Vino de Terruño': { bg: 'bg-gray-50', border: 'border-gray-100', iconBg: 'bg-gray-500', icon: Mountain, iconColor: 'text-white' },
      'Tinto Versátil': { bg: 'bg-red-50', border: 'border-red-100', iconBg: 'bg-red-400', icon: Shield, iconColor: 'text-white' },
      'Tinto de Estructura': { bg: 'bg-red-50', border: 'border-red-100', iconBg: 'bg-red-800', icon: Sword, iconColor: 'text-white' },
      'Tinto Goloso': { bg: 'bg-red-50', border: 'border-red-100', iconBg: 'bg-red-600', icon: Heart, iconColor: 'text-white' },
      'Dulce Ligero': { bg: 'bg-orange-50', border: 'border-orange-100', iconBg: 'bg-orange-300', icon: Feather, iconColor: 'text-white' },
      'Blanco de Carácter': { bg: 'bg-amber-50', border: 'border-amber-100', iconBg: 'bg-amber-500', icon: Wine, iconColor: 'text-white' },
      'Rosado Ligero': { bg: 'bg-pink-50', border: 'border-pink-100', iconBg: 'bg-pink-300', icon: Sun, iconColor: 'text-white' },
      'Rosado Gastronómico': { bg: 'bg-pink-50', border: 'border-pink-100', iconBg: 'bg-pink-500', icon: Utensils, iconColor: 'text-white' },
      'Tinto Ligero': { bg: 'bg-red-50', border: 'border-red-100', iconBg: 'bg-red-400', icon: Leaf, iconColor: 'text-white' }
    };
    return configs[styleName] || { bg: 'bg-gray-50', border: 'border-gray-100', iconBg: 'bg-gray-500', icon: Wine, iconColor: 'text-white' };
  };

  const generateSlug = (name: string) => {
    return name
      .replace(/\s*\(\d+\)\s*$/, '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const getGrapeDescription = (grape: string) => {
    const descriptions: Record<string, string> = {
      'Chardonnay': `Versátil y elegante, esta uva te ofrece ${currentProfile?.potente >= 3 ? 'cuerpo y estructura' : 'finesse'}, con ${currentProfile?.acidez >= 3 ? 'buena acidez' : 'redondez'} que se adapta a tu perfil.`,
      'Cabernet Sauvignon': `Potente y estructurada, ideal por tu gusto por ${currentProfile?.tanico >= 3 ? 'taninos marcados' : 'vinos con carácter'} y ${currentProfile?.potente >= 3 ? 'intensidad' : 'equilibrio'}.`,
      'Merlot': `Suave y afrutada, encaja con tu preferencia por ${currentProfile?.afrutado >= 3 ? 'aromas frutales' : 'vinos amables'} y ${currentProfile?.tanico <= 3 ? 'taninos sedosos' : 'estructura equilibrada'}.`,
      'Pinot Noir': `Elegante y delicada, perfecta por tu inclinación hacia ${currentProfile?.potente <= 3 ? 'vinos sutiles' : 'complejidad'} con ${currentProfile?.acidez >= 3 ? 'frescura vibrante' : 'equilibrio'}.`,
      'Sauvignon Blanc': `Fresca y aromática, te va bien por tu gusto por ${currentProfile?.acidez >= 3 ? 'acidez marcada' : 'vivacidad'} y ${currentProfile?.afrutado >= 3 ? 'expresión frutal' : 'carácter definido'}.`,
      'Syrah': `Especiada y compleja, se alinea con tu perfil ${currentProfile?.potente >= 3 ? 'potente' : 'estructurado'} y ${currentProfile?.tanico >= 3 ? 'tánico' : 'equilibrado'}.`,
      'Riesling': `Aromática y vibrante, combina ${currentProfile?.acidez >= 3 ? 'acidez refrescante' : 'equilibrio'} con ${currentProfile?.dulce >= 2 ? 'notas dulces' : 'precisión'} que te gustan.`,
      'Tempranillo': `La gran uva española que ofrece ${currentProfile?.potente >= 3 ? 'estructura' : 'elegancia'} y ${currentProfile?.tanico >= 3 ? 'taninos firmes' : 'suavidad'} según tu preferencia.`,
      'Malbec': `Intensa y frutal, perfecta por tu gusto por ${currentProfile?.afrutado >= 3 ? 'aromas intensos' : 'expresión frutal'} y ${currentProfile?.potente >= 3 ? 'cuerpo generoso' : 'estructura media'}.`,
      'Garnacha': `Generosa y especiada, se adapta a tu perfil ${currentProfile?.dulce >= 2 ? 'con dulzor' : 'equilibrado'} y ${currentProfile?.afrutado >= 3 ? 'frutal' : 'complejo'}.`,
    };
    return descriptions[grape] || `Una uva que se adapta perfectamente a tu perfil sensorial.`;
  };

  const getRegionDescription = (region: string) => {
    const descriptions: Record<string, string> = {
      'Borgoña (Francia)': `Cuna del Pinot Noir y Chardonnay, produce vinos ${currentProfile?.potente <= 3 ? 'elegantes y sutiles' : 'con carácter'} con ${currentProfile?.acidez >= 3 ? 'excelente acidez' : 'equilibrio'}.`,
      'Burdeos (Francia)': `Región de grandes tintos estructurados, perfecta por tu gusto por ${currentProfile?.tanico >= 3 ? 'taninos firmes' : 'vinos estructurados'} y ${currentProfile?.potente >= 3 ? 'potencia' : 'equilibrio'}.`,
      'Toscana (Italia)': `Hogar del Sangiovese, ofrece vinos con ${currentProfile?.acidez >= 3 ? 'acidez vibrante' : 'frescura'} y ${currentProfile?.tanico >= 3 ? 'estructura tánica' : 'elegancia'}.`,
      'Rioja (España)': `La región española icónica que produce vinos ${currentProfile?.potente >= 3 ? 'con cuerpo' : 'equilibrados'} y ${currentProfile?.tanico >= 2 ? 'taninos pulidos' : 'suaves'}.`,
      'Ribera del Duero (España)': `Tintos potentes y concentrados, ideales por tu preferencia por ${currentProfile?.potente >= 3 ? 'intensidad' : 'estructura'} y ${currentProfile?.tanico >= 3 ? 'taninos marcados' : 'carácter'}.`,
      'Rías Baixas (España)': `La tierra del Albariño, perfecta por tu gusto por ${currentProfile?.acidez >= 4 ? 'acidez refrescante' : 'frescura atlántica'} y ${currentProfile?.afrutado >= 3 ? 'aromas frutales' : 'elegancia'}.`,
      'Priorat (España)': `Vinos de terruño único, muy ${currentProfile?.potente >= 4 ? 'potentes' : 'concentrados'} con ${currentProfile?.tanico >= 4 ? 'taninos poderosos' : 'estructura seria'}.`,
      'Piemonte (Italia)': `Hogar del Nebbiolo, produce vinos con ${currentProfile?.tanico >= 4 ? 'taninos serios' : 'estructura'} y ${currentProfile?.acidez >= 3 ? 'acidez elevada' : 'vivacidad'}.`,
      'Mosel (Alemania)': `Rieslings elegantes con ${currentProfile?.acidez >= 4 ? 'acidez brillante' : 'frescura'} y ${currentProfile?.dulce >= 2 ? 'dulzor equilibrado' : 'pureza frutal'}.`,
      'Napa Valley (EE.UU.)': `Vinos ${currentProfile?.potente >= 4 ? 'muy potentes' : 'generosos'} y ${currentProfile?.afrutado >= 3 ? 'frutales' : 'expresivos'} con carácter californiano.`,
      'Mendoza (Argentina)': `Malbecs intensos que combinan ${currentProfile?.afrutado >= 3 ? 'fruta generosa' : 'expresión frutal'} con ${currentProfile?.potente >= 3 ? 'cuerpo robusto' : 'estructura media'}.`,
      'Valle de Maipo (Chile)': `Cabernets estructurados con ${currentProfile?.potente >= 3 ? 'potencia' : 'equilibrio'} y ${currentProfile?.tanico >= 3 ? 'taninos firmes' : 'estructura definida'}.`,
      'Marlborough (Nueva Zelanda)': `Sauvignon Blancs con ${currentProfile?.acidez >= 4 ? 'acidez brillante' : 'frescura intensa'} y ${currentProfile?.afrutado >= 4 ? 'aromas explosivos' : 'expresión frutal'}.`,
      'Barossa Valley (Australia)': `Shiraz potentes y especiadas, ideales por tu gusto por ${currentProfile?.potente >= 4 ? 'vinos con músculo' : 'intensidad'} y ${currentProfile?.afrutado >= 3 ? 'fruta madura' : 'carácter frutal'}.`
    };
    return descriptions[region] || `Una región que produce vinos alineados con tu perfil.`;
  };

  const getRegionCoordinates = (region: string): [number, number] => {
    const coordinates: Record<string, [number, number]> = {
      // España - Coordenadas de las zonas vitivinícolas específicas
      'Rioja (España)': [-2.6800, 42.4600], // Haro, corazón de Rioja Alta
      'Ribera del Duero (España)': [-3.9800, 41.6800], // Peñafiel, centro vitivinícola
      'Rías Baixas (España)': [-8.8100, 42.4300], // Cambados, capital del Albariño
      'Priorat (España)': [0.7300, 41.1700], // Gratallops, centro DOQ Priorat
      'Rueda (España)': [-4.9600, 41.4100], // Rueda, centro de la DO
      'Bierzo (España)': [-6.7500, 42.5500], // Villafranca del Bierzo
      'Jerez (España)': [-6.1400, 36.6900], // Jerez de la Frontera, zona vinícola
      'Penedès (España)': [1.7700, 41.3500], // Sant Sadurní d'Anoia, capital del cava
      'Toro (España)': [-5.3900, 41.5200], // Toro, zona de viñedos
      'Somontano (España)': [0.0800, 42.1200], // Barbastro, zona vitivinícola
      'Montsant (España)': [0.8500, 41.2200], // Falset, centro de Montsant
      'Navarra (España)': [-1.8500, 42.4500], // Olite, zona vinícola
      'Valdeorras (España)': [-7.0500, 42.4000], // Viñedos de Valdeorras
      'Ronda (España)': [-5.1400, 36.7500], // Zona vitivinícola de Ronda
      'Jumilla (España)': [-1.3200, 38.4800], // Jumilla, zona DO
      'Yecla (España)': [-1.1100, 38.6200], // Yecla, zona DO
      'Alicante (España)': [-0.6500, 38.5500], // Zona vitivinícola de Alicante
      'Valencia (España)': [-0.7500, 39.3000], // Zona vinícola de Valencia
      'Utiel-Requena (España)': [-1.2000, 39.5700], // Requena, centro vitivinícola
      'Cariñena (España)': [-1.2200, 41.3300], // Cariñena, pueblo vinícola
      'Campo de Borja (España)': [-1.6000, 41.8300], // Borja, zona vinícola
      'Calatayud (España)': [-1.6500, 41.3500], // Calatayud, zona DO
      'Cigales (España)': [-4.7100, 41.7600], // Cigales, zona vinícola
      'Arribes (España)': [-6.6500, 41.1500], // Zona vitivinícola de Arribes
      'Sierra de Málaga (España)': [-4.7000, 36.8500], // Zona vitivinícola serrana
      'Méntrida (España)': [-4.3500, 40.0500], // Méntrida, zona vinícola
      'Vinos de Madrid (España)': [-3.8500, 40.3500], // Zona vitivinícola de Madrid
      'Mallorca (España)': [2.9500, 39.5500], // Binissalem, zona vinícola
      'Canarias (España)': [-16.5500, 28.4500], // Valle de la Orotava, zona vinícola
      'Monterrei (España)': [-7.4400, 41.9500], // Monterrei, zona DO

      // Francia - Zonas vitivinícolas específicas
      'Borgoña (Francia)': [4.8600, 47.0200], // Beaune, capital del vino de Borgoña
      'Burdeos (Francia)': [-0.5700, 44.8900], // Médoc, zona vinícola
      'Valle del Ródano (Francia)': [4.8000, 44.1200], // Châteauneuf-du-Pape
      'Champagne (Francia)': [4.0400, 49.0500], // Épernay, capital del Champagne
      'Valle del Loira (Francia)': [1.0000, 47.4000], // Sancerre, zona vinícola
      'Alsacia (Francia)': [7.2800, 48.1500], // Ruta del vino de Alsacia
      'Languedoc (Francia)': [2.8500, 43.3500], // Zona vitivinícola de Languedoc
      'Provenza (Francia)': [6.1500, 43.4000], // Zona rosados de Provenza

      // Italia - Zonas vitivinícolas específicas
      'Toscana (Italia)': [11.2500, 43.5500], // Chianti, zona vinícola
      'Piemonte (Italia)': [8.0300, 44.6500], // Barolo, zona DOCG
      'Véneto (Italia)': [11.0000, 45.4500], // Valpolicella, zona vinícola
      'Sicilia (Italia)': [14.3500, 37.5000], // Etna, zona vitivinícola
      'Barolo (Italia)': [7.9300, 44.6100], // La Morra, corazón de Barolo
      'Barbaresco (Italia)': [8.0800, 44.7200], // Barbaresco, zona DOCG

      // Portugal - Zonas vitivinícolas específicas
      'Douro (Portugal)': [-7.2000, 41.1500], // Alto Douro Vinhateiro
      'Alentejo (Portugal)': [-7.5000, 38.3500], // Zona vinícola de Alentejo
      'Dão (Portugal)': [-7.9000, 40.5000], // Viseu, zona vitivinícola
      'Vinho Verde (Portugal)': [-8.5000, 41.6500], // Zona del Vinho Verde

      // Alemania - Zonas vitivinícolas específicas
      'Mosel (Alemania)': [7.0500, 49.9500], // Bernkastel, zona vinícola
      'Rheingau (Alemania)': [7.9500, 50.0000], // Rüdesheim, zona vinícola
      'Pfalz (Alemania)': [8.1500, 49.4500], // Zona del Pfalz vinícola

      // Austria - Zonas vitivinícolas específicas
      'Wachau (Austria)': [15.4200, 48.3700], // Wachau, zona vinícola del Danubio

      // Estados Unidos - Zonas vitivinícolas específicas
      'Napa Valley (EE.UU.)': [-122.4200, 38.5000], // Oakville, corazón de Napa
      'Sonoma (EE.UU.)': [-122.8000, 38.4500], // Healdsburg, zona vinícola
      'Willamette Valley (EE.UU.)': [-123.3000, 45.2500], // Dundee, zona Pinot Noir

      // Sudamérica - Zonas vitivinícolas específicas
      'Mendoza (Argentina)': [-69.0000, -33.0500], // Luján de Cuyo, zona vitivinícola
      'Valle de Maipo (Chile)': [-70.7500, -33.6500], // Pirque, zona vinícola
      'Valle de Colchagua (Chile)': [-71.0000, -34.6000], // Santa Cruz, zona vitivinícola
      'Salta (Argentina)': [-65.9800, -25.6500], // Cafayate, zona de altura

      // Oceanía - Zonas vitivinícolas específicas
      'Marlborough (Nueva Zelanda)': [173.8000, -41.5200], // Blenheim, zona Sauvignon Blanc
      'Barossa Valley (Australia)': [139.0500, -34.5500], // Tanunda, corazón de Barossa
      'Yarra Valley (Australia)': [145.4500, -37.6500], // Zona vitivinícola de Yarra

      // Sudáfrica - Zonas vitivinícolas específicas
      'Stellenbosch (Sudáfrica)': [18.8700, -33.9300] // Stellenbosch, zona vinícola
    };
    return coordinates[region] || [0, 0];
  };

  const regionsByCountry = recommendedRegions.reduce((acc, region) => {
    const country = region.split('(')[1]?.replace(')', '') || 'Otros';
    if (!acc[country]) acc[country] = [];
    acc[country].push(region);
    return acc;
  }, {} as Record<string, string[]>);

  const sortedCountries = Object.entries(regionsByCountry)
    .sort((a, b) => b[1].length - a[1].length)
    .map(([country, regions]) => ({ country, regions }));

  const getCountryEmoji = (countryName: string) => {
    const countryLower = countryName.toLowerCase();
    if (countryLower.includes('francia') || countryLower.includes('france')) return '🇫🇷';
    if (countryLower.includes('italia') || countryLower.includes('italy')) return '🇮🇹';
    if (countryLower.includes('españa') || countryLower.includes('spain')) return '🇪🇸';
    if (countryLower.includes('eeuu') || countryLower.includes('usa')) return '🇺🇸';
    if (countryLower.includes('argentina')) return '🇦🇷';
    if (countryLower.includes('chile')) return '🇨🇱';
    if (countryLower.includes('australia')) return '🇦🇺';
    if (countryLower.includes('nueva zelanda') || countryLower.includes('new zealand')) return '🇳🇿';
    if (countryLower.includes('portugal')) return '🇵🇹';
    if (countryLower.includes('alemania') || countryLower.includes('germany')) return '🇩🇪';
    return '🌍';
  };

  if (authLoading || isLoadingProfile) {
    return (
      <div className="min-h-screen bg-gray-50">
        <AppNav />
        {isNative && <NativeProfileLayout133 />}
        <main className={`matchrim-native-page-top matchrim-native-page-x container mx-auto max-w-6xl pb-8${isNative ? ' matchrim-profile133' : ''}`}>
          <div className="mb-8">
            <div className="h-9 w-44 animate-pulse rounded-md bg-stone-200" />
            <div className="mt-3 h-5 w-full max-w-md animate-pulse rounded-md bg-stone-100" />
          </div>
          <div className="space-y-5">
            <Card className="border-red-100 bg-white">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-red-50 text-red-900">
                    <Loader2 className="h-5 w-5 animate-spin" />
                  </div>
                  <div>
                    <h1 className="font-semibold text-slate-950">{isNative ? 'Cargando tu perfil…' : 'Cargando tu perfil Matchrim'}</h1>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {isNative ? 'Traemos tu test y lo que nos has dicho de tus vinos.' : 'Estoy recuperando tu test, aprendizaje y recomendaciones Winerim.'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="grid gap-4 md:grid-cols-3">
              {[0, 1, 2].map((item) => (
                <div key={item} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
                  <div className="h-5 w-2/3 animate-pulse rounded-md bg-stone-200" />
                  <div className="mt-4 h-2 w-full animate-pulse rounded-full bg-stone-100" />
                  <div className="mt-3 h-2 w-4/5 animate-pulse rounded-full bg-stone-100" />
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (isNative && nativeHistoryError) return <>
    <AppNav />
    <NativeProfileLayout133 />
    <main className="matchrim-native-page-top matchrim-native-page-x matchrim-profile133 container mx-auto max-w-6xl pb-[calc(6rem+env(safe-area-inset-bottom))]">
      <NativeAccountActions />
      <h1 className="mb-4 text-2xl font-bold text-stone-950">Mi perfil</h1>
      <div role="alert" className="space-y-3 border-y border-stone-200 py-4">
        <h2 className="font-semibold">No hemos podido cargar tu test</h2>
        <p className="text-sm leading-6 text-stone-700">No necesitas repetirlo. Comprueba la conexión y vuelve a intentarlo.</p>
        <Button type="button" className="h-auto min-h-11 w-full gap-2 whitespace-normal py-3" onClick={() => setNativeHistoryRetry(value => value + 1)}>
          <RefreshCw aria-hidden="true" className="h-4 w-4 shrink-0" />Reintentar perfil
        </Button>
      </div>
    </main>
  </>;

  const learningDetails138 = learnedProfile ? (
<details className="border-y border-stone-200 py-3" data-testid="native-profile-learning133">
                  <summary aria-label={`Aprendizaje: ${learnedProfile.samples} vino${learnedProfile.samples !== 1 ? 's' : ''} valorado${learnedProfile.samples !== 1 ? 's' : ''} con datos de sabor`}
                    className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-stone-800">
                    <span aria-hidden="true">Aprendizaje: {learnedProfile.samples} vino{learnedProfile.samples !== 1 ? 's' : ''} valorado{learnedProfile.samples !== 1 ? 's' : ''} con datos de sabor</span>{/* 172: with 12 wines rated the line said «1 vino valorado»: only the ones whose flavour we know teach the profile. */}
                  </summary>
                  <p className="mt-2 text-sm text-stone-700">{confidenceCopy}</p>
                  {!isNative && <p className="mt-2 text-sm text-stone-700">Confianza del aprendizaje: {learnedProfile.confidence}%.</p>}
                  <p className="mt-2 text-sm text-stone-700">{isNative ? `Las respuestas de tu test no se borran: lo que dices de cada vino se suma a ellas.${learnedProfile.lowScale ? LOW_SCALE205 : ''}` : 'Tu test inicial se conserva; estas valoraciones ajustan el perfil activo.'}</p>
                </details>
  ) : null;
  const passportDetails138 = passportProfile ? (
              <details className="border-y border-stone-200 py-3" data-testid="native-profile-passport133">
                <summary aria-label="Mi código Matchrim" className="min-h-11 cursor-pointer py-2 text-sm font-semibold text-stone-800"><span aria-hidden="true">Mi código Matchrim</span></summary>
                <MatchrimPassport profile={passportProfile} />
              </details>
  ) : null;
  const winesSection138 = (
              <div>
                <h3 className={isNative ? 'mb-3 text-[20px] font-bold leading-7 tracking-tight text-stone-950' : 'mb-6 flex items-center gap-2 text-2xl font-bold text-red-900'}>
                  {!isNative && <Wine className="h-6 w-6" />}
                  {isNative ? 'Vinos para probar' : 'Vinos Winerim que deberías probar'}
                </h3>
                {loadingProfileWinerimWines || (!saved202 && profileWinerimWines.length > 0) ? (
                  <Card>
                    <CardContent className="flex items-center justify-center py-8 text-gray-600">
                      Cargando vinos Winerim...
                    </CardContent>
                  </Card>
                ) : profileWinerimError ? (
                  <Card className="border-amber-200 bg-amber-50">
                    <CardContent className="py-6 text-sm text-amber-900">
                      <p>{profileWinerimError}</p>
                      <Button
                        type="button"
                        variant="outline"
                        className="mt-4 bg-white"
                        disabled={loadingProfileWinerimWines}
                        onClick={() => setProfileWinerimRetryKey((value) => value + 1)}
                      >
                        {loadingProfileWinerimWines ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Reintentar carga
                      </Button>
                    </CardContent>
                  </Card>
                ) : nextWinerimWines.length > 0 ? (
                  <>
                    <p className="mb-4 max-w-2xl text-sm leading-6 text-stone-600">
                      {isNative ? 'Vinos del catálogo de Winerim que encajan contigo y aún no tienes. Si te apetece alguno, guárdalo en Por probar.' : 'Estos salen de Winerim para tu perfil y no aparecen ya en Mis Vinos. Son candidatos para guardar en Quiero Probar.'}
                    </p>
                    <div className={isNative ? 'space-y-2' : 'grid grid-cols-1 gap-6 lg:grid-cols-3'}>
                    {nextWinerimWines.slice(0, MAX_PROFILE_WINE_CARDS).map((wine, index) => (
                      <WineCard key={wine.id} wine={wine} index={index} profile={activeDisplayProfile} compact={isNative} />
                    ))}
                    </div>
                  </>
                ) : profileWinerimWines.length > 0 ? (
                  <Card className="border-green-200 bg-green-50">
                    <CardContent className="py-6 text-sm leading-6 text-green-950">
                      Winerim sí ha devuelto vinos para tu perfil, pero todos los primeros candidatos ya están en Mis Vinos.
                      Escanea una carta o usa Encontrar vino para descubrir opciones nuevas.
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="py-6 text-sm text-gray-600">
                      Todavía no hay vinos Winerim disponibles para este perfil.
                    </CardContent>
                  </Card>
                )}
              </div>
  );

  return (
    <>
      <AppNav />
      {isNative && <NativeProfileLayout133 />}
      <main className={`matchrim-native-page-top matchrim-native-page-x container mx-auto max-w-6xl pb-8${isNative ? ' matchrim-profile133' : ''}`}
        style={isNative ? { paddingBottom: 'calc(6rem + env(safe-area-inset-bottom))' } : undefined}>
      <NativeAccountActions />
      <div className="mb-6">
        <h1 className={`text-3xl font-bold mb-2 flex items-center gap-2${isNative ? ' text-stone-950 matchrim-profile-title133' : ' text-red-900'}`}>
          {!isNative && <User className="w-8 h-8" />}
          {isNative ? 'Mi perfil' : 'Mi Perfil'}
        </h1>
        {!isNative && <p className="text-gray-600">
          Gestiona tu información y visualiza tu perfil sensorial Winerim
        </p>}
        {isNative && <div className="mt-3"><PilotFeedback130 label="Enviar un comentario de la beta" context={{ where: 'perfil' }} /></div>}
      </div>

      <Tabs value={tab211} onValueChange={setTab211} className="w-full">
        <TabsList className="mb-8 grid h-auto min-h-11 w-full grid-cols-2 p-0">
          <TabsTrigger value="profile" className="flex min-h-11 items-center gap-2">
            <Wine className="w-4 h-4" />
            {isNative ? 'Mis gustos' : 'Perfil Sensorial'}
          </TabsTrigger>
          <TabsTrigger value="history" className="flex min-h-11 items-center gap-2">
            <History className="w-4 h-4" />
            {isNative ? 'Evolución' : 'Historial'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          {baseProfile ? isNative ? (
            <NativeProfileBody138
              sentence={tasteWords137
                // 137: the bars alone did not tell a newcomer what they like; say it in one sentence first.
                ? <p data-testid="profile-taste-words137">En pocas palabras: te gustan los vinos {tasteWords137.rows[0].phrase}, con {tasteWords137.rows[1].phrase} y {tasteWords137.rows[4].phrase}.</p>
                : <p>Estos son tus gustos según tu test.</p>}
              mainStyle={(styleDetails.length ? styleDetails.map(style => style.name) : wineStyles).slice(0, 3).join(', ') || null}
              rows={tasteWords137?.rows ?? []}
              baseValues={currentDisplayProfile ? { potente: currentDisplayProfile.potente, acidez: currentDisplayProfile.acidez, dulce: currentDisplayProfile.dulce, tanico: currentDisplayProfile.tanico, afrutado: currentDisplayProfile.afrutado } : null}
              learnedSamples={learnedProfile?.samples ?? 0}
              styles={styleDetails}
              topStyle205={pickStyles205(activeClassifierProfile, said205).clear}
              stylesReady205={settled205 || styleDetails.length > 0}
              grapes={grapesForStyle168(winerimGrapeRecommendations.length > 0 ? winerimGrapeRecommendations.map(grape => grape.name) : recommendedGrapes,
                profileWinerimWines, (styleDetails.length ? styleDetails.map(style => style.name) : wineStyles)[0] ?? null)}
              regions={[...new Set([...winerimRegionRecommendations.map(region => region.region), ...recommendedRegions.map(region => region.split('(')[0].trim())])].slice(0, 10)}
              wines={winesSection138}
              learning={learnedProfile && learnedProfile.samples > 0 ? learningDetails138 : null}
              older={user ? <TeachOlder200 key={user.id} ownerId={user.id} onTaught={() => setTaught200(value => value + 1)} /> : null}
              passport={passportProfile ? passportDetails138 : null}
              profileName={profileName}
              evolutionNote={evolutionNote164}
              lastMove={lastMove203 ?? undefined}
              ratedZones={ratedZones164}
              moved214={moved214}
              tests214={tests214.length}
              onEvolution214={() => { setTab211('history'); window.scrollTo({ top: 0 }); }}
              onStyle={name => navigate(`/wine-styles/${generateSlug(name)}`)}
              onAllStyles={() => navigate('/wine-styles')}
              onRetake={() => navigate('/matchrim?retake=1')}
            />
          ) : (
            <div className="space-y-8">
              {!isNative && passportProfile && <MatchrimPassport profile={passportProfile} />}

              {learnedProfile && learnedProfile.samples > 0 && (
                isNative ? null : <Card className="border-amber-200 bg-amber-50/70">
                  <CardContent className="p-5">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                      <div>
                        <h3 className="font-bold text-amber-950">Perfil aprendido activo</h3>
                        <p className="text-sm text-amber-900">
                          Tus recomendaciones se están afinando con {learnedProfile.samples} vino{learnedProfile.samples !== 1 ? 's' : ''} puntuado{learnedProfile.samples !== 1 ? 's' : ''}.
                          Tu código público se mantiene estable; tus valoraciones ajustan el match.
                        </p>
                        <p className="mt-2 text-xs font-medium text-amber-900">
                          {confidenceCopy}
                        </p>
                      </div>
                      <div className="min-w-[220px]">
                        <div className="mb-1 flex justify-between text-xs font-medium text-amber-900">
                          <span>Confianza</span>
                          <span>{learnedProfile.confidence}%</span>
                        </div>
                        <Progress value={learnedProfile.confidence} role="meter" aria-label="Confianza del perfil aprendido" className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Perfil sensorial */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-red-800 flex items-center gap-2">
                  <span className="text-2xl">📊</span> Tu perfil sensorial
                </h3>
                {hasLearnedProfile && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-stone-300 text-stone-700">
                      Test base
                    </Badge>
                    <Badge className="bg-red-800 hover:bg-red-800">
                      Perfil activo
                    </Badge>
                    {!hasLearnedAdjustments && (
                      <Badge variant="secondary">
                        Sin cambios visibles todavía
                      </Badge>
                    )}
                  </div>
                )}
                <div className="mt-3 rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
                  <div className="space-y-4">
                    {chartData.map((item) => {
                      const activeValue = isNative ? clampProfileValue(item.activeValue, 0, 0)
                        : Math.max(1, Math.min(5, Number(item.activeValue) || 1));
                      const baseValue = isNative ? clampProfileValue(item.baseValue, 0, 0)
                        : Math.max(1, Math.min(5, Number(item.baseValue) || 1));
                      const activeWidth = `${(activeValue / 5) * 100}%`;
                      const baseWidth = `${(baseValue / 5) * 100}%`;

                      return (
                        <div key={item.attribute} className="space-y-2">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold text-slate-800">{item.attribute}</span>
                            {hasLearnedProfile && item.baseValue !== item.activeValue && (
                              <span className="text-xs font-medium text-amber-700">ajustado por tus vinos</span>
                            )}
                          </div>
                          <div className="relative h-3 overflow-hidden rounded-full bg-stone-100"
                            role={isNative ? 'meter' : undefined}
                            aria-label={isNative ? `${item.attribute}: perfil actual` : undefined}
                            aria-valuemin={isNative ? 0 : undefined}
                            aria-valuemax={isNative ? 5 : undefined}
                            aria-valuenow={isNative ? activeValue : undefined}
                            aria-valuetext={isNative ? `${activeValue.toLocaleString('es-ES', { maximumFractionDigits: 1 })} de 5${hasLearnedProfile ? `; test inicial: ${baseValue.toLocaleString('es-ES', { maximumFractionDigits: 1 })} de 5` : ''}` : undefined}>
                            {hasLearnedProfile && (
                              <span
                                className="absolute inset-y-0 left-0 rounded-full bg-stone-300"
                                style={{ width: baseWidth }}
                                aria-hidden="true"
                              />
                            )}
                            <span
                              className="absolute inset-y-0 left-0 rounded-full bg-red-900"
                              style={{ width: activeWidth }}
                              aria-hidden={isNative ? true : undefined}
                              aria-label={isNative ? undefined : `${item.attribute}: perfil activo ${activeValue} de 5`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Wine Styles Section */}
              {styleDetails.length > 0 && (
                <div>
                  <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="flex items-center gap-2 text-2xl font-bold text-red-950">
                        <Wine className="h-6 w-6" />
                        Tus estilos Winerim
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-600">
                        Estos estilos son la traducción Winerim de tu perfil activo. El principal es tu zona
                        de comodidad; los cercanos sirven para descubrir vinos nuevos con riesgo controlado.
                      </p>
                    </div>
                    <Badge variant="outline" className="w-fit border-red-200 bg-red-50 px-3 py-1 text-red-800">
                      {styleDetails.length} estilo{styleDetails.length !== 1 ? 's' : ''} compatible{styleDetails.length !== 1 ? 's' : ''}
                    </Badge>
                  </div>

                  <div className="mb-4 rounded-2xl border border-red-100 bg-red-50/70 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm leading-6 text-red-950">
                        <span className="font-bold">Cómo leerlo:</span> las barras muestran el rango Winerim del estilo en escala 1-5.
                        Tu punto encima de la barra indica si el estilo entra en tu territorio.
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        className="shrink-0 border-red-200 bg-white text-red-900 hover:bg-red-50"
                        onClick={() => navigate('/wine-styles')}
                      >
                        Ver catálogo de estilos
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {styleDetails.map((style, index) => {
                      const config = getCardConfig(style.name);
                      const IconComponent = config.icon;
                      const cleanedName = style.name as PublicWineStyle;

                      return (
                        <Card key={style.id} className={`${config.bg} ${config.border} border hover:shadow-lg transition-shadow cursor-pointer`}
                          onClick={() => navigate(`/wine-styles/${generateSlug(style.name)}`)}>
                          <CardContent className="p-5">
                            <div className="mb-4 flex items-start gap-4">
                              <div className={`${config.iconBg} rounded-xl p-3 flex-shrink-0 shadow-sm`}>
                                <IconComponent className={`w-6 h-6 ${config.iconColor}`} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="mb-2 flex flex-wrap items-center gap-2">
                                  <h4 className="text-lg font-bold text-stone-950">{style.name}</h4>
                                  <Badge
                                    variant={index === 0 ? 'default' : 'outline'}
                                    className={index === 0 ? 'bg-red-800 hover:bg-red-800' : 'border-stone-300 text-stone-600'}
                                  >
                                    {index === 0 ? 'Principal' : 'Cercano'}
                                  </Badge>
                                </div>
                                <p className="text-sm leading-relaxed text-stone-700">
                                  {style.description || 'Estilo de vino que se adapta a tu perfil sensorial.'}
                                </p>
                              </div>
                            </div>
                            <StyleRangePreview styleName={cleanedName} profile={activeDisplayProfile} />
                            {style.name === 'Vino de Terruño' && (
                              <p className="mt-4 rounded-xl border border-stone-200 bg-white/75 p-3 text-sm leading-relaxed text-stone-700">
                                Terruño no significa “más potente” siempre: aquí pesa mucho la estructura,
                                el origen y el tanino alto. Por eso puede aparecer tanto con tintos como con blancos serios.
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Recommended Grapes */}
              {(winerimGrapeRecommendations.length > 0 || recommendedGrapes.length > 0) && (
                <div>
                  <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-2">
                    <Grape className="w-6 h-6" />
                    Uvas recomendadas para ti
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(winerimGrapeRecommendations.length > 0
                      ? winerimGrapeRecommendations.map((grape) => ({
                          name: grape.name,
                          helper: `${grape.count} vino${grape.count !== 1 ? 's' : ''} Winerim compatible${grape.count !== 1 ? 's' : ''} con tu perfil.`,
                        }))
                      : recommendedGrapes.map((grape) => ({
                          name: grape,
                          helper: getGrapeDescription(grape),
                        }))
                    ).slice(0, MAX_PROFILE_FACET_CARDS).map((grape, index) => (
                      <Card key={`${grape.name}-${index}`} className="bg-purple-50 border-purple-200 hover:shadow-md transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-3">
                            <div className="bg-purple-200 rounded-full p-2 flex-shrink-0">
                              <Grape className="w-5 h-5 text-purple-700" />
                            </div>
                            <div>
                              <h4 className="font-bold text-purple-900 mb-2">{grape.name}</h4>
                              <p className="text-sm text-gray-700 leading-relaxed">
                                {grape.helper}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {winerimRegionRecommendations.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-2">
                    <MapPin className="w-6 h-6" />
                    Regiones Winerim que coinciden contigo
                  </h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {winerimRegionRecommendations.slice(0, MAX_PROFILE_FACET_CARDS).map((region) => (
                      <Card key={`${region.region}-${region.country}`} className="border-amber-200 bg-amber-50">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-3">
                            <div className="rounded-full bg-amber-200 p-2">
                              <MapPin className="h-5 w-5 text-amber-800" />
                            </div>
                            <div>
                              <h4 className="font-bold text-amber-950">{region.region}</h4>
                              <p className="text-sm text-amber-900">{region.country}</p>
                              <p className="mt-2 text-sm text-gray-700">
                                {region.count} vino{region.count !== 1 ? 's' : ''} compatible{region.count !== 1 ? 's' : ''}; afinidad media {region.avgMatchPercentage}%.
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  {winerimRegionRecommendations.length > MAX_PROFILE_FACET_CARDS && (
                    <p className="mt-3 text-sm text-stone-500">
                      Mostrando las {MAX_PROFILE_FACET_CARDS} regiones con más señal para tu perfil.
                    </p>
                  )}
                </div>
              )}

              {/* Recommended Regions */}
              {sortedCountries.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-red-900 mb-6 flex items-center gap-2">
                    <MapPin className="w-6 h-6" />
                    Regiones que van con tu estilo
                  </h3>
                  <p className="text-gray-700 mb-6 text-lg">
                    Estas regiones vinícolas producen vinos que se alinean con tus preferencias:
                  </p>

                  {sortedCountries.map(({ country, regions }) => (
                    <div key={country} className="mb-8">
                      <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                        <span className="text-3xl">{getCountryEmoji(country)}</span>
                        <span>{country}</span>
                        <span className="text-sm font-normal text-gray-600">({regions.length} {regions.length === 1 ? 'región' : 'regiones'})</span>
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {regions.map((region, index) => (
                          <div
                            key={index}
                            className="rounded-lg border border-amber-200 bg-amber-50 p-5 shadow-sm"
                          >
                            <div>
                              <div className="flex items-center gap-3 mb-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-amber-200 text-amber-900">
                                  <MapPin className="w-6 h-6" />
                                </div>
                                <h5 className="font-bold text-lg text-gray-900 flex-1">
                                  {region.split('(')[0].trim()}
                                </h5>
                              </div>
                              <p className="text-sm text-gray-700 leading-relaxed mb-4">{getRegionDescription(region)}</p>

                              {expandedRegionMap === region ? (
                                <div className="space-y-3">
                                  <React.Suspense
                                    fallback={
                                      <div
                                        className="w-full h-48 rounded-lg border border-amber-200 bg-amber-100/70 animate-pulse"
                                        aria-label="Cargando mapa de la región"
                                      />
                                    }
                                  >
                                    <RegionMap
                                      region={region}
                                      coordinates={getRegionCoordinates(region)}
                                    />
                                  </React.Suspense>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    className="matchrim-pressable w-full bg-white"
                                    onClick={() => setExpandedRegionMap(null)}
                                  >
                                    Ocultar mapa
                                  </Button>
                                </div>
                              ) : (
                                <Button
                                  type="button"
                                  variant="outline"
                                  className="matchrim-pressable w-full bg-white"
                                  onClick={() => setExpandedRegionMap(region)}
                                >
                                  Ver mapa de la región
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tip Section */}
              {winesSection138}

              <div className="bg-red-50 p-5 rounded-lg border border-red-200">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <span className="text-xl">💡</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-red-800 mb-2">Tip del sumiller:</h4>
                    <p className="text-gray-700">
                      Guarda tu perfil <span className="font-semibold text-red-700">{profileName}</span> y,
                      cuando estés en un restaurante con Winerim, introdúcelo para recibir solo los vinos
                      que encajan contigo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4">
                <Button
                  onClick={() => navigate(isNative ? '/matchrim?retake=1' : '/')}
                  className="bg-red-700 hover:bg-red-800 text-white flex items-center gap-2"
                >
                  Realizar Nuevo Test
                </Button>
              </div>
            </div>
          ) : isNative ? (
            // 139: the empty iOS profile still used the old card; it now matches the Home taste card.
            <><AnonymousTest196 onDone={() => setNativeHistoryRetry(value => value + 1)} />
            <div className="rounded-xl bg-red-950 p-5 text-white" data-testid="native-profile-empty139">
              <p className="text-xl font-semibold leading-7">Aún no conocemos tus gustos</p>
              {taste211 && <p role="status" className="mt-2 text-base font-semibold leading-6" data-testid="profile-taste-waits211">Los gustos que te han enviado te esperan aquí: di antes los tuyos.</p>}
              <p className="mt-2 text-base leading-6 text-red-100">Son 20 preguntas sobre sabores que ya conoces, como el café, el limón o el picante. Con eso podemos decirte si un vino te va a gustar.</p>
              <button type="button" className="mt-4 flex min-h-12 w-full items-center justify-center rounded-md bg-white px-4 py-3 font-semibold text-red-950" onClick={() => navigate('/matchrim')}>Conocer mis gustos · 2 min</button>
            </div></>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-red-900">No tienes un perfil aún</CardTitle>
                <CardDescription>
                  Realiza nuestro test para descubrir tu perfil sensorial único
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => navigate('/matchrim')}
                  className="bg-red-700 hover:bg-red-800"
                >
                  Realizar Test de Perfil
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history">
          {isNative && <div className="mb-8"><TasteStory214 tests={tests214} training={trainingWines} today={learnedProfile} rated={toCount205(rated205)} read={read214} onRetry={() => { setRead214('waiting'); setTaught200(turn => turn + 1); }} level={level214} onOpen={open214}
            canOpen={id => Boolean(ratedZones164.find(row => row.id === id)?.status)} onRate={() => navigate('/', { state: { openSearch191: '' } })} /></div>}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-900">
                <History className="h-5 w-5" />
                {/* 172: on iOS the history kept the old words (Potente, Acidez, Tánico) the rest of the app no longer uses. */}
                {isNative ? 'Tus tests de paladar' : 'Historial de Tests'}
              </CardTitle>
              <CardDescription>
                {isNative ? 'Cada vez que has hecho el test y lo que salió, de 0 (nada) a 5 (mucho).' : 'Revisa todos los tests que has realizado'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {quizHistory.length > 0 ? (
                <div className="space-y-4">
                  {quizHistory.map((result, index) => (
                    <div key={result.id} className="border border-red-200 rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-red-800">
                            {isNative ? 'Test ' : 'Test #'}{quizHistory.length - index}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {new Date(result.created_at).toLocaleDateString('es-ES', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                        {/* 134: on iOS this silently swapped the active profile while the tab stayed on Historial;
                            each entry already shows its five values below. */}
                        {!isNative && <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setCurrentProfile(result)}
                          className="text-red-700 border-red-700 hover:bg-red-50"
                        >
                          Ver Detalles
                        </Button>}
                      </div>
                      <div className={isNative ? 'mt-2 grid grid-cols-[repeat(5,auto)] justify-between gap-1 text-xs' : 'mt-2 grid grid-cols-5 gap-2 text-xs'}>
                        <div className="text-center">
                          <div className="text-red-700 font-medium">{isNative ? 'Cuerpo' : 'Potente'}</div>
                          <div>{result.potente}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-red-700 font-medium">{isNative ? 'Frescura' : 'Acidez'}</div>
                          <div>{result.acidez}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-red-700 font-medium">{isNative ? 'Dulzor' : 'Dulce'}</div>
                          <div>{result.dulce}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-red-700 font-medium">{isNative ? 'Taninos' : 'Tánico'}</div>
                          <div>{result.tanico}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-red-700 font-medium">{isNative ? 'Fruta' : 'Afrutado'}</div>
                          <div>{result.afrutado}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-center py-8">
                  No has realizado ningún test aún
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </main>
    </>
  );
};

const ProfileOwnerBoundary127 = () => {
  const { user, loading } = useAuth();
  return <Profile key={Capacitor.isNativePlatform() ? JSON.stringify([loading, user?.id ?? null]) : undefined} />;
};

export default ProfileOwnerBoundary127;

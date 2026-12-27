export interface WineIdentityLike {
  name: unknown;
  producer?: unknown;
  winery?: unknown;
  vintage?: unknown;
}

export interface UnseenRecommendationSelection<T> {
  recommendations: T[];
  exhausted: boolean;
}

const normalizeIdentityPart = (value: unknown) => String(value ?? '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const normalizedProducer = (wine: WineIdentityLike) => (
  normalizeIdentityPart(wine.producer ?? wine.winery)
);

export const buildCanonicalWineIdentity = (wine: WineIdentityLike) => [
  normalizeIdentityPart(wine.name).replace(/\s+/g, ''),
  normalizedProducer(wine).replace(/\s+/g, ''),
  normalizeIdentityPart(wine.vintage).replace(/\s+/g, ''),
].join('|');

export const isSameWineIdentity = (left: WineIdentityLike, right: WineIdentityLike) => {
  const leftName = normalizeIdentityPart(left.name);
  const rightName = normalizeIdentityPart(right.name);
  if (!leftName || leftName !== rightName) return false;

  const leftProducer = normalizedProducer(left);
  const rightProducer = normalizedProducer(right);
  if (leftProducer && rightProducer && leftProducer !== rightProducer) return false;

  const leftVintage = normalizeIdentityPart(left.vintage);
  const rightVintage = normalizeIdentityPart(right.vintage);
  if (leftVintage && rightVintage && leftVintage !== rightVintage) return false;

  return true;
};

export const selectUnseenWineRecommendations = <T extends WineIdentityLike>(
  candidates: T[],
  savedWines: WineIdentityLike[],
  limit = 3,
): UnseenRecommendationSelection<T> => {
  // 202: two wines are only the same when they have the same name, so each candidate is compared with the saved wines of
  // that name and not with the whole cellar (1,200 wines: the same names were put in plain letters 24,000 times).
  const byName = new Map<string, WineIdentityLike[]>();
  for (const savedWine of savedWines) {
    const name = normalizeIdentityPart(savedWine.name), sameName = byName.get(name);
    if (sameName) sameName.push(savedWine); else byName.set(name, [savedWine]);
  }
  const unseen = candidates.reduce<T[]>((selection, candidate) => {
    const isSaved = (byName.get(normalizeIdentityPart(candidate.name)) ?? []).some((savedWine) => isSameWineIdentity(candidate, savedWine));
    const isDuplicate = selection.some((selected) => isSameWineIdentity(candidate, selected));
    if (!isSaved && !isDuplicate) selection.push(candidate);
    return selection;
  }, []);

  return {
    recommendations: unseen.slice(0, Math.max(0, limit)),
    exhausted: candidates.length > 0 && unseen.length === 0,
  };
};

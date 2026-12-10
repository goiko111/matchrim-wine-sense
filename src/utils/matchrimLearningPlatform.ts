import { Capacitor } from '@capacitor/core';
import type { MatchrimProfileLike } from './matchrimPassport';
import {
  calculateLearnedMatchrimProfile as calculatePureLearnedMatchrimProfile,
  type MatchrimLearningOptions,
  type TrainableWine,
} from './matchrimLearning';

export type { TrainableWine } from './matchrimLearning';

export { NATIVE_MATCHRIM_LEARNING_MODEL } from '../../supabase/functions/_shared/matchrim-profile95';

export const calculateLearnedMatchrimProfile = (
  base: MatchrimProfileLike,
  wines: TrainableWine[],
  options: Omit<MatchrimLearningOptions, 'evidenceStrength'> = {},
) => calculatePureLearnedMatchrimProfile(base, wines, {
  ...options,
  // Native scans fit the profile to the ratings (v4, 132). Since 185 the server learner, used by chat and
  // food pairing, applies the same fit (_shared/matchrim-fit-v4.ts) to native requests.
  evidenceStrength: Capacitor.isNativePlatform() ? 'native-v4' : 'legacy-v1',
});

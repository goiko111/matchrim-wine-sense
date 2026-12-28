import { questions } from '@/data/quizData';
import { isNativeQuizAnswer273 } from '@/utils/nativeQuizCompletion273';
import { readQuiz198 } from '@/utils/privateDraft198';

/** 203: a test left half way is kept for a week (198), and only the test's own cover said so: Home still asked to start it. */
export const halfTest203 = (ownerId: string | null): { question: number; total: number; whole: boolean } | null => {
  const half = readQuiz198(ownerId, questions.map(question => question.id), isNativeQuizAnswer273);
  return half ? { question: half.index + 1, total: questions.length, whole: Object.keys(half.answers).length === questions.length } : null;
};

import { questions } from '../experience-data';
import type { RadarQuestion } from './question-bank';
import { generatedQuestions } from './question-bank';
import { extendedQuestions } from './question-bank-extended';
import { deepQuestions } from './question-bank-v26-deep';
import { v43Questions } from './question-bank-v43';
import { v45Questions } from './question-bank-v45';
import { internationalQuestionsV46 } from './question-bank-international-v46';
import { internationalQuestionsV47 } from './question-bank-international-v47';
import { internationalQuestionsV48 } from './question-bank-international-v48';
import { internationalQuestionsV49 } from './question-bank-international-v49';

/**
 * Fonte única para qualquer fluxo de prática do RADAR.
 * A ordem preserva a precedência histórica; IDs repetidos mantêm a última
 * definição, como acontecia no agregador anterior de App.tsx.
 */
export const ALL_QUESTIONS: RadarQuestion[] = Array.from(new Map([
  ...questions,
  ...generatedQuestions,
  ...extendedQuestions,
  ...deepQuestions,
  ...v43Questions,
  ...v45Questions,
  ...internationalQuestionsV46,
  ...internationalQuestionsV47,
  ...internationalQuestionsV48,
  ...internationalQuestionsV49
].map(question => {
  const normalized = { ...question, origin: (question as Partial<RadarQuestion>).origin ?? 'original' };
  return [normalized.id, normalized];
})).values()) as RadarQuestion[];

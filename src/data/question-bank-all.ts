import { questions } from '../experience-data.ts';
import type { RadarQuestion } from './question-bank.ts';
import { generatedQuestions } from './question-bank.ts';
import { extendedQuestions } from './question-bank-extended.ts';
import { deepQuestions } from './question-bank-v26-deep.ts';
import { v43Questions } from './question-bank-v43.ts';
import { v45Questions } from './question-bank-v45.ts';
import { internationalQuestionsV46 } from './question-bank-international-v46.ts';
import { internationalQuestionsV47 } from './question-bank-international-v47.ts';
import { internationalQuestionsV48 } from './question-bank-international-v48.ts';
import { internationalQuestionsV49 } from './question-bank-international-v49.ts';
import { internationalQuestionsV50 } from './question-bank-international-v50.ts';
import { internationalQuestionsV51 } from './question-bank-international-v51.ts';
import { internationalQuestionsV52 } from './question-bank-international-v52.ts';
import { internationalQuestionsV53 } from './question-bank-international-v53.ts';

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
  ...internationalQuestionsV49,
  ...internationalQuestionsV50,
  ...internationalQuestionsV51,
  ...internationalQuestionsV52,
  ...internationalQuestionsV53
].map(question => {
  const normalized = { ...question, origin: (question as Partial<RadarQuestion>).origin ?? 'original' };
  return [normalized.id, normalized];
})).values()) as RadarQuestion[];

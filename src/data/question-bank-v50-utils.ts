import type { RadarQuestion } from './question-bank.ts';

export type V50QuestionSpec = [
  string, RadarQuestion['subject'], string, string, string, string[], number, string,
  NonNullable<RadarQuestion['difficulty']>, string, string, string
];

export function makeV50Set(prefix: string, specs: V50QuestionSpec[], sourceBasis: string): RadarQuestion[] {
  return specs.map((s, index) => {
    const [contentId, subject, topic, subtopic, prompt, options, answer, explanation, difficulty, skill, commonError, reviewHint] = s;
    return {
      id: 'int-v50-' + prefix + '-' + (index + 1),
      subject, topic, subtopic, prompt, options, answer, explanation, difficulty,
      origin: 'autoral/similar',
      source: 'Questão original do RADAR EEAR, elaborada para praticar competências do programa CFS 2/2027. Não é questão oficial da FAB/EEAR e não reproduz item de plataforma externa.',
      sourceBasis, skill, commonError,
      whyWrong: 'Os distratores representam erros plausíveis de leitura, regra, procedimento, sinal, unidade ou domínio. A explicação indica a condição decisiva para validar a alternativa correta.',
      reviewHint, contentId
    };
  });
}

import type { RadarQuestion } from './question-bank';

export type V49QuestionSpec = [
  string, RadarQuestion['subject'], string, string, string, string[], number, string,
  NonNullable<RadarQuestion['difficulty']>, string, string, string, string?
];

const sources: Record<string, { author: string; title: string; url: string; basis: string }> = {
  'numbas-average': {
    author: 'Julie Crowley', title: 'Averages (frequency table)',
    url: 'https://numbas.mathcentre.ac.uk/question/12444/averages-frequency-table/',
    basis: 'Adaptada e traduzida de “Averages (frequency table)”, de Julie Crowley, publicada no Numbas sob CC BY 4.0. Valores, formulação e contexto foram alterados. Atribuição: Julie Crowley, Numbas, CC BY 4.0.'
  },
  'numbas-vectors': {
    author: 'Julie Crowley', title: 'Angle between two vectors',
    url: 'https://numbas.mathcentre.ac.uk/question/2964/angle-between-two-vectors/',
    basis: 'Adaptada e traduzida de “Angle between two vectors”, de Julie Crowley (a página registra cópia de questão anterior de Tore Gaupseth), publicada no Numbas sob CC BY 4.0. Vetores, valores e formulação foram alterados. Atribuição: Julie Crowley; origem indicada na página: Tore Gaupseth; Numbas, CC BY 4.0.'
  },
  'numbas-expansion': {
    author: 'Sanka Balasuriya', title: 'Expanding a linear factor',
    url: 'https://numbas.mathcentre.ac.uk/question/13125/expanding-a-linear-factor/',
    basis: 'Adaptada e traduzida de “Expanding a linear factor”, de Sanka Balasuriya, publicada no Numbas sob CC BY 4.0. Binômio e alternativas foram alterados. Atribuição: Sanka Balasuriya, Numbas, CC BY 4.0.'
  },
  'numbas-aer': {
    author: 'Julie Crowley', title: 'AER',
    url: 'https://numbas.mathcentre.ac.uk/question/13299/aer/',
    basis: 'Adaptada e traduzida de “AER”, de Julie Crowley (a página registra cópia de questão de Catherine Palmer), publicada no Numbas sob CC BY 4.0. Taxa mensal e formulação foram alteradas. Atribuição: Julie Crowley; origem indicada na página: Catherine Palmer; Numbas, CC BY 4.0.'
  },
  'numbas-apr': {
    author: 'Julie Crowley', title: 'APR',
    url: 'https://numbas.mathcentre.ac.uk/question/13300/apr/',
    basis: 'Adaptada e traduzida de “APR”, de Julie Crowley, publicada no Numbas sob CC BY 4.0. Taxa e formulação foram alteradas. Atribuição: Julie Crowley, Numbas, CC BY 4.0.'
  }
};

export function makeV49Set(prefix: string, specs: V49QuestionSpec[]): RadarQuestion[] {
  return specs.map((s, index) => {
    const [contentId, subject, topic, subtopic, prompt, options, answer, explanation, difficulty, skill, commonError, reviewHint, sourceKey] = s;
    const src = sourceKey ? sources[sourceKey] : undefined;
    return {
      id: 'int-v49-' + prefix + '-' + (index + 1),
      subject, topic, subtopic, prompt, options, answer, explanation, difficulty,
      origin: src ? 'curated' as const : 'autoral/similar' as const,
      source: src
        ? 'Questão adaptada e traduzida de “' + src.title + '”, de ' + src.author + ', Numbas, CC BY 4.0 (' + src.url + '). Dados e formulação foram alterados. Não é questão oficial da EEAR.'
        : 'Questão original do RADAR EEAR, redigida com base no programa do CFS 2/2027 e em fontes pedagógicas abertas consultadas como referência; enunciado, dados, alternativas e resolução são próprios. Não é questão oficial da EEAR.',
      sourceUrl: src?.url,
      sourceBasis: src ? src.basis : 'Elaboração autoral RADAR EEAR. Pesquisa de escopo e nível em materiais didáticos abertos e no programa oficial; não houve cópia nem adaptação de enunciado protegido. Fontes e links externos estão documentados no relatório V49.',
      skill, commonError,
      whyWrong: 'As alternativas incorretas representam erros plausíveis de interpretação, procedimento, sinal, unidade, domínio ou regra gramatical. A explicação identifica a condição decisiva para a resposta correta.',
      reviewHint, contentId
    };
  });
}

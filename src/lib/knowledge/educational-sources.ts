// @ts-nocheck
// Catálogo de referências externas adaptado do repositório Nosso-tempo.
/*
 * Trilhas externas curadas para aprofundamento.
 * O catálogo guarda apenas metadados e links; não redistribui o conteúdo das fontes.
 */
const SOURCES = Object.freeze([
  {
    id: 'khan:brasil',
    name: 'Khan Academy Brasil',
    url: 'https://pt.khanacademy.org/brasil',
    subjects: ['matemática', 'ciências', 'português', 'computação', 'economia'],
    terms: ['matematica', 'matemática', 'algebra', 'geometria', 'probabilidade', 'ciencias', 'ciências', 'biologia', 'fisica', 'física', 'quimica', 'química', 'portugues', 'português', 'programacao', 'programação'],
    access: 'gratuito',
    provenance: 'Site e termos oficiais da Khan Academy; revisão em 2026-12-11.',
    note: 'Usar apenas como link externo. Não raspar, copiar, incorporar exercícios ou utilizar conteúdo/dados da plataforma para treinar, testar ou melhorar sistemas de IA sem autorização. Os termos também restringem usos comerciais; publicidade pode caracterizar finalidade comercial.'
  },
  {
    id: 'khan:matematica',
    name: 'Khan Academy · Matemática',
    url: 'https://pt.khanacademy.org/math',
    subjects: ['matemática', 'educação financeira', 'estatística'],
    terms: ['matematica', 'matemática', 'fracoes', 'frações', 'equacao', 'equação', 'funcoes', 'funções', 'trigonometria', 'estatistica', 'estatística', 'probabilidade', 'pre-calculo', 'pre cálculo'],
    access: 'gratuito',
    provenance: 'Página oficial de Matemática da Khan Academy; revisão em 2026-12-11.',
    note: 'A página organiza cursos por ano e tema. No RADAR, manter somente o link para a plataforma: não reproduzir vídeos, textos ou exercícios, nem enviar seu conteúdo a sistemas de IA. Verificar autorização específica antes de qualquer uso comercial ou incorporação.'
  },
  {
    id: 'sed-sc:ensino-medio',
    name: 'Secretaria de Estado da Educação de Santa Catarina · Recursos Digitais de Aprendizagem',
    url: 'https://www.sed.sc.gov.br/programas-e-projetos/recursos-digitais-de-aprendizagem-ensino-medio/',
    subjects: ['ensino médio', 'língua portuguesa', 'redação', 'inglês', 'artes', 'matemática', 'ciências humanas', 'ciências da natureza'],
    terms: ['ensino medio', 'ensino médio', 'enem', 'redacao', 'redação', 'literatura', 'ingles', 'inglês', 'artes', 'geografia', 'historia', 'história', 'sociologia', 'filosofia'],
    access: 'gratuito na internet',
    provenance: 'Portal oficial da Secretaria de Estado da Educação de SC; consultado em 2026-11-28.',
    note: 'É um catálogo de plataformas e objetos de aprendizagem; cada recurso deve ser conferido na página original.'
  },
  {
    id: 'rea:bahia',
    name: 'Iniciativa Educação Aberta · Recursos Educacionais Abertos',
    url: 'https://ambiente.educacao.ba.gov.br/conteudos/7950',
    subjects: ['recursos educacionais abertos', 'ciências', 'matemática', 'humanas', 'linguagens'],
    terms: ['recurso educacional aberto', 'recursos educacionais abertos', 'rea', 'licenca', 'licença', 'conteudo aberto', 'conteúdo aberto'],
    access: 'catálogo público; licença deve ser conferida item a item',
    provenance: 'Página do ambiente educacional da Secretaria da Educação da Bahia; referência localizada em 2026-11-28.',
    note: 'A abertura do recurso não autoriza automaticamente copiar ou redistribuir qualquer material; a licença do item precisa ser verificada.'
  },
  {
    id: 'pluralism:islam',
    name: 'Harvard Pluralism Project · Islã',
    url: 'https://pluralism.org/five-pillars-islam',
    subjects: ['islã', 'islamismo', 'cinco pilares', 'shahada', 'salat', 'zakat', 'ramadã', 'hajj'],
    terms: ['isla', 'islã', 'islam', 'islamismo', 'muculmano', 'muçulmano', 'cinco pilares', 'shahada', 'salat', 'zakat', 'sawm', 'ramadan', 'ramadã', 'hajj'],
    access: 'consulta pública; referência educacional',
    provenance: 'Harvard University · The Pluralism Project; página de referência consultada em 2026-12-10.',
    note: 'Visão introdutória dos cinco pilares. O RADAR usa explicações autorais e aponta para a fonte; não replica o texto da página.'
  },
  {
    id: 'quranenc:api',
    name: 'QuranEnc · documentação oficial da API',
    url: 'https://quranenc.com/en/home/api/terms',
    subjects: ['Alcorão', 'Quran', 'traduções do Alcorão', 'texto árabe'],
    terms: ['alcorão', 'corao', 'quran', 'sura', 'surata', 'aya', 'ayat', 'tradução do alcorão', 'traducao do alcorão', 'isla', 'islã', 'islam'],
    access: 'API pública sem autenticação; licença da tradução deve ser conferida individualmente',
    provenance: 'Documentação oficial QuranEnc; consultada em 2026-12-10.',
    note: 'A documentação lista traduções disponíveis, inclusive uma opção em português. Antes de armazenar ou redistribuir qualquer tradução, verificar as condições específicas daquela edição.'
  },
  {
    id: 'thechosen:official',
    name: 'The Chosen · catálogo oficial de episódios',
    url: 'https://watch.thechosen.tv/',
    subjects: ['The Chosen', 'episódios', 'temporadas', 'dramatização bíblica'],
    terms: ['the chosen', 'chosen', 'jesus', 'episodio', 'episódio', 'temporada', 'serie', 'série', 'personagens'],
    access: 'consulta pública ao catálogo oficial; episódios e diálogos protegidos',
    provenance: 'Site oficial The Chosen; consultado em 2026-12-10.',
    note: 'Usar para conferir títulos, temporadas e disponibilidade. Não copiar roteiros, legendas ou diálogos; separar sempre a dramatização do texto bíblico.'
  },
  {
    id: 'eear:cfs2-2027:official',
    name: 'EEAR/FAB · portal oficial do CFS 2/2027',
    url: 'https://ingresso.eear.fab.mil.br/SOO/home/processa_home.php?pagina=1&sigla_conc=CFS+2+2027',
    subjects: ['EEAR', 'CFS 2/2027', 'Português', 'Inglês', 'Matemática', 'Física', 'gabaritos oficiais', 'fichas de questionamento'],
    terms: ['eear', 'cfs 2 2027', 'gabarito oficial', 'ficha de questionamento', 'prova codigo 61', 'prova codigo 88', 'anexo iv'],
    access: 'consulta pública ao portal oficial',
    provenance: 'Portal oficial de ingresso EEAR/FAB; verificação em 2026-12-11. A página listava, em 2026-12-10, gabaritos oficiais para códigos 61, 63, 65, 80, 84 e 88 e análises das fichas de questionamento das quatro disciplinas.',
    note: 'Fonte primária para conferir editais, provas, gabaritos finais, análises das fichas e retificações. O RADAR direciona o estudante ao portal; não presume autorização para republicar provas ou questões integrais.'
  },
  {
    id: 'eear:cfs2-2027:code61-provisional',
    name: 'EEAR/FAB · prova e gabarito provisório CFS 2/2027 — código 61',
    url: 'https://ingresso.eear.fab.mil.br/SOO/escolaridade/CFS%202%202027/prova_cfs%202%202027_cod_61_24%2011%202026%2009%2021%2025.pdf?concurso=CFS+2+2027',
    subjects: ['EEAR', 'CFS 2/2027', 'código 61', 'prova oficial', 'gabarito provisório'],
    terms: ['codigo 61', 'caderno codigo 61', 'prova eear codigo 61'],
    access: 'PDF oficial disponibilizado para consulta',
    provenance: 'Documento oficial EEAR/FAB publicado em 2026-11-24; link conferido em 2026-12-11.',
    note: 'Link direto para consulta da prova e do gabarito provisório. Para decisões finais, confira o gabarito oficial mais recente no portal do concurso.'
  },
  {
    id: 'eear:cfs2-2027:code88-provisional',
    name: 'EEAR/FAB · prova e gabarito provisório CFS 2/2027 — código 88',
    url: 'https://ingresso.eear.fab.mil.br/SOO/escolaridade/CFS%202%202027/prova_cfs%202%202027_cod_88_24%2011%202026%2009%2022%2048.pdf?concurso=CFS+2+2027',
    subjects: ['EEAR', 'CFS 2/2027', 'código 88', 'BCT', 'prova oficial', 'gabarito provisório'],
    terms: ['codigo 88', 'caderno codigo 88', 'prova eear codigo 88'],
    access: 'PDF oficial disponibilizado para consulta',
    provenance: 'Documento oficial EEAR/FAB publicado em 2026-11-24; link conferido em 2026-12-11.',
    note: 'Link direto para consulta da prova e do gabarito provisório. Para decisões finais, confira o gabarito oficial mais recente no portal do concurso.'
  },
  {
    id: 'openstax:exercises',
    name: 'OpenStax · Exercises e direitos por questão',
    url: 'https://exercises.openstax.org/copyright',
    subjects: ['Física', 'Matemática', 'exercícios', 'recursos educacionais abertos'],
    terms: ['openstax', 'openstax exercises', 'physics exercises', 'mathematics exercises'],
    access: 'consulta pública; licença de cada exercício deve ser verificada individualmente',
    provenance: 'Página oficial de direitos do OpenStax Exercises; revisão em 2026-12-11.',
    note: 'A página alerta que os itens podem ter condições diferentes. Os livros OpenStax são em geral CC BY-NC-SA; isso não autoriza presumir uso comercial em site com anúncios. O RADAR mantém link externo e cria itens próprios até validar licença por exercício.'
  },
  {
    id: 'numbas:mathcentre',
    name: 'Numbas / mathcentre · banco de questões',
    url: 'https://numbas.mathcentre.ac.uk/',
    subjects: ['Matemática', 'questões interativas', 'banco de exercícios'],
    terms: ['numbas', 'mathcentre', 'mathematical questions', 'interactive maths'],
    access: 'questões públicas; licença definida por recurso',
    provenance: 'Banco público Numbas e documentação oficial de licenciamento; revisão em 2026-12-11.',
    note: 'A licença é definida por recurso/questão. Reutilize apenas itens individualmente identificados como compatíveis com a finalidade, por exemplo CC BY com atribuição; não trate o catálogo inteiro como se tivesse uma licença uniforme.'
  },
  {
    id: 'oer:commons:catalog',
    name: 'OER Commons · catálogo de recursos educacionais abertos',
    url: 'https://www.oercommons.org/',
    subjects: ['recursos educacionais abertos', 'Matemática', 'Física', 'Língua Portuguesa', 'Inglês'],
    terms: ['oer commons', 'oer', 'open educational resources', 'recursos educacionais abertos'],
    access: 'catálogo público; termos e licença variam por recurso',
    provenance: 'Portal OER Commons; revisão em 2026-12-11.',
    note: 'Use para descobrir recursos, mas confira autoria, licença, versão e permissões na ficha de cada item antes de copiar, adaptar ou republicar.'
  },
]);

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function listEducationalSources() {
  return SOURCES.map(source => ({ ...source, subjects: [...source.subjects], terms: [...source.terms] }));
}

export function findEducationalSources(query, limit = 3) {
  const text = normalize(query);
  if (text.length < 3) return [];
  const matches = SOURCES.map(source => {
    const score = source.terms.reduce((total, term) => {
      const normalized = normalize(term);
      return total + (normalized && (` ${text} `).includes(` ${normalized} `) ? 1 : 0);
    }, 0);
    return { source, score };
  }).filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score || a.source.id.localeCompare(b.source.id));
  return matches.slice(0, Math.max(1, Math.min(5, Number(limit) || 3))).map(item => ({ ...item.source, matchScore: item.score }));
}

export function makeSourceTrailMaterial(query) {
  const sources = findEducationalSources(query, 3);
  if (!sources.length) return null;
  const topic = String(query || '').trim().slice(0, 120);
  return {
    intent: 'research',
    title: `Trilhas externas para estudar: ${topic}`,
    summary: `Não encontrei uma explicação local suficiente sobre “${topic}”. Separei trilhas públicas para você aprofundar o tema e conferir o conteúdo diretamente na fonte.`,
    example: '',
    detail: sources.map((source, index) => `${index + 1}. ${source.name}: ${source.note} ${source.provenance}`).join('\n\n'),
    diagram: { type: 'outline', title: 'Como usar as trilhas', nodes: [
      { label: 'Tema', detail: topic },
      { label: 'Escolha uma trilha', detail: sources.map(source => source.name).join(' · ') },
      { label: 'Confira a fonte', detail: 'Leia o material original e observe a licença indicada na própria página.' },
    ]},
    source: sources.map(source => source.name).join(' · '),
    sourceUrl: sources[0].url,
    topicIds: sources.map(source => source.id),
    relatedTopics: sources.flatMap(source => source.subjects).slice(0, 6),
    externalSources: sources.map(source => ({ id: source.id, name: source.name, url: source.url, provenance: source.provenance })),
  };
}

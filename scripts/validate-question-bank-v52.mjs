import assert from 'node:assert/strict';
import { internationalQuestionsV46 } from '../src/data/question-bank-international-v46.ts';
import { internationalQuestionsV47 } from '../src/data/question-bank-international-v47.ts';
import { internationalQuestionsV48 } from '../src/data/question-bank-international-v48.ts';
import { internationalQuestionsV49 } from '../src/data/question-bank-international-v49.ts';
import { internationalQuestionsV50 } from '../src/data/question-bank-international-v50.ts';
import { internationalQuestionsV51 } from '../src/data/question-bank-international-v51.ts';
import { internationalQuestionsV52 } from '../src/data/question-bank-international-v52.ts';
import { ALL_QUESTIONS } from '../src/data/question-bank-all.ts';
import { contentGuidesV45 } from '../src/data/content-guides-v45.ts';

const questions = internationalQuestionsV52;
assert.equal(questions.length, 56, 'V52 deve conter 56 questões.');
assert.equal(new Set(questions.map(q => q.id)).size, 56, 'IDs V52 devem ser únicos.');
assert.equal(new Set(ALL_QUESTIONS.map(q => q.id)).size, ALL_QUESTIONS.length, 'o banco unificado não pode conter IDs repetidos.');

const guides = new Map(contentGuidesV45.map(guide => [guide.id, guide]));
const previous = [
  ...internationalQuestionsV46,
  ...internationalQuestionsV47,
  ...internationalQuestionsV48,
  ...internationalQuestionsV49,
  ...internationalQuestionsV50,
  ...internationalQuestionsV51
];
const normalise = value => String(value || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/\s+/g, ' ')
  .trim();
const previousSubtopics = new Set(previous.map(q => normalise(q.subtopic)));
const previousPrompts = new Set(previous.map(q => normalise(q.prompt)));
const seenSubtopics = new Set();
const seenPrompts = new Set();
const moduleCounts = new Map();
const moduleLevels = new Map();
const subjectCounts = new Map();

for (const q of questions) {
  assert.ok(q.id.startsWith('int-v52-'), 'Namespace V52 inválido: ' + q.id);
  assert.ok(guides.has(q.contentId), 'Questão sem guia válido: ' + q.id);
  assert.equal(q.options.length, 4, 'Quatro alternativas obrigatórias: ' + q.id);
  assert.equal(new Set(q.options).size, 4, 'Alternativas duplicadas: ' + q.id);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, 'Gabarito inválido: ' + q.id);
  assert.ok(q.prompt.trim().length >= 45, 'Enunciado curto: ' + q.id);
  assert.ok(q.explanation.trim().length >= 55, 'Resolução curta: ' + q.id);
  assert.ok(q.skill && q.commonError && q.whyWrong && q.reviewHint, 'Metadados pedagógicos ausentes: ' + q.id);
  assert.ok(['intermediária', 'avançada'].includes(q.difficulty), 'Nível não permitido: ' + q.id);
  assert.equal(q.origin, 'autoral/similar', 'V52 deve permanecer claramente autoral/similar: ' + q.id);
  assert.match(q.source, /Não é questão oficial/);
  assert.ok(q.sourceBasis && q.sourceBasis.length > 80, 'Base editorial ausente: ' + q.id);

  const subtopic = normalise(q.subtopic);
  const prompt = normalise(q.prompt);
  assert.ok(!seenSubtopics.has(subtopic), 'Subassunto repetido na V52: ' + q.id);
  assert.ok(!previousSubtopics.has(subtopic), 'Subassunto já usado em versões anteriores: ' + q.id);
  assert.ok(!seenPrompts.has(prompt), 'Enunciado duplicado na V52: ' + q.id);
  assert.ok(!previousPrompts.has(prompt), 'Enunciado já usado em versões anteriores: ' + q.id);
  seenSubtopics.add(subtopic);
  seenPrompts.add(prompt);

  moduleCounts.set(q.contentId, (moduleCounts.get(q.contentId) || 0) + 1);
  if (!moduleLevels.has(q.contentId)) moduleLevels.set(q.contentId, new Set());
  moduleLevels.get(q.contentId).add(q.difficulty);
  subjectCounts.set(q.subject, (subjectCounts.get(q.subject) || 0) + 1);
}

assert.equal(guides.size, 28, 'A matriz editorial deve conter 28 guias.');
for (const guide of contentGuidesV45) {
  assert.equal(moduleCounts.get(guide.id), 2, 'Cada guia precisa de duas novas questões: ' + guide.id);
  assert.deepEqual([...moduleLevels.get(guide.id)].sort(), ['avançada', 'intermediária'], 'Cada guia precisa de um item de cada nível: ' + guide.id);
}
for (const subject of ['Português', 'Inglês', 'Matemática', 'Física']) {
  assert.equal(subjectCounts.get(subject), 14, 'V52 deve distribuir 14 questões em ' + subject);
}

const expectedAnswers = new Map([
  ['pressuposição acionada por voltar a', 'já publicava boletins semanais antes da pausa.'],
  ['distinção entre dado verificável e avaliação', 'A redução de 50 para 42 minutos é um dado quantificável; “insuficiente” expressa avaliação da coordenação.'],
  ['plural de substantivo composto verbo mais substantivo', 'guarda-chuvas'],
  ['flexão de adjetivo composto de cor', 'azul-escuras'],
  ['vocativo e isolamento por vírgula', 'vocativo, pois nomeia os interlocutores a quem se dirige a ordem.'],
  ['aposto explicativo de identificação', 'aposto explicativo que esclarece o referente “a aeronave”.'],
  ['concordância verbal com porcentagem e núcleo plural', 'foram'],
  ['concordância de obrigado com o enunciador', 'obrigada'],
  ['regência do verbo preferir em comparação', 'A candidata prefere revisar a improvisar.'],
  ['regência de simpatizar com', 'com'],
  ['catacrese em denominação convencional', 'catacrese.'],
  ['paronomásia por aproximação sonora', 'paronomásia.'],
  ['acentuação de hiato com i ou u tônico', 'baú, saída, país.'],
  ['uso de parônimos ratificar e retificar', 'retificar / ratificar'],
  ['logical scope of not every in a passage', 'At least one trainee did not complete the optional workshop.'],
  ['distinguishing reported evidence from author recommendation', 'The small trial showed fewer interruptions, but the authors call for broader evaluation.'],
  ['transitive and intransitive uses of raise and rise', 'raised / rose'],
  ['borrow and lend from opposite viewpoints', 'lend / borrow'],
  ['past perfect continuous for duration before a past event', 'had been inspecting'],
  ['future continuous at a specified future time', 'will be inspecting'],
  ['substitution with one and ones', 'one'],
  ['singular agreement with indefinite pronouns ending in body', 'Everybody has submitted the form assigned to them.'],
  ['be supposed to for expected procedure', 'are supposed to be'],
  ['had better for strong advice and warning', 'had better'],
  ['as soon as for immediate sequence', 'As soon as'],
  ['so as to introducing purpose with infinitive', 'so as to'],
  ['reporting verbs say and tell with object patterns', 'told'],
  ['reporting verb offer followed by a to infinitive', 'The technician offered to replace the filter for the customer.'],
  ['product of complex numbers in algebraic form', '8 − i'],
  ['inverse of a two by two matrix', '[[3,−1],[−5,2]]'],
  ['midpoint of a segment in the Cartesian plane', '(2, 2)'],
  ['equation of a line through two distinct points', 'y = 2x'],
  ['Thales theorem with parallel transversals', '15 cm'],
  ['area of a trapezoid from parallel bases and height', '84 cm²'],
  ['vertex and maximum of a quadratic function', '9'],
  ['exponential growth from a constant percentage rate', '242'],
  ['volume of a triangular prism', '120 cm³'],
  ['total surface area of a regular tetrahedron', '9√3 cm²'],
  ['expected value of a discrete random variable', '1.4'],
  ['coefficient of variation for relative dispersion', '10%'],
  ['period and amplitude of a transformed sine function', 'Amplitude 3 and period π.'],
  ['maximum and minimum of a shifted cosine function', 'Minimum −2 and maximum 6.'],
  ['oblique projectile maximum height', '20 m'],
  ['relative velocity with perpendicular motion directions', '130 km/h'],
  ['normal force in an upward accelerating elevator', '720 N'],
  ['Newton third law action reaction on different bodies', '80 N in the opposite direction.'],
  ['electric potential of a point charge', '6×10⁴ V'],
  ['energy stored in a capacitor', '0.10 J'],
  ['mechanical energy conservation on a frictionless slope', '10 m/s'],
  ['zero work by centripetal force in uniform circular motion', 'Zero.'],
  ['U tube manometer with two fluid columns', '−2,000 Pa'],
  ['communicating vessels with the same liquid', 'settle at the same height.'],
  ['Carnot engine efficiency from reservoir temperatures', '50%'],
  ['work by an ideal gas in an isothermal expansion', 'Its internal energy remains constant, and the gas absorbs heat equal to the work it performs.'],
  ['beat frequency from two close sound frequencies', '4 Hz'],
  ['critical angle for total internal reflection', '41.8°']
]);
for (const [subtopic, expected] of expectedAnswers) {
  const q = questions.find(item => item.subtopic === subtopic);
  assert.ok(q, 'Questão de controle ausente: ' + subtopic);
  assert.equal(q.options[q.answer], expected, 'Gabarito de controle a revisar: ' + subtopic);
}

console.log('V52 question bank: PASS · 56 itens autorais · 28 módulos · 1 intermediária + 1 avançada por módulo · 14 por disciplina · sem subassuntos/enunciados repetidos das V46–V51 · 56 respostas de controle');

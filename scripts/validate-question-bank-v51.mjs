import assert from 'node:assert/strict';
import { internationalQuestionsV46 } from '../src/data/question-bank-international-v46.ts';
import { internationalQuestionsV47 } from '../src/data/question-bank-international-v47.ts';
import { internationalQuestionsV48 } from '../src/data/question-bank-international-v48.ts';
import { internationalQuestionsV49 } from '../src/data/question-bank-international-v49.ts';
import { internationalQuestionsV50 } from '../src/data/question-bank-international-v50.ts';
import { internationalQuestionsV51 } from '../src/data/question-bank-international-v51.ts';
import { ALL_QUESTIONS } from '../src/data/question-bank-all.ts';
import { contentGuidesV45 } from '../src/data/content-guides-v45.ts';

const questions = internationalQuestionsV51;
assert.equal(questions.length, 56, 'V51 deve conter 56 questões.');
assert.equal(new Set(questions.map(q => q.id)).size, 56, 'IDs V51 devem ser únicos.');
assert.equal(new Set(ALL_QUESTIONS.map(q => q.id)).size, ALL_QUESTIONS.length, 'o banco unificado não pode conter IDs repetidos.');

const guides = new Map(contentGuidesV45.map(guide => [guide.id, guide]));
const previous = [
  ...internationalQuestionsV46,
  ...internationalQuestionsV47,
  ...internationalQuestionsV48,
  ...internationalQuestionsV49,
  ...internationalQuestionsV50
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
  assert.ok(q.id.startsWith('int-v51-'), 'Namespace V51 inválido: ' + q.id);
  assert.ok(guides.has(q.contentId), 'Questão sem guia válido: ' + q.id);
  assert.equal(q.options.length, 4, 'Quatro alternativas obrigatórias: ' + q.id);
  assert.equal(new Set(q.options).size, 4, 'Alternativas duplicadas: ' + q.id);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, 'Gabarito inválido: ' + q.id);
  assert.ok(q.prompt.trim().length >= 45, 'Enunciado curto: ' + q.id);
  assert.ok(q.explanation.trim().length >= 55, 'Resolução curta: ' + q.id);
  assert.ok(q.skill && q.commonError && q.whyWrong && q.reviewHint, 'Metadados pedagógicos ausentes: ' + q.id);
  assert.ok(['intermediária', 'avançada'].includes(q.difficulty), 'Nível não permitido: ' + q.id);
  assert.equal(q.origin, 'autoral/similar', 'V51 deve permanecer claramente autoral/similar: ' + q.id);
  assert.match(q.source, /Não é questão oficial/);
  assert.ok(q.sourceBasis && q.sourceBasis.length > 80, 'Base editorial ausente: ' + q.id);

  const subtopic = normalise(q.subtopic);
  const prompt = normalise(q.prompt);
  assert.ok(!seenSubtopics.has(subtopic), 'Subassunto repetido na V51: ' + q.id);
  assert.ok(!previousSubtopics.has(subtopic), 'Subassunto já usado em versões anteriores: ' + q.id);
  assert.ok(!seenPrompts.has(prompt), 'Enunciado duplicado na V51: ' + q.id);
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
  assert.equal(subjectCounts.get(subject), 14, 'V51 deve distribuir 14 questões em ' + subject);
}

const expectedAnswers = new Map([
  ['comparação de taxas em texto com dados', 'O setor B apresenta metade da taxa de falhas do setor A por 100 horas de operação, apesar de registrar mais falhas no total.'],
  ['derivação imprópria por substantivação', 'derivação imprópria, pois uma forma verbal passa a exercer função nominal sem alteração formal'],
  ['partícula se como índice de indeterminação e pronome apassivador', 'pronome apassivador e índice de indeterminação do sujeito'],
  ['distinção entre acerca de a cerca de e há cerca de', 'acerca / a cerca de / há cerca de'],
  ['normalised failure rates in a technical report', 'Unit B had half the failure rate per 100 operating hours, despite recording more failures in total.'],
  ['logical force of only in an operational instruction', 'Any component sent for a second inspection had passed the initial screening.'],
  ['need not have versus did not need to', "The technician needn't have printed the manual."],
  ['remainder theorem by evaluation', '1'],
  ['factor theorem with an unknown coefficient', '3'],
  ['distance from a point to a line', '8/5'],
  ['area of a circular sector from its central angle', '12π cm²'],
  ['permutations for assigning two different roles', '20'],
  ['acceleration of an ideal Atwood machine', '2 m/s²'],
  ['tension in an ideal Atwood machine', '24 N'],
  ['resistance from resistivity and wire dimensions', '0.034 Ω'],
  ['voltage and power in a series resistor', '2 A and 24 W'],
  ['force on a submerged flat surface from gauge pressure', '10,000 N'],
  ['Torricelli efflux speed from a liquid tank', '6 m/s'],
  ['combined gas law for a two-state process', '2.0 L'],
  ['Snell law for refraction from air into glass', '19.5°'],
  ['concave mirror equation and magnification', '30 cm in front; −0.5']
]);
for (const [subtopic, expected] of expectedAnswers) {
  const q = questions.find(item => item.subtopic === subtopic);
  assert.ok(q, 'Questão de controle ausente: ' + subtopic);
  assert.equal(q.options[q.answer], expected, 'Gabarito de controle a revisar: ' + subtopic);
}

console.log('V51 question bank: PASS · 56 itens autorais · 28 módulos · 1 intermediária + 1 avançada por módulo · 14 por disciplina · subassuntos sem repetição literal das V46–V50');

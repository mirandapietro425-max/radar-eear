import assert from 'node:assert/strict';
import { internationalQuestionsV50 } from '../src/data/question-bank-international-v50.ts';
import { ALL_QUESTIONS } from '../src/data/question-bank-all.ts';
import { contentGuidesV45 } from '../src/data/content-guides-v45.ts';

assert.equal(internationalQuestionsV50.length, 56, 'V50 deve conter 56 questões.');
assert.equal(new Set(internationalQuestionsV50.map(q => q.id)).size, 56, 'IDs V50 devem ser únicos.');
assert.equal(new Set(ALL_QUESTIONS.map(q => q.id)).size, ALL_QUESTIONS.length, 'o banco unificado não pode ter IDs repetidos.');

const guideIds = new Set(contentGuidesV45.map(guide => guide.id));
const counts = new Map();
const levels = new Map();
const prompts = new Set();

for (const q of internationalQuestionsV50) {
  assert.ok(q.id.startsWith('int-v50-'), 'Namespace V50 inválido: ' + q.id);
  assert.ok(guideIds.has(q.contentId), 'Questão sem guia válido: ' + q.id);
  assert.equal(q.options.length, 4, 'Quatro alternativas obrigatórias: ' + q.id);
  assert.equal(new Set(q.options).size, 4, 'Alternativas duplicadas: ' + q.id);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, 'Gabarito inválido: ' + q.id);
  assert.ok(q.prompt.trim().length >= 45, 'Enunciado curto: ' + q.id);
  assert.ok(q.explanation.trim().length >= 55, 'Resolução curta: ' + q.id);
  assert.ok(q.skill && q.commonError && q.whyWrong && q.reviewHint, 'Metadados pedagógicos ausentes: ' + q.id);
  assert.ok(['intermediária', 'avançada'].includes(q.difficulty), 'Nível não permitido: ' + q.id);
  assert.equal(q.origin, 'autoral/similar', 'V50 deve permanecer claramente autoral/similar: ' + q.id);
  assert.match(q.source, /Não é questão oficial/);
  assert.ok(q.sourceBasis && q.sourceBasis.length > 80, 'Base de pesquisa/proveniência ausente: ' + q.id);

  const normalized = q.prompt.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/\\s+/g, ' ').trim();
  assert.ok(!prompts.has(normalized), 'Enunciado duplicado na V50: ' + q.id);
  prompts.add(normalized);
  counts.set(q.contentId, (counts.get(q.contentId) || 0) + 1);
  if (!levels.has(q.contentId)) levels.set(q.contentId, new Set());
  levels.get(q.contentId).add(q.difficulty);
}

assert.equal(guideIds.size, 28, 'O conjunto de guias deve ter 28 módulos.');
for (const guide of contentGuidesV45) {
  assert.equal(counts.get(guide.id), 2, 'Cada guia precisa de duas novas questões: ' + guide.id);
  assert.deepEqual([...levels.get(guide.id)].sort(), ['avançada', 'intermediária'], 'Cada guia precisa de um item de cada nível: ' + guide.id);
}

const subjects = new Map();
for (const q of internationalQuestionsV50) subjects.set(q.subject, (subjects.get(q.subject) || 0) + 1);
for (const subject of ['Português', 'Inglês', 'Matemática', 'Física']) {
  assert.equal(subjects.get(subject), 14, 'V50 deve distribuir 14 questões em ' + subject);
}

console.log('V50 question bank: PASS · 56 itens autorais · 28 módulos · 1 intermediária + 1 avançada por módulo · 14 por disciplina');

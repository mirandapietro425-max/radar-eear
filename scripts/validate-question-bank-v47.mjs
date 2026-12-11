import assert from 'node:assert/strict';
import { internationalQuestionsV47 } from '../src/data/question-bank-international-v47.ts';

const questions = internationalQuestionsV47;
assert.equal(questions.length, 56, 'V47 deve conter exatamente 56 questões.');
assert.equal(new Set(questions.map((q) => q.id)).size, 56, 'Todos os IDs V47 devem ser únicos.');
assert.equal(new Set(questions.map((q) => q.contentId)).size, 28, 'V47 deve cobrir as 28 microáreas existentes.');

const bySubject = new Map();
const byContent = new Map();
const prompts = new Set();

for (const q of questions) {
  assert.ok(q.id.startsWith('int-v47-'), `ID fora do namespace V47: ${q.id}`);
  assert.ok(q.prompt.trim().length >= 30, `Enunciado insuficiente: ${q.id}`);
  assert.equal(q.options.length, 4, `Esperadas quatro alternativas: ${q.id}`);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, `Gabarito fora do intervalo: ${q.id}`);
  assert.ok(typeof q.explanation === 'string' && q.explanation.trim().length >= 35, `Explicação insuficiente: ${q.id}`);
  assert.ok(q.skill && q.commonError && q.reviewHint, `Metadados pedagógicos ausentes: ${q.id}`);
  assert.equal(q.origin, 'autoral/similar', `Origem incorreta: ${q.id}`);
  assert.ok(['intermediária', 'avançada'].includes(q.difficulty), `Questão abaixo do nível pedido: ${q.id} (${q.difficulty})`);
  assert.match(q.sourceBasis || '', /autoral|original|sem cópia|não houve transcrição/i, `Proveniência ambígua: ${q.id}`);

  const normalizedPrompt = q.prompt.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  assert.ok(!prompts.has(normalizedPrompt), `Enunciado repetido: ${q.id}`);
  prompts.add(normalizedPrompt);
  bySubject.set(q.subject, (bySubject.get(q.subject) || 0) + 1);
  byContent.set(q.contentId, (byContent.get(q.contentId) || 0) + 1);
}

for (const subject of ['Português', 'Inglês', 'Matemática', 'Física']) {
  assert.equal(bySubject.get(subject), 14, `Esperadas 14 questões de nível médio/alto em ${subject}.`);
}
for (const [contentId, count] of byContent) {
  assert.equal(count, 2, `Esperadas duas questões em ${contentId}.`);
}
const answer = (subtopic) => {
  const q = questions.find((item) => item.subtopic === subtopic);
  assert.ok(q, `Subassunto não encontrado: ${subtopic}`);
  return q.options[q.answer];
};

assert.equal(answer('rational inequality and sign chart'), '(−∞, −1] ∪ [2, 3)');
assert.equal(answer('cyclic quadrilateral and opposite angles'), '30');
assert.equal(answer('intersection of line and circle'), '4√2');
assert.equal(answer('geometric progression sum with ratio less than one'), '189');
assert.equal(answer('piecewise velocity-time graph'), '78 m');
assert.equal(answer('inclined plane with kinetic friction'), '4 m/s²');
assert.equal(answer('calorimetry mixing two water samples'), '44 °C');
assert.equal(answer('Doppler effect with moving observer'), '700 Hz');
assert.equal(answer('parallel circuit current and power'), '72 W');

console.log('V47 question bank: PASS · 56 questões · 28 microáreas · 4 disciplinas · nível intermediário/avançado');

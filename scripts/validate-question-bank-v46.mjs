import assert from 'node:assert/strict';
import { internationalQuestionsV46 } from '../src/data/question-bank-international-v46.ts';

const questions = internationalQuestionsV46;
assert.equal(questions.length, 56, 'V46 deve entregar 56 questões.');
assert.equal(new Set(questions.map((q) => q.id)).size, questions.length, 'IDs devem ser únicos.');
assert.equal(new Set(questions.map((q) => q.contentId)).size, 28, 'V46 deve cobrir as 28 microáreas existentes.');

const bySubject = new Map();
const byContent = new Map();
const prompts = new Set();

for (const q of questions) {
  assert.ok(q.id.startsWith('int-v46-'), `ID fora do namespace V46: ${q.id}`);
  assert.ok(q.prompt.trim().length >= 20, `Enunciado muito curto: ${q.id}`);
  assert.equal(q.options.length, 4, `A questão deve ter quatro alternativas: ${q.id}`);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `Gabarito inválido: ${q.id}`);
  assert.ok(typeof q.explanation === 'string' && q.explanation.trim().length >= 15, `Explicação ausente ou insuficiente: ${q.id} (${typeof q.explanation}, ${String(q.explanation).length} caracteres)`);
  assert.ok(q.skill && q.commonError && q.reviewHint, `Metadados pedagógicos ausentes: ${q.id}`);
  assert.equal(q.origin, 'autoral/similar', `Origem incorreta: ${q.id}`);
  assert.match(q.sourceBasis || '', /não|sem|autoral|individual/i, `Proveniência não esclarece a ausência de cópia: ${q.id}`);

  const normalizedPrompt = q.prompt.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  assert.ok(!prompts.has(normalizedPrompt), `Enunciado duplicado: ${q.id}`);
  prompts.add(normalizedPrompt);
  bySubject.set(q.subject, (bySubject.get(q.subject) || 0) + 1);
  byContent.set(q.contentId, (byContent.get(q.contentId) || 0) + 1);
}

for (const subject of ['Português', 'Inglês', 'Matemática', 'Física']) {
  assert.equal(bySubject.get(subject), 14, `Esperadas 14 questões em ${subject}.`);
}
for (const [contentId, count] of byContent) {
  assert.equal(count, 2, `Esperadas duas questões em ${contentId}.`);
}

const pa = questions.find((q) => q.id === 'int-v46-mat-progressions-16');
assert.ok(pa, 'Questão de soma de PA deve existir.');
assert.equal(pa.options[pa.answer], '210', 'Gabarito da soma da PA deve ser 210.');

console.log('V46 question bank: PASS · 56 questões · 28 microáreas · 4 disciplinas');

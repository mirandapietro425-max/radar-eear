import assert from 'node:assert/strict';
import { internationalQuestionsV48 } from '../src/data/question-bank-international-v48.ts';

const questions = internationalQuestionsV48;
assert.equal(questions.length, 84, 'V48 deve conter exatamente 84 questões.');
assert.equal(new Set(questions.map((q) => q.id)).size, 84, 'IDs V48 devem ser únicos.');
assert.equal(new Set(questions.map((q) => q.contentId)).size, 28, 'V48 deve cobrir as 28 microáreas.');

const bySubject = new Map();
const byContent = new Map();
const prompts = new Set();

for (const q of questions) {
  assert.ok(q.id.startsWith('int-v48-'), 'ID fora do namespace V48: ' + q.id);
  assert.ok(q.prompt.trim().length >= 30, 'Enunciado insuficiente: ' + q.id);
  assert.equal(q.options.length, 4, 'Esperadas quatro alternativas: ' + q.id);
  assert.equal(new Set(q.options).size, 4, 'Alternativas repetidas: ' + q.id);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, 'Gabarito inválido: ' + q.id);
  assert.ok(q.explanation.trim().length >= 35, 'Explicação insuficiente: ' + q.id);
  assert.ok(q.skill && q.commonError && q.reviewHint && q.whyWrong, 'Metadados pedagógicos ausentes: ' + q.id);
  assert.equal(q.origin, 'autoral/similar', 'Origem incorreta: ' + q.id);
  assert.ok(['intermediária', 'avançada'].includes(q.difficulty), 'Questão fácil ou sem nível: ' + q.id);
  assert.match(q.sourceBasis || '', /originalmente|sem transcrição|sem copiar/i, 'Proveniência ambígua: ' + q.id);

  const normalized = q.prompt.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  assert.ok(!prompts.has(normalized), 'Enunciado duplicado: ' + q.id);
  prompts.add(normalized);
  bySubject.set(q.subject, (bySubject.get(q.subject) || 0) + 1);
  byContent.set(q.contentId, (byContent.get(q.contentId) || 0) + 1);
}

for (const subject of ['Português', 'Inglês', 'Matemática', 'Física']) {
  assert.equal(bySubject.get(subject), 21, 'Esperadas 21 questões em ' + subject);
}
for (const [contentId, count] of byContent) {
  assert.equal(count, 3, 'Esperadas três questões em ' + contentId);
}

const answer = (subtopic) => {
  const q = questions.find((item) => item.subtopic === subtopic);
  assert.ok(q, 'Subassunto ausente: ' + subtopic);
  return q.options[q.answer];
};
assert.equal(answer('fórmula de Heron'), '84');
assert.equal(answer('variância populacional'), '5');
assert.equal(answer('volume de tronco de cone'), '117π cm³');
assert.equal(answer('soma de PA a partir de termos'), '276');
assert.equal(answer('área sob gráfico velocidade-tempo'), '64 m');
assert.equal(answer('plano inclinado com atrito cinético'), '4 m/s²');
assert.equal(answer('primeira lei da termodinâmica'), '300 J');
assert.equal(answer('interferência em dupla fenda'), '4 mm');
assert.equal(answer('lei de Faraday e força eletromotriz induzida'), '30 V');

console.log('V48 question bank: PASS · 84 questões · 28 microáreas · 4 disciplinas · nível intermediário/avançado');

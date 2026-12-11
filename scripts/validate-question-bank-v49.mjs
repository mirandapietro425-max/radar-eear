import assert from 'node:assert/strict';
import { internationalQuestionsV49 } from '../src/data/question-bank-international-v49.ts';

const questions = internationalQuestionsV49;
assert.equal(questions.length, 60, 'V49 deve conter exatamente 60 questões.');
assert.equal(new Set(questions.map(q => q.id)).size, 60, 'IDs devem ser únicos.');

const subjects = new Map();
const prompts = new Set();
let curated = 0;

for (const q of questions) {
  assert.ok(q.id.startsWith('int-v49-'), 'Namespace inválido: ' + q.id);
  assert.ok(q.prompt.trim().length >= 45, 'Enunciado curto: ' + q.id);
  assert.equal(q.options.length, 4, 'Quatro alternativas obrigatórias: ' + q.id);
  assert.equal(new Set(q.options).size, 4, 'Alternativas repetidas: ' + q.id);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, 'Gabarito inválido: ' + q.id);
  assert.ok(q.explanation.trim().length >= 55, 'Explicação curta: ' + q.id);
  assert.ok(q.skill && q.commonError && q.whyWrong && q.reviewHint, 'Metadados pedagógicos ausentes: ' + q.id);
  assert.ok(['intermediária', 'avançada'].includes(q.difficulty), 'Nível não permitido: ' + q.id);
  assert.ok(q.source && q.sourceBasis, 'Proveniência ausente: ' + q.id);

  if (q.origin === 'curated') {
    curated++;
    assert.match(q.source, /Numbas/);
    assert.match(q.source, /CC BY 4\.0/);
    assert.ok(q.sourceUrl && q.sourceUrl.startsWith('https://numbas.mathcentre.ac.uk/question/'));
    assert.match(q.sourceBasis, /CC BY 4\.0/);
    assert.match(q.sourceBasis, /Atribuição:/);
  } else {
    assert.equal(q.origin, 'autoral/similar');
    assert.match(q.source, /Questão original do RADAR/);
  }

  const normalized = q.prompt.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  assert.ok(!prompts.has(normalized), 'Enunciado duplicado: ' + q.id);
  prompts.add(normalized);
  subjects.set(q.subject, (subjects.get(q.subject) || 0) + 1);
}

for (const subject of ['Português', 'Inglês', 'Matemática', 'Física']) {
  assert.equal(subjects.get(subject), 15, 'Devem existir 15 questões em ' + subject);
}
assert.equal(curated, 5, 'Esperadas cinco adaptações Numbas CC BY 4.0.');

const answer = (subtopic) => {
  const q = questions.find(item => item.subtopic === subtopic);
  assert.ok(q, 'Subassunto ausente: ' + subtopic);
  return q.options[q.answer];
};
assert.equal(answer('mean median and mode in a frequency table'), '2,80; 3; 3');
assert.equal(answer('conditional probability from overlapping groups'), '5/9');
assert.equal(answer('angle between vectors using dot product'), '81,9°');
assert.equal(answer('expansion of a cubic binomial'), '8x³−36x²+54x−27');
assert.equal(answer('effective annual rate from monthly compounding'), '15,39%');
assert.equal(answer('nominal APR from monthly interest rate'), '18%');
assert.equal(answer('rational inequality with sign chart'), '[−1,2] ∪ (3,+∞)');
assert.equal(answer('Heron formula with a non-right triangle'), '36 cm²');
assert.equal(answer('third harmonic in a closed pipe'), '300 Hz');
assert.equal(answer('displacement from a piecewise velocity-time graph'), '102 m');
assert.equal(answer('current in a branch of a mixed circuit'), '2 A');
assert.equal(answer('Faraday induced electromotive force'), '20 V');

console.log('V49 question bank: PASS · 60 questões · 15 por disciplina · 5 adaptações CC BY 4.0 · nível intermediário/avançado');

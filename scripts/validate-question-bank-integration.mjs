import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ALL_QUESTIONS } from '../src/data/question-bank-all.ts';
import { internationalQuestionsV49 } from '../src/data/question-bank-international-v49.ts';
import { internationalQuestionsV50 } from '../src/data/question-bank-international-v50.ts';
import { internationalQuestionsV51 } from '../src/data/question-bank-international-v51.ts';
import { internationalQuestionsV52 } from '../src/data/question-bank-international-v52.ts';
import { internationalQuestionsV53 } from '../src/data/question-bank-international-v53.ts';
import { contentGuidesV45 } from '../src/data/content-guides-v45.ts';

const app = await readFile(new URL('../src/app/App.tsx', import.meta.url), 'utf8');
const ids = new Set(ALL_QUESTIONS.map(question => question.id));
const guideIds = new Set(contentGuidesV45.map(guide => guide.id));

assert.ok(ALL_QUESTIONS.length > 420, 'o banco unificado deve incluir as expansões posteriores à V45');
assert.equal(ids.size, ALL_QUESTIONS.length, 'IDs precisam ser únicos no banco unificado');
assert.equal(internationalQuestionsV49.length, 60, 'V49 precisa manter as 60 questões');
assert.equal(internationalQuestionsV50.length, 56, 'V50 precisa adicionar duas questões a cada um dos 28 conteúdos');
assert.equal(internationalQuestionsV51.length, 56, 'V51 precisa adicionar duas questões novas a cada um dos 28 conteúdos');
assert.equal(internationalQuestionsV52.length, 56, 'V52 precisa adicionar duas questões novas a cada um dos 28 conteúdos');
assert.equal(internationalQuestionsV53.length, 56, 'V53 precisa adicionar duas questões novas a cada um dos 28 conteúdos');

for (const question of internationalQuestionsV53) {
  assert.ok(ids.has(question.id), 'questão V53 não integrada: ' + question.id);
  assert.ok(guideIds.has(question.contentId), 'questão V53 sem guia correspondente: ' + question.id);
}
for (const guide of contentGuidesV45) {
  const balanced = internationalQuestionsV53.filter(question => question.contentId === guide.id);
  assert.equal(balanced.length, 2, 'V53 deve fornecer duas questões por conteúdo: ' + guide.id);
  assert.deepEqual(balanced.map(question => question.difficulty).sort(), ['avançada', 'intermediária'], 'V53 deve equilibrar um item intermediário e um avançado: ' + guide.id);
}

for (const question of internationalQuestionsV52) {
  assert.ok(ids.has(question.id), 'questão V52 não integrada: ' + question.id);
  assert.ok(guideIds.has(question.contentId), 'questão V52 sem guia correspondente: ' + question.id);
}
for (const guide of contentGuidesV45) {
  const balanced = internationalQuestionsV52.filter(question => question.contentId === guide.id);
  assert.equal(balanced.length, 2, 'V52 deve fornecer duas questões por conteúdo: ' + guide.id);
  assert.deepEqual(balanced.map(question => question.difficulty).sort(), ['avançada', 'intermediária'], 'V52 deve equilibrar um item intermediário e um avançado: ' + guide.id);
}

for (const question of internationalQuestionsV51) {
  assert.ok(ids.has(question.id), 'questão V51 não integrada: ' + question.id);
  assert.ok(guideIds.has(question.contentId), 'questão V51 sem guia correspondente: ' + question.id);
}
for (const guide of contentGuidesV45) {
  const balanced = internationalQuestionsV51.filter(question => question.contentId === guide.id);
  assert.equal(balanced.length, 2, 'V51 deve fornecer duas questões por conteúdo: ' + guide.id);
  assert.deepEqual(balanced.map(question => question.difficulty).sort(), ['avançada', 'intermediária'], 'V51 deve equilibrar um item intermediário e um avançado: ' + guide.id);
}

for (const question of internationalQuestionsV49) {
  assert.ok(ids.has(question.id), 'questão V49 não integrada: ' + question.id);
}

for (const question of internationalQuestionsV50) {
  assert.ok(ids.has(question.id), 'questão V50 não integrada: ' + question.id);
  assert.ok(guideIds.has(question.contentId), 'questão V50 sem guia correspondente: ' + question.id);
}
for (const guide of contentGuidesV45) {
  const balanced = internationalQuestionsV50.filter(question => question.contentId === guide.id);
  assert.equal(balanced.length, 2, 'V50 deve fornecer duas questões por conteúdo: ' + guide.id);
  assert.deepEqual(balanced.map(question => question.difficulty).sort(), ['avançada', 'intermediária'], 'V50 deve equilibrar um item intermediário e um avançado: ' + guide.id);
}

for (const question of internationalQuestionsV49) {
  assert.ok(guideIds.has(question.contentId), 'questão V49 sem guia correspondente: ' + question.id);
}
for (const guide of contentGuidesV45) {
  const count = ALL_QUESTIONS.filter(question => question.contentId === guide.id).length;
  assert.ok(count >= 15, 'módulo perdeu questões-base: ' + guide.id);
}

assert.match(app, /import\s*\{\s*ALL_QUESTIONS\s*\}\s*from\s*['"]\.\.\/data\/question-bank-all['"]/);
assert.match(app, /const activeQuestions=ALL_QUESTIONS\.filter\(/, 'hub de módulos precisa derivar a lista filtrada do banco unificado');
assert.match(app, /activeQuestions\.forEach\(/, 'hub de módulos precisa renderizar a lista unificada filtrada');
assert.match(app, /q\.subject!=='Inglês'\|\|englishTrackFilter==='all'\|\|\(q as any\)\.examScope===englishTrackFilter/, 'prática deve mostrar apenas Inglês explicitamente classificado na opção selecionada');
assert.match(app, /q\.subject!=='Inglês'\|\|englishTrack==='all'\|\|q\.examScope===englishTrack/, 'simulados devem mostrar apenas Inglês explicitamente classificado na opção selecionada');
assert.match(app, /const scoped=filtered\.filter\(/, 'simulados devem aplicar o mesmo escopo de Inglês');
assert.match(app, /englishTrack==='all'.*q\.examScope===englishTrack/, 'o modo de todos os níveis deve manter questões antigas sem escopo explícito');
assert.match(app, /route:`\/simulados\?englishTrack=/, 'retomada de simulado deve preservar a opção de Inglês');
assert.match(app, /const basePool=ALL_QUESTIONS/, 'filtros de matéria/conteúdo precisam usar o banco completo');
assert.match(app, /subject==='all'\?ALL_QUESTIONS:ALL_QUESTIONS\.filter/, 'simulados precisam usar o banco completo');
assert.match(app, /const allGuideQuestions=ALL_QUESTIONS\.filter/, 'contagem nos guias deve partir do banco unificado');
assert.match(app, /const guideQuestions=allGuideQuestions\.filter/, 'contagem do guia deve respeitar o escopo de Inglês selecionado');
assert.match(app, /&englishTrack=\$\{encodeURIComponent\(englishTrack\)\}/, 'guia deve preservar a opção de Inglês ao abrir questões');

console.log('Question bank integration: PASS · banco unificado · V49 + 56 V50 + 56 V51 + 56 V52 + 56 V53 visíveis · quatro novas questões por guia · filtros e simulados conectados · guias com contagem dinâmica');

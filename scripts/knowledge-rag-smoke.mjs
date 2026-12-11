import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';

const docs = {
  'religiao/islam-introducao.md': 'public/content/religiao/islam-introducao.md',
  'the-chosen/guia-de-estudo.md': 'public/content/the-chosen/guia-de-estudo.md',
  'fisica/fis-cinematica.md': 'public/content/fisica/fis-cinematica.md',
};

const bundle = await build({
  entryPoints: ['src/lib/knowledge/radar-knowledge.ts'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
  target: 'node24',
});
const source = bundle.outputFiles[0]?.text;
assert.ok(source, 'A camada RAG deve gerar um bundle executável.');
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(source).toString('base64');
const knowledge = await import(moduleUrl);

async function mockFetch(input) {
  const url = String(input);
  const prefix = '/content/';
  assert.ok(url.startsWith(prefix), `A recuperação local não deve sair do catálogo de conteúdo: ${url}`);
  const relative = url.slice(prefix.length);
  const target = docs[relative] || path.join('public/content', relative);
  if (!fs.existsSync(target)) return new Response('Não encontrado', { status: 404 });
  return new Response(fs.readFileSync(target, 'utf8'), {
    status: 200,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}

const cases = [
  {
    question: 'Quais são os cinco pilares do Islã?',
    expectedTitle: /Islã/i,
    expectedContent: /Shahada|Salat|Zakat/i,
    expectedSource: '/content/religiao/islam-introducao.md',
  },
  {
    question: 'Como estudar The Chosen comparando cada cena com os Evangelhos?',
    expectedTitle: /The Chosen/i,
    expectedContent: /dramatiza|Evangelhos|texto bíblico/i,
    expectedSource: '/content/the-chosen/guia-de-estudo.md',
  },
  {
    question: 'Explica cinemática e movimento uniforme',
    expectedTitle: /Física/i,
    expectedContent: /movimento|velocidade/i,
    expectedSource: '/content/fisica/fis-cinematica.md',
  },
  {
    question: 'Explica a terceira lei de Kepler e a relação entre raio orbital e período',
    expectedTitle: /Aprofundamento V53/i,
    expectedContent: /T²∝r³|terceira lei de Kepler/i,
    expectedSource: '/content/referencias/aprofundamento-v53-cfs2-2027.md',
  },
  {
    question: 'Explica a catacrese em língua portuguesa e como reconhecer a catacrese',
    expectedTitle: /Aprofundamento V52/i,
    expectedContent: /Catacrese é uma extensão convencional/i,
    expectedSource: '/content/referencias/aprofundamento-v52-cfs2-2027.md',
  },
];

for (const testCase of cases) {
  const result = await knowledge.searchRadarKnowledge(testCase.question, {}, { fetch: mockFetch });
  assert.ok(result, `Não recuperou material para: ${testCase.question}`);
  assert.match(result.title, testCase.expectedTitle);
  assert.match(result.summary, testCase.expectedContent);
  assert.equal(result.sourceUrl, testCase.expectedSource);
  console.log(`PASS: ${testCase.question} -> ${result.title}`);
}

let outboundRequests = 0;
const privateResult = await knowledge.searchRadarKnowledge('Como recuperar minha senha e consultar meu CPF?', {}, {
  fetch: async () => {
    outboundRequests += 1;
    return new Response('Não deveria consultar uma fonte externa.', { status: 200 });
  },
});
assert.equal(privateResult, null, 'Perguntas pessoais não devem receber conteúdo externo genérico.');
assert.equal(outboundRequests, 0, 'Perguntas pessoais não devem ser enviadas a provedores de conhecimento abertos.');
console.log('PASS: perguntas pessoais não são encaminhadas a fontes abertas');

const stats = knowledge.getRadarKnowledgeStats();
assert.equal(stats.mode, 'retrieval-with-feedback');
assert.ok(stats.documents >= 30, 'O catálogo deve manter os documentos existentes do RADAR.');
console.log(`RAG smoke: PASS · ${stats.documents} documentos catalogados`);

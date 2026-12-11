import assert from 'node:assert/strict';
import { internationalQuestionsV46 } from '../src/data/question-bank-international-v46.ts';
import { internationalQuestionsV47 } from '../src/data/question-bank-international-v47.ts';
import { internationalQuestionsV48 } from '../src/data/question-bank-international-v48.ts';
import { internationalQuestionsV49 } from '../src/data/question-bank-international-v49.ts';
import { internationalQuestionsV50 } from '../src/data/question-bank-international-v50.ts';
import { internationalQuestionsV51 } from '../src/data/question-bank-international-v51.ts';
import { internationalQuestionsV52 } from '../src/data/question-bank-international-v52.ts';
import { internationalQuestionsV53 } from '../src/data/question-bank-international-v53.ts';
import { ALL_QUESTIONS } from '../src/data/question-bank-all.ts';
import { contentGuidesV45 } from '../src/data/content-guides-v45.ts';

const questions = internationalQuestionsV53;
assert.equal(questions.length, 56, 'V53 deve conter 56 questões.');
assert.equal(new Set(questions.map(q => q.id)).size, 56, 'IDs V53 devem ser únicos.');
assert.equal(new Set(ALL_QUESTIONS.map(q => q.id)).size, ALL_QUESTIONS.length, 'o banco unificado não pode conter IDs repetidos.');

const guides = new Map(contentGuidesV45.map(guide => [guide.id, guide]));
const previous = [
  ...internationalQuestionsV46,
  ...internationalQuestionsV47,
  ...internationalQuestionsV48,
  ...internationalQuestionsV49,
  ...internationalQuestionsV50,
  ...internationalQuestionsV51,
  ...internationalQuestionsV52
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
const englishScopes = new Map();

for (const q of questions) {
  assert.ok(q.id.startsWith('int-v53-'), 'Namespace V53 inválido: ' + q.id);
  assert.ok(guides.has(q.contentId), 'Questão sem guia válido: ' + q.id);
  assert.equal(q.options.length, 4, 'Quatro alternativas obrigatórias: ' + q.id);
  assert.equal(new Set(q.options).size, 4, 'Alternativas duplicadas: ' + q.id);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, 'Gabarito inválido: ' + q.id);
  assert.ok(q.prompt.trim().length >= 45, 'Enunciado curto: ' + q.id);
  assert.ok(q.explanation.trim().length >= 55, 'Resolução curta: ' + q.id);
  assert.ok(q.skill && q.commonError && q.whyWrong && q.reviewHint, 'Metadados pedagógicos ausentes: ' + q.id);
  assert.ok(['intermediária', 'avançada'].includes(q.difficulty), 'Nível não permitido: ' + q.id);
  assert.equal(q.origin, 'autoral/similar', 'V53 deve permanecer autoral/similar: ' + q.id);
  assert.match(q.source, /Não é questão oficial/);
  assert.ok(q.sourceBasis && q.sourceBasis.length > 80, 'Base editorial ausente: ' + q.id);

  const subtopic = normalise(q.subtopic);
  const prompt = normalise(q.prompt);
  assert.ok(!seenSubtopics.has(subtopic), 'Subassunto repetido na V53: ' + q.id);
  const duplicatePreviousSubtopic = previous.find(item => normalise(item.subtopic) === subtopic);
  assert.ok(!duplicatePreviousSubtopic, 'Subassunto já usado em versões anteriores: ' + q.id + ' (' + q.subtopic + ') colide com ' + (duplicatePreviousSubtopic?.id || 'ID desconhecido') + ' (' + (duplicatePreviousSubtopic?.subtopic || 'sem nome') + ').');
  assert.ok(!seenPrompts.has(prompt), 'Enunciado duplicado na V53: ' + q.id);
  assert.ok(!previousPrompts.has(prompt), 'Enunciado já usado em versões anteriores: ' + q.id);
  seenSubtopics.add(subtopic);
  seenPrompts.add(prompt);

  moduleCounts.set(q.contentId, (moduleCounts.get(q.contentId) || 0) + 1);
  if (!moduleLevels.has(q.contentId)) moduleLevels.set(q.contentId, new Set());
  moduleLevels.get(q.contentId).add(q.difficulty);
  subjectCounts.set(q.subject, (subjectCounts.get(q.subject) || 0) + 1);

  if (q.subject === 'Inglês') {
    assert.ok(['english-basic', 'english-intermediate'].includes(q.examScope), 'Questão de Inglês precisa ter escopo da opção: ' + q.id);
    englishScopes.set(q.examScope, (englishScopes.get(q.examScope) || 0) + 1);
  } else {
    assert.equal(q.examScope, undefined, 'Escopo de Inglês não pode aparecer em outra disciplina: ' + q.id);
  }
}

assert.equal(guides.size, 28, 'A matriz editorial deve conter 28 guias.');
for (const guide of contentGuidesV45) {
  assert.equal(moduleCounts.get(guide.id), 2, 'Cada guia precisa de duas novas questões: ' + guide.id);
  assert.deepEqual([...moduleLevels.get(guide.id)].sort(), ['avançada', 'intermediária'], 'Cada guia precisa de um item de cada nível: ' + guide.id);
}
for (const subject of ['Português', 'Inglês', 'Matemática', 'Física']) {
  assert.equal(subjectCounts.get(subject), 14, 'V53 deve distribuir 14 questões em ' + subject);
}
assert.equal(englishScopes.get('english-basic'), 7, 'A V53 precisa de sete questões para Inglês básico / Opção 1.');
assert.equal(englishScopes.get('english-intermediate'), 7, 'A V53 precisa de sete questões para Inglês intermediário / BCT.');

const expectedAnswers = new Map([
  ['modalização epistêmica e grau de certeza', 'expressa uma hipótese considerada possível, mas ainda não confirmada.'],
  ['alusão intertextual e repertório cultural', 'uma ambição que pode ultrapassar limites e produzir consequências.'],
  ['particípios abundantes em tempos compostos e voz passiva', 'imprimido / impresso'],
  ['derivação parassintética por prefixo e sufixo simultâneos', 'recebe prefixo e sufixo simultaneamente, sem que as formas intermediárias usuais preservem o mesmo sentido.'],
  ['complemento nominal e adjunto adnominal', 'complemento nominal, pois completa o sentido do substantivo abstrato “necessidade”.'],
  ['oração subordinada adverbial consecutiva', 'consequência da intensidade do sinal.'],
  ['concordância verbal com pronome de tratamento', 'analisará / devolverá'],
  ['concordância verbal e nominal com sujeito composto anteposto', 'O relatório técnico e as planilhas foram revisados.'],
  ['regência nominal do adjetivo favorável', 'à'],
  ['crase em indicação de horas determinadas', 'às / às'],
  ['prosopopeia ou personificação', 'prosopopeia ou personificação.'],
  ['gradação ascendente em sequência de intensidade', 'gradação ascendente, com intensificação progressiva.'],
  ['classificação de tritongo e hiato', 'Paraguai.'],
  ['acentuação obrigatória das proparoxítonas', 'Lâmpada, pêssego e trânsito.'],
  ['distinguishing a mandatory precaution from a recommendation', 'The access panel must remain closed while the generator is running.'],
  ['integrating a result with a qualified follow-up recommendation', 'The current result is classified as stable, but another measurement is recommended after calibration.'],
  ['adjective formation with the suffixes less and ful', 'careless / careful'],
  ['technical collocations with make take and conduct', 'take / make / conduct'],
  ['zero conditional for a general scientific result', 'boils'],
  ['second conditional for an unreal present situation', 'were / would use'],
  ['comparative adjective with more for a longer adjective', 'more reliable'],
  ['which as an interrogative determiner in a limited choice', 'Which'],
  ['could for a polite request', 'Could you check the pressure gauge, please?'],
  ['might for cautious possibility', 'The system might have a fault.'],
  ['otherwise to express the consequence of not following an instruction', 'otherwise'],
  ['furthermore as an additive discourse marker', 'Furthermore'],
  ['definite article with a previously identified location', 'the'],
  ['admit followed by a gerund in reported speech', 'The technician admitted ignoring the warning.'],
  ['injectivity and surjectivity of a real function', 'The function is neither injective nor surjective.'],
  ['domain and image of an absolute value function', 'Domain ℝ and image [0,+∞).'],
  ['collinearity condition for three Cartesian points', 'They are collinear because they have the same slope between pairs.'],
  ['angle between perpendicular lines from their slopes', '90°'],
  ['angle bisector theorem in a triangle', '2/3'],
  ['midline of a trapezoid from its parallel bases', '10 cm'],
  ['general term of an arithmetic progression', '26'],
  ['general term of a geometric progression', '96'],
  ['Euler relation for a convex polyhedron', '12'],
  ['volume of a hemisphere', '18π cm³'],
  ['mode from a discrete frequency table', '4'],
  ['arithmetic mean from a frequency distribution', '11.83 approximately'],
  ['half-angle identity in the first quadrant', '√5/5'],
  ['coterminal arcs and conversion from degrees to radians', '90° and π/2.'],
  ['tangential speed from angular velocity', '2.0 m/s'],
  ['acceleration as slope of a velocity-time graph', '3 m/s²'],
  ['Newton universal law of gravitation', '1.334×10⁻⁶ N'],
  ['Kepler third law and orbital period ratio', 'It is eight times as long.'],
  ['equivalent capacitance of capacitors in series', '2 μF'],
  ['electric field shielding in electrostatic equilibrium', 'It is zero.'],
  ['conservation of momentum in a recoil explosion', '8/3 m/s to the left.'],
  ['instantaneous power from force and velocity', '120 W'],
  ['Torricelli barometer and atmospheric pressure', '102,000 Pa'],
  ['hydrostatic pressure in a tank with two liquid layers', '14,000 Pa'],
  ['heat conduction rate through a plane wall', '80 W'],
  ['volume expansion using the volumetric coefficient', '6.0×10⁻⁶ m³'],
  ['period of a mass-spring simple harmonic oscillator', '0.31 s approximately'],
  ['fundamental frequency of a tube closed at one end', '100 Hz']
]);
assert.equal(expectedAnswers.size, 56, 'A tabela de gabaritos deve cobrir todos os itens.');
for (const [subtopic, expected] of expectedAnswers) {
  const q = questions.find(item => item.subtopic === subtopic);
  assert.ok(q, 'Questão de controle ausente: ' + subtopic);
  assert.equal(q.options[q.answer], expected, 'Gabarito de controle a revisar: ' + subtopic);
}

console.log('V53 question bank: PASS · 56 itens autorais · 28 módulos · 1 intermediária + 1 avançada por módulo · 14 por disciplina · 7 itens em cada nível de Inglês · 56 respostas de controle · sem repetição literal das V46–V52');

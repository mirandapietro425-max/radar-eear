import type { RadarQuestion } from './question-bank.ts';

type V53ExamScope = 'english-basic' | 'english-intermediate';
type V53Spec = [
  string, RadarQuestion['subject'], string, string, string, string[], number, string,
  NonNullable<RadarQuestion['difficulty']>, string, string, string, V53ExamScope?
];

function makeV53Set(prefix: string, specs: V53Spec[], sourceBasis: string): RadarQuestion[] {
  return specs.map((s, index) => {
    const [contentId, subject, topic, subtopic, prompt, options, answer, explanation, difficulty, skill, commonError, reviewHint, examScope] = s;
    return {
      id: 'int-v53-' + prefix + '-' + (index + 1),
      subject, topic, subtopic, prompt, options, answer, explanation, difficulty,
      origin: 'autoral/similar',
      source: 'Questão original do RADAR EEAR, elaborada para praticar competências do Anexo IV do CFS 2/2027. Não é questão oficial da FAB/EEAR e não reproduz item de plataforma externa.',
      sourceBasis, skill, commonError,
      whyWrong: 'Os distratores representam erros plausíveis de leitura, classificação, regra, cálculo, unidade ou interpretação. A resolução indica o critério decisivo para validar a única alternativa correta.',
      reviewHint, contentId,
      ...(examScope ? { examScope } : {})
    };
  });
}

const officialBasis = 'Competência selecionada no Anexo IV das Instruções Específicas do CFS 2/2027. O enunciado, o contexto, os valores, as alternativas e a resolução foram elaborados originalmente pelo RADAR; a questão não foi copiada da prova oficial.';

const portugueseV53: V53Spec[] = [
  ['pt-leitura','Português','Interpretação','modalização epistêmica e grau de certeza','Leia: “É provável que a inspeção seja concluída ainda hoje, desde que os resultados sejam confirmados.” A expressão “é provável” indica que o autor:',[
    'apresenta uma certeza já demonstrada.',
    'expressa uma hipótese considerada possível, mas ainda não confirmada.',
    'transmite uma ordem direta à equipe.',
    'nega a possibilidade de conclusão da inspeção.'
  ],1,'“É provável” é um modalizador epistêmico: indica avaliação de possibilidade ou probabilidade, sem transformar o evento em fato comprovado. A ressalva sobre a confirmação reforça a ausência de certeza.','intermediária','identificar modalizadores epistêmicos e distinguir probabilidade de certeza','Tratar uma previsão qualificada como resultado já comprovado.','Observe expressões como provavelmente, possivelmente, certamente e sem dúvida; elas marcam diferentes graus de compromisso do autor com a afirmação.'],
  ['pt-leitura','Português','Interpretação','alusão intertextual e repertório cultural','Em um artigo sobre gestão de riscos, o autor descreve um projeto como “um voo de Ícaro”. A referência mitológica contribui para sugerir:',[
    'uma atividade de deslocamento aéreo sem qualquer risco.',
    'uma ambição que pode ultrapassar limites e produzir consequências.',
    'a comprovação histórica de que o projeto ocorreu na Grécia Antiga.',
    'a equivalência literal entre o projeto e uma aeronave.'
  ],1,'A alusão a Ícaro mobiliza o repertório do mito para associar excesso de ambição e desconsideração de limites a consequências negativas. O sentido é cultural e figurado, não literal.','avançada','interpretar alusão intertextual e o efeito de repertório cultural','Ler a referência como informação histórica literal e ignorar a função argumentativa no texto.','Identifique o texto ou personagem evocado e pergunte que valor simbólico essa referência acrescenta ao argumento.'],

  ['pt-gramatica','Português','Gramática','particípios abundantes em tempos compostos e voz passiva','Complete conforme a norma-padrão: “O técnico havia ___ o relatório antes da reunião; mais tarde, o relatório foi ___ e distribuído.”',[
    'imprimido / impresso',
    'impresso / imprimido',
    'imprimido / imprimido',
    'impresso / impresso'
  ],0,'O verbo imprimir admite as formas abundantes “imprimido” e “impresso”. Em regra, com ter ou haver usa-se a forma regular (“havia imprimido”); com ser ou estar, prefere-se a forma irregular (“foi impresso”).','intermediária','empregar formas regulares e irregulares de particípios abundantes','Escolher uma única forma como obrigatória em todos os tempos compostos e construções passivas.','Associe o particípio ao auxiliar: ter/haver costuma selecionar a forma regular; ser/estar, a irregular.'],
  ['pt-gramatica','Português','Gramática','derivação parassintética por prefixo e sufixo simultâneos','A palavra “anoitecer” é formada por derivação parassintética porque:',[
    'resulta da união de duas palavras independentes.',
    'recebe prefixo e sufixo simultaneamente, sem que as formas intermediárias usuais preservem o mesmo sentido.',
    'perde um segmento final de uma palavra primitiva.',
    'muda de classe gramatical sem alteração formal.'
  ],1,'Em “anoitecer”, os elementos “a-” e “-ecer” atuam simultaneamente sobre “noite”. A retirada isolada de um dos afixos não produz, nesse contexto, a mesma formação lexical.','avançada','reconhecer a parassíntese e diferenciá-la de prefixação e sufixação','Classificar qualquer palavra com prefixo e sufixo como parassintética, sem testar a formação simultânea.','Teste se a retirada de apenas um afixo deixa uma forma intermediária de uso corrente com o mesmo processo de formação.'],

  ['pt-sintaxe','Português','Sintaxe','complemento nominal e adjunto adnominal','Em “A necessidade de revisão dos equipamentos foi registrada no relatório”, a expressão “de revisão” exerce a função de:',[
    'adjunto adnominal, pois caracteriza um substantivo concreto.',
    'complemento nominal, pois completa o sentido do substantivo abstrato “necessidade”.',
    'objeto indireto do verbo “registrar”.',
    'predicativo do sujeito.'
  ],1,'“Necessidade” é um substantivo abstrato cujo sentido fica completado pela expressão “de revisão”. A expressão é complemento nominal; não determina posse ou agente do substantivo.','intermediária','distinguir complemento nominal de adjunto adnominal em sintagma nominal','Classificar qualquer termo introduzido por preposição como adjunto adnominal.','Observe se o termo completa o sentido de um nome abstrato ou se apenas caracteriza/determina esse nome.'],
  ['pt-sintaxe','Português','Sintaxe','oração subordinada adverbial consecutiva','No período “O sinal era tão fraco que a equipe precisou repetir a leitura”, a oração iniciada por “que” expressa:',[
    'causa da intensidade do sinal.',
    'consequência da intensidade do sinal.',
    'finalidade da repetição da leitura.',
    'condição para que o sinal se tornasse fraco.'
  ],1,'A estrutura “tão... que” introduz uma oração subordinada adverbial consecutiva. A fragilidade do sinal é apresentada como causa da consequência expressa pela necessidade de repetir a leitura.','avançada','classificar oração subordinada adverbial consecutiva pela correlação tão... que','Confundir a consequência com a causa ou com a finalidade de uma ação.','Localize o intensificador “tão” e observe se a oração introduzida por “que” apresenta o resultado desse grau.'],

  ['pt-concordancia','Português','Concordância','concordância verbal com pronome de tratamento','Complete conforme a norma-padrão: “Vossa Senhoria ___ o pedido e ___ os documentos anexados.”',[
    'analisareis / devolvereis',
    'analisará / devolverá',
    'analisarás / devolverás',
    'analisarão / devolverão'
  ],1,'Pronomes de tratamento, inclusive “Vossa Senhoria”, exigem verbo na terceira pessoa gramatical. Mesmo quando o interlocutor é uma única pessoa, não se usa a segunda pessoa verbal.','intermediária','aplicar a concordância de verbos com pronomes de tratamento','Fazer o verbo concordar com a pessoa real a quem se fala, e não com a forma gramatical do pronome.','Memorize que Vossa Senhoria e Vossa Excelência levam verbo na terceira pessoa: Vossa Senhoria encaminhará.'],
  ['pt-concordancia','Português','Concordância','concordância verbal e nominal com sujeito composto anteposto','Assinale a frase em que a concordância verbal e nominal está integralmente adequada:',[
    'O relatório técnico e as planilhas foi revisado.',
    'O relatório técnico e as planilhas foram revisada.',
    'O relatório técnico e as planilhas foram revisados.',
    'O relatório técnico e as planilhas foi revisados.'
  ],2,'O sujeito composto aparece antes do verbo e possui dois núcleos: “relatório” e “planilhas”. Por isso, o verbo fica no plural (“foram”) e o particípio concorda com o conjunto no masculino plural (“revisados”).','avançada','estabelecer concordância verbal e nominal com sujeito composto posposto','Fazer o verbo concordar apenas com o primeiro núcleo que aparece depois dele.','Localize todos os núcleos do sujeito e confira tanto a flexão do verbo quanto a do particípio.'],

  ['pt-regencia','Português','Regência e crase','regência nominal do adjetivo favorável','Complete de acordo com a regência nominal: “A comissão emitiu parecer favorável ___ revisão do procedimento.”',[
    'a',
    'à',
    'pela',
    'com a'
  ],1,'O adjetivo “favorável” rege a preposição “a”. Como “revisão” é substantivo feminino precedido de artigo “a”, ocorre a fusão da preposição com o artigo: “favorável à revisão”.','intermediária','identificar preposição exigida por adjetivo e ocorrência de crase','Escolher a preposição correta, mas deixar de verificar se o termo seguinte admite artigo feminino.','Reconstrua a expressão: favorável a + a revisão = favorável à revisão.'],
  ['pt-regencia','Português','Regência e crase','crase em indicação de horas determinadas','Complete corretamente: “A reunião começará ___ 14h, e os candidatos deverão chegar ___ 13h30.”',[
    'as / as',
    'às / às',
    'às / as',
    'a / à'
  ],1,'Na indicação de horas determinadas, emprega-se a preposição “a” com o artigo feminino: “às 14h” e “às 13h30”. A crase resulta da fusão dos dois elementos.','avançada','aplicar crase em expressões de horário','Confundir horas determinadas com indicação de duração ou usar apenas a preposição sem artigo.','Pergunte “a que horas?” e verifique se a expressão indica um horário determinado.'],

  ['pt-semantica','Português','Semântica e léxico','prosopopeia ou personificação','Na frase “A sirene avisou o pátio de que o turno havia terminado”, atribui-se à sirene uma ação tipicamente humana. Essa figura de linguagem é:',[
    'prosopopeia ou personificação.',
    'metonímia.',
    'eufemismo.',
    'antonomásia.'
  ],0,'A prosopopeia, também chamada personificação, atribui características, sentimentos ou ações humanas a seres inanimados, animais ou ideias abstratas. A sirene é apresentada como se pudesse avisar intencionalmente.','intermediária','identificar personificação em frase contextualizada','Confundir uma ação figurada atribuída a objeto com substituição por relação de proximidade ou com suavização de sentido.','Procure um ser não humano praticando uma ação ou manifestando uma característica humana.'],
  ['pt-semantica','Português','Semântica e léxico','gradação ascendente em sequência de intensidade','Leia: “Os alertas começaram discretos, tornaram-se insistentes, dominaram o painel e paralisaram a operação.” O encadeamento produz principalmente o efeito de:',[
    'gradação ascendente, com intensificação progressiva.',
    'eufemismo, com suavização de uma informação.',
    'paradoxo, com aproximação de ideias incompatíveis.',
    'onomatopeia, com imitação de sons.'
  ],0,'A sequência aumenta progressivamente a intensidade dos acontecimentos, do alerta discreto à paralisação da operação. Esse escalonamento caracteriza gradação ascendente.','avançada','reconhecer gradação e o efeito de progressão de intensidade','Tratar a lista como simples enumeração, sem observar o aumento gradual da força expressiva.','Ordene os elementos do trecho e verifique se a intensidade cresce, diminui ou permanece estável.'],

  ['pt-ortografia','Português','Ortografia e recursos expressivos','classificação de tritongo e hiato','Em qual palavra o encontro vocálico destacado apresenta um tritongo, isto é, semivogal, vogal e semivogal na mesma sílaba?',[
    'Paraguai.',
    'Saída.',
    'Poeta.',
    'Baú.'
  ],0,'Em “Paraguai”, a sequência final “uai” forma um tritongo na mesma sílaba. Em “saída” e “baú” há hiato; em “poeta” também ocorre separação de vogais em sílabas distintas.','intermediária','distinguir tritongo, ditongo e hiato pela divisão silábica','Classificar qualquer sequência de três letras vocálicas como tritongo, sem conferir se pertencem à mesma sílaba.','Faça a divisão silábica e identifique se as três posições vocálicas permanecem juntas na mesma sílaba.'],
  ['pt-ortografia','Português','Ortografia e recursos expressivos','acentuação obrigatória das proparoxítonas','Assinale a alternativa em que todas as palavras são proparoxítonas e estão corretamente acentuadas:',[
    'Lâmpada, pêssego e trânsito.',
    'Caráter, fácil e útil.',
    'Também, refém e parabéns.',
    'Saída, baú e país.'
  ],0,'“Lâmpada”, “pêssego” e “trânsito” são proparoxítonas: a antepenúltima sílaba é tônica. Todas as proparoxítonas recebem acento gráfico. As demais alternativas misturam outras classificações.','avançada','identificar proparoxítonas e aplicar a regra geral de acentuação','Usar apenas a presença de acento gráfico para concluir que toda palavra é proparoxítona.','Localize a sílaba tônica e conte as sílabas a partir do final da palavra.']]
;

const englishV53: V53Spec[] = [
  ['en-reading','Inglês','Reading','distinguishing a mandatory precaution from a recommendation','Read: “While the generator is running, the access panel must remain closed. After shutdown, technicians are advised to inspect the seal.” Which statement is correct?',[
    'Inspecting the seal is a mandatory action while the generator is running.',
    'The access panel must remain closed while the generator is running.',
    'Technicians must remove the seal before shutdown.',
    'The text recommends keeping the panel open during operation.'
  ],1,'The first sentence uses “must” to state a requirement during operation. The second uses “are advised to” for a recommendation after shutdown. The required precaution is keeping the access panel closed.','intermediária','identify the difference between a requirement and a recommendation in a technical text','Treat every instruction in a passage as having the same level of obligation.','Separate modal expressions such as must, should, may and be advised to before interpreting the instruction.','english-basic'],
  ['en-reading','Inglês','Reading','integrating a result with a qualified follow-up recommendation','Read: “The repeat test stayed within the accepted range. The report therefore classifies the current reading as stable, while recommending another measurement after calibration.” What is the report’s conclusion?',[
    'The reading is outside the accepted range.',
    'The current result is classified as stable, but another measurement is recommended after calibration.',
    'Calibration is unnecessary because the first test was repeated.',
    'The report guarantees that no future variation can occur.'
  ],1,'The report classifies the present reading as stable and adds a recommendation for a later measurement. The recommendation does not cancel the current result or guarantee that future readings will never vary.','avançada','combine a reported result with a qualification and a follow-up recommendation','Read the recommendation as proof that the current result is invalid or as a guarantee about all future measurements.','Separate the conclusion about the measurement already taken from the recommendation for the next procedure.','english-intermediate'],

  ['en-vocabulary','Inglês','Vocabulary','adjective formation with the suffixes less and ful','Choose the correct words: “A careless operator may make a ___ decision, while a careful operator tries to be ___.”',[
    'careful / careless',
    'careless / careful',
    'carefully / care',
    'care / carefulness'
  ],1,'The suffix “-less” means without, producing “careless”. The suffix “-ful” means full of or characterized by, producing “careful”. Both blanks require adjectives.','intermediária','recognize adjective formation with common English suffixes','Choose a noun or adverb even though both sentence positions require adjectives.','Identify the grammatical class required by each blank, then interpret the suffix.','english-basic'],
  ['en-vocabulary','Inglês','Vocabulary','technical collocations with make take and conduct','Complete the sentence with the most natural technical collocations: “The team will ___ measurements, ___ an adjustment and ___ an experiment.”',[
    'make / take / do',
    'take / make / conduct',
    'conduct / do / take',
    'do / conduct / make'
  ],1,'The conventional collocations are “take measurements”, “make an adjustment” and “conduct an experiment”. Collocations are established word partnerships and cannot always be predicted by direct translation.','avançada','select common technical collocations accurately','Translate each Portuguese verb literally instead of recognizing conventional English word partnerships.','Study the noun and verb together as a lexical unit, not as isolated dictionary equivalents.','english-intermediate'],

  ['en-tenses','Inglês','Verb tenses','zero conditional for a general scientific result','Complete the general statement: “If water reaches 100°C at standard atmospheric pressure, it ___.”',[
    'boiled',
    'will boil',
    'boils',
    'would boil'
  ],2,'The zero conditional describes general facts and regular results. It uses present simple in both clauses: “If water reaches..., it boils.”','intermediária','use the zero conditional to express general truths','Use a future or hypothetical tense even though the sentence states a general scientific relationship.','Check whether the sentence describes a general fact, a likely future event or an unreal situation.','english-basic'],
  ['en-tenses','Inglês','Verb tenses','second conditional for an unreal present situation','Choose the correct form: “If the backup radar ___ unavailable, the control team ___ the alternative procedure.”',[
    'is / will use',
    'were / would use',
    'had been / would have used',
    'will be / uses'
  ],1,'The second conditional describes an unreal or unlikely present/future situation: if + past simple (often “were”), followed by would + base verb.','avançada','form the second conditional for a hypothetical present situation','Confuse a hypothetical present with a real future condition or a past counterfactual.','Identify whether the condition is real and likely, hypothetical, or contrary to a past fact.','english-intermediate'],

  ['en-pronouns','Inglês','Pronouns and determiners','comparative adjective with more for a longer adjective','Complete the comparison: “The new inspection procedure is ___ than the previous one.”',[
    'reliable',
    'reliabler',
    'more reliable',
    'most reliable'
  ],2,'For many longer adjectives, the comparative is formed with “more” + adjective + “than”: “more reliable than”. “Most reliable” is a superlative and does not fit the comparison of two procedures.','intermediária','form the comparative of a longer adjective with more and than','Add -er to an adjective that normally forms its comparative with more, or use the superlative when comparing two items.','Identify the number of items being compared and choose comparative or superlative form.','english-basic'],
  ['en-pronouns','Inglês','Pronouns and determiners','which as an interrogative determiner in a limited choice','The trainee can select one of two instruments. Complete the question: “___ instrument has the most recent calibration label?”',[
    'What',
    'Which',
    'Whose',
    'Who'
  ],1,'“Which” is used to ask someone to select from a limited, identifiable set. The context explicitly provides two instruments.','avançada','choose which or what according to whether the choice set is limited','Use “what” without considering that the options are already specified and limited.','Look at the scope of the available choices: a known or limited set commonly takes “which”.','english-intermediate'],

  ['en-modals','Inglês','Modals and passive voice','could for a polite request','Choose the most appropriate polite request in a technical briefing:',[
    'Could you check the pressure gauge, please?',
    'Could you to check the pressure gauge, please?',
    'Could you checked the pressure gauge, please?',
    'Could you checking the pressure gauge, please?'
  ],0,'“Could” can make a request more polite and is followed by the base form of the verb without “to”: could you check.','intermediária','use could plus base verb to make a polite request','Add “to”, a past form or an -ing form after a modal auxiliary.','After a modal verb, use the bare infinitive: could check, should inspect, might fail.','english-basic'],
  ['en-modals','Inglês','Modals and passive voice','might for cautious possibility','A warning light has flickered twice, but the inspection is incomplete. Choose the most cautious statement:',[
    'The system must be damaged.',
    'The system might have a fault.',
    'The system cannot have a fault.',
    'The system is required to be damaged.'
  ],1,'“Might” expresses a possibility without claiming certainty. The evidence is incomplete, so “must” would be too strong and “cannot” would rule out a possibility without support.','avançada','express cautious possibility with modal verbs','Treat an uncertain indication as a certain deduction.','Match the strength of the modal verb to the strength of the evidence: may or might is weaker than must.','english-intermediate'],

  ['en-connectors','Inglês','Connectors and prepositions','otherwise to express the consequence of not following an instruction','Complete the instruction: “Save the calibration file now; ___, the latest measurements may be lost.”',[
    'furthermore',
    'otherwise',
    'although',
    'meanwhile'
  ],1,'“Otherwise” means “if not” and introduces the consequence that may occur when the instruction is not followed.','intermediária','interpret otherwise as a conditional consequence marker','Select an additive or contrastive connector although the second clause states a consequence of failing to act.','Paraphrase the sentence with “if you do not save the file”.','english-basic'],
  ['en-connectors','Inglês','Connectors and prepositions','furthermore as an additive discourse marker','Choose the best connector: “The calibration is accurate. ___, the procedure is reproducible across different units.” The second sentence adds another supporting point.',[
    'Nevertheless',
    'Furthermore',
    'Instead',
    'Otherwise'
  ],1,'“Furthermore” adds another point of support. “Nevertheless” signals contrast, “instead” signals replacement, and “otherwise” introduces a consequence or alternative condition.','avançada','interpret additive discourse markers in a technical argument','Confuse addition with contrast or consequence.','Identify the logical relation between the sentences before choosing the connector.','english-intermediate'],

  ['en-reported','Inglês','Reported speech and advanced usage','definite article with a previously identified location','Choose the correct article: “The team had booked hangar 3 for the inspection. After the briefing, the technicians returned to ___ hangar to finish the work.”',[
    'a',
    'an',
    'the',
    'no article'
  ],2,'The first sentence identifies a specific location: hangar 3. The later reference points back to that same known hangar, so the definite article “the” is required.','intermediária','use the definite article when referring back to a location already identified','Choose an indefinite article even though the location was identified earlier in the context.','Check whether the location is being introduced for the first time or refers back to a specific place already mentioned.','english-basic'],
  ['en-reported','Inglês','Reported speech and advanced usage','admit followed by a gerund in reported speech','The technician said: “I ignored the warning yesterday.” Choose the correct report:',[
    'The technician admitted to ignore the warning.',
    'The technician admitted ignoring the warning.',
    'The technician admitted ignore the warning.',
    'The technician admitted that ignoring the warning yesterday.'
  ],1,'“Admit” is commonly followed by a gerund when it introduces an action acknowledged by the speaker: admitted ignoring. The time reference remains clear in the reporting context.','avançada','use admit plus gerund to report an acknowledged action','Use a bare infinitive or a to-infinitive after “admit” in this pattern.','Learn reporting verbs with their preferred complements: admit doing, refuse to do, suggest doing.','english-intermediate']]
;

const mathematicsV53: V53Spec[] = [
  ['mat-algebra','Matemática','Álgebra','injectivity and surjectivity of a real function','Consider f: ℝ → ℝ defined by f(x)=x². Which statement is correct?',[
    'The function is both injective and surjective.',
    'The function is injective but not surjective.',
    'The function is surjective but not injective.',
    'The function is neither injective nor surjective.'
  ],3,'The function is not injective because f(−1)=f(1). It is not surjective onto ℝ because no real x produces a negative output. Therefore it has neither property.','intermediária','classify injectivity and surjectivity from a function rule and its stated sets','Ignore the codomain or assume that different inputs always produce different outputs.','Test injectivity with two distinct inputs and surjectivity by checking whether every codomain value is attained.'],
  ['mat-algebra','Matemática','Álgebra','domain and image of an absolute value function','For g(x)=|2x−6|, with domain ℝ and codomain ℝ, what are the domain and image of the function?',[
    'Domain ℝ and image [0,+∞).',
    'Domain [0,+∞) and image ℝ.',
    'Domain ℝ and image (−∞,0].',
    'Domain (0,+∞) and image [−6,+∞).'
  ],0,'The expression inside the absolute value is defined for every real x, so the domain is ℝ. Absolute values are never negative and reach zero at x=3; therefore the image is [0,+∞).','avançada','determine domain and image of a modulus function','Confuse the set of possible inputs with the set of outputs or allow a negative absolute value.','Find where the expression is defined, then calculate its minimum and whether the function is unbounded above.'],

  ['mat-analytic','Matemática','Geometria analítica','collinearity condition for three Cartesian points','The points A(1,2), B(3,6) and C(4,8) are given. What can be concluded about their positions?',[
    'They are collinear because they have the same slope between pairs.',
    'They form an equilateral triangle.',
    'They lie on a circle with center at the origin.',
    'They are non-collinear because their x-coordinates differ.'
  ],0,'The slope AB is (6−2)/(3−1)=2, and the slope AC is (8−2)/(4−1)=2. Equal slopes from A show that A, B and C lie on the same straight line.','intermediária','test collinearity of three points using slopes','Assume that distinct coordinates prevent points from being collinear.','Compare slopes formed with the same reference point, or evaluate the corresponding 3×3 determinant.'],
  ['mat-analytic','Matemática','Geometria analítica','angle between perpendicular lines from their slopes','Two non-vertical lines have slopes m₁=2 and m₂=−1/2. What is the angle between them?',[
    '0°',
    '45°',
    '90°',
    '135°'
  ],2,'The product of the slopes is 2·(−1/2)=−1. This is the condition for perpendicular non-vertical lines, so the angle is 90°.','avançada','identify perpendicularity and the angle between two lines from their slopes','Use the parallel condition (equal slopes) instead of the perpendicular condition.','Recall that two non-vertical lines are perpendicular when m₁m₂=−1.'],

  ['mat-geometria','Matemática','Geometria plana','angle bisector theorem in a triangle','In triangle ABC, AB=6 cm and AC=9 cm. The internal bisector of angle A meets side BC at D. What is the ratio BD/DC?',[
    '2/3',
    '3/2',
    '2/5',
    '3/5'
  ],0,'By the angle bisector theorem, BD/DC=AB/AC=6/9=2/3. The bisector divides the opposite side in the ratio of the adjacent sides.','intermediária','apply the internal angle bisector theorem in a triangle','Invert the ratio of the adjacent sides or compare segments with the wrong endpoints.','Match each segment on BC to the adjacent side from the same vertex before forming the ratio.'],
  ['mat-geometria','Matemática','Geometria plana','midline of a trapezoid from its parallel bases','A trapezoid has parallel bases measuring 12 cm and 8 cm. What is the length of its midline, the segment joining the midpoints of its non-parallel sides?',[
    '4 cm',
    '8 cm',
    '10 cm',
    '20 cm'
  ],2,'The trapezoid midline has length equal to the arithmetic mean of the bases: (12+8)/2=10 cm.','avançada','calculate the midline of a trapezoid','Use the difference between the bases or add both lengths without dividing by two.','Apply the formula m=(B+b)/2 and identify the two parallel bases.'],

  ['mat-progressions','Matemática','Progressões e funções','general term of an arithmetic progression','An arithmetic progression has first term a₁=5 and common difference r=3. What is its eighth term?',[
    '20',
    '24',
    '26',
    '29'
  ],2,'Use aₙ=a₁+(n−1)r because the eighth term is seven common differences beyond the first. Thus a₈=5+7·3=5+21=26.','intermediária','calculate a specified term of an arithmetic progression','Multiply the common difference by n instead of n−1.','Start with the first term and count only the seven intervals needed to reach the eighth term.'],
  ['mat-progressions','Matemática','Progressões e funções','general term of a geometric progression','A geometric progression begins with a₁=3 and has common ratio q=2. What is its sixth term?',[
    '48',
    '64',
    '96',
    '192'
  ],2,'Use aₙ=a₁·qⁿ⁻¹ because five ratio multiplications separate the first and sixth terms. Therefore a₆=3·2⁵=3·32=96.','avançada','calculate a specified term of a geometric progression','Use five multiplications but forget the initial term, or use n rather than n−1 as the exponent.','Count the number of ratio multiplications between the first term and the requested term.'],

  ['mat-spatial','Matemática','Geometria espacial','Euler relation for a convex polyhedron','A convex polyhedron has 6 vertices and 8 faces. How many edges does it have?',[
    '10',
    '12',
    '14',
    '16'
  ],1,'Euler’s relation for a convex polyhedron is V−E+F=2. Substituting 6−E+8=2 gives E=12.','intermediária','apply Euler’s relation among vertices edges and faces of a convex polyhedron','Add vertices and faces without applying the relation or change the sign of the edge count.','Write V−E+F=2 and isolate the unknown number of edges.'],
  ['mat-spatial','Matemática','Geometria espacial','volume of a hemisphere','A hemisphere has radius 3 cm. What is its volume?',[
    '9π cm³',
    '18π cm³',
    '27π cm³',
    '36π cm³'
  ],1,'The volume of a hemisphere is half the volume of a sphere: V=(1/2)(4/3·π·3³)=18π cm³.','avançada','calculate the volume of a hemisphere from its radius','Use the full sphere volume or the surface area formula instead of the volume formula.','Calculate the sphere volume first, then divide by two.'],

  ['mat-stats','Matemática','Estatística e probabilidade','mode from a discrete frequency table','A discrete frequency table lists values 2, 3, 4 and 5 with frequencies 3, 6, 9 and 2, respectively. What is the mode?',[
    '2',
    '3',
    '4',
    '5'
  ],2,'The mode is the value with the highest frequency. The largest frequency is 9, which corresponds to the value 4.','intermediária','identify the mode in a discrete frequency distribution','Choose the largest data value or calculate an average instead of locating the highest frequency.','Read the frequency row and select the value associated with the largest count.'],
  ['mat-stats','Matemática','Estatística e probabilidade','arithmetic mean from a frequency distribution','A frequency table contains the values 10, 12 and 15 with frequencies 2, 3 and 1. What is the arithmetic mean of the six observations?',[
    '11.0',
    '11.5',
    '11.83 approximately',
    '12.5'
  ],2,'The weighted sum is 10·2+12·3+15·1=71. The total frequency is 6, so the mean is 71/6≈11.83.','avançada','calculate the arithmetic mean from a frequency table','Average only the distinct values without considering how often each occurs.','Multiply each value by its frequency, add the products and divide by the total frequency.'],

  ['mat-trig','Matemática','Trigonometria','half-angle identity in the first quadrant','An angle θ lies in the first quadrant and cosθ=3/5. What is the value of sen(θ/2)?',[
    '√5/5',
    '2/5',
    '3/5',
    '4/5'
  ],0,'Use sen²(θ/2)=(1−cosθ)/2. Thus sen²(θ/2)=(1−3/5)/2=1/5. Since θ/2 is in the first quadrant, the sine is positive: √5/5.','intermediária','apply the half-angle identity and choose the correct sign from the quadrant','Use the plus sign from the cosine half-angle identity or choose a negative root without checking the quadrant.','Select the sign from the interval of θ/2 and then substitute the known cosine.'],
  ['mat-trig','Matemática','Trigonometria','coterminal arcs and conversion from degrees to radians','An angle measures 810°. Which angle in the interval from 0° inclusive to 360° exclusive is coterminal with it, and what is that angle in radians?',[
    '90° and π/2.',
    '180° and π.',
    '270° and 3π/2.',
    '360° and 2π.'
  ],0,'Subtract two full turns: 810°−720°=90°. Converting to radians gives 90°·π/180°=π/2.','avançada','reduce coterminal angles and convert degrees to radians','Subtract only one complete turn or use the wrong conversion factor between degrees and radians.','Reduce the angle modulo 360° and multiply the resulting degree measure by π/180°.']]
;

const physicsV53: V53Spec[] = [
  ['fis-cinematica','Física','Cinemática','tangential speed from angular velocity','A rotor has radius 0.40 m and rotates with angular velocity 5 rad/s. What is the tangential speed of a point on its rim?',[
    '0.8 m/s',
    '1.25 m/s',
    '2.0 m/s',
    '5.4 m/s'
  ],2,'Tangential speed is v=ωr. Substituting gives v=5·0.40=2.0 m/s.','intermediária','relate angular velocity to tangential speed in uniform circular motion','Divide the radius by angular velocity or confuse angular speed with linear speed.','Use v=ωr and keep angular velocity in rad/s and radius in metres.'],
  ['fis-cinematica','Física','Cinemática','acceleration as slope of a velocity-time graph','A velocity-time graph is a straight line that rises from 5 m/s to 17 m/s over 4 s. What is the acceleration represented by the graph?',[
    '2 m/s²',
    '3 m/s²',
    '4 m/s²',
    '5.5 m/s²'
  ],1,'Acceleration is the slope of the velocity-time graph: a=Δv/Δt=(17−5)/4=3 m/s². The area under this graph would represent displacement, not acceleration.','avançada','interpret the slope of a velocity-time graph as acceleration','Calculate the graph area or divide velocity by time without subtracting the initial velocity.','For a straight segment in a v-t graph, calculate the change in velocity divided by the elapsed time.'],

  ['fis-dinamica','Física','Dinâmica','Newton universal law of gravitation','Two bodies have masses 1,000 kg and 2,000 kg and are separated by 10 m. Using G=6.67×10⁻¹¹ N·m²/kg², what is the gravitational force between them?',[
    '1.334×10⁻⁷ N',
    '1.334×10⁻⁶ N',
    '1.334×10⁻⁵ N',
    '1.334×10⁻⁴ N'
  ],1,'Newton’s law gives F=Gm₁m₂/r². Substituting yields 6.67×10⁻¹¹·(2×10⁶)/100=1.334×10⁻⁶ N.','intermediária','calculate gravitational attraction between two point masses','Multiply by the distance instead of dividing by its square, or use the product of masses incorrectly.','Substitute both masses and square the separation before applying the gravitational constant.'],
  ['fis-dinamica','Física','Dinâmica','Kepler third law and orbital period ratio','A satellite moves in a circular orbit with radius four times the radius of another satellite’s orbit around the same central body. According to Kepler’s third law, how does its orbital period compare?',[
    'It is twice as long.',
    'It is four times as long.',
    'It is six times as long.',
    'It is eight times as long.'
  ],3,'Kepler’s third law states T² is proportional to r³. If the orbital radius is multiplied by 4, the period is multiplied by √(4³)=√64=8.','avançada','apply Kepler’s third law to compare orbital periods','Assume the period is directly proportional to radius or forget to take the square root.','Form the ratio T₂/T₁=(r₂/r₁)³ᐟ² for satellites orbiting the same central body.'],

  ['fis-eletrica','Física','Eletricidade e magnetismo','equivalent capacitance of capacitors in series','Two capacitors of 6 μF and 3 μF are connected in series. What is their equivalent capacitance?',[
    '1 μF',
    '2 μF',
    '4.5 μF',
    '9 μF'
  ],1,'For capacitors in series, 1/Ceq=1/C₁+1/C₂. Therefore Ceq=(6·3)/(6+3)=18/9=2 μF.','intermediária','calculate equivalent capacitance in a series association','Add capacitances as if they were resistors in parallel.','For a series association, add the reciprocals and invert the result.'],
  ['fis-eletrica','Física','Eletricidade e magnetismo','electric field shielding in electrostatic equilibrium','A hollow conducting enclosure is in electrostatic equilibrium and contains no charge inside its cavity. Which statement best describes the electric field inside the conducting material?',[
    'It is zero.',
    'It is always equal to the external field.',
    'It increases with the thickness of the conductor.',
    'It points toward the centre of the cavity.'
  ],0,'In electrostatic equilibrium, free charges redistribute until the electric field inside the conducting material is zero. This is the basis of electrostatic shielding; the statement concerns the conductor itself and an empty cavity.','avançada','explain electrostatic shielding and the electric field inside a conductor at equilibrium','Confuse the field inside the conducting material with the external field or with a cavity containing an internal charge.','Recall that mobile charges in a conductor rearrange until the internal field in the material vanishes.'],

  ['fis-energia','Física','Trabalho, energia e potência','conservation of momentum in a recoil explosion','A 4 kg object initially at rest explodes into two fragments. A 1 kg fragment moves to the right at 8 m/s. What is the velocity of the 3 kg fragment?',[
    '8/3 m/s to the right.',
    '8/3 m/s to the left.',
    '8 m/s to the left.',
    '24 m/s to the right.'
  ],1,'Initial momentum is zero. Conservation gives 1·8+3v=0, so v=−8/3 m/s. The negative sign means the heavier fragment moves to the left.','intermediária','apply conservation of linear momentum to an explosion from rest','Assume both fragments move in the original direction or conserve kinetic energy instead of momentum.','Choose one direction as positive and set total final momentum equal to the initial zero momentum.'],
  ['fis-energia','Física','Trabalho, energia e potência','instantaneous power from force and velocity','A constant force of 30 N acts parallel to an object’s velocity of 4 m/s. What is the instantaneous power delivered by the force?',[
    '7.5 W',
    '34 W',
    '120 W',
    '240 W'
  ],2,'Instantaneous power is P=F·v when force and velocity are parallel. Thus P=30·4=120 W.','avançada','calculate instantaneous mechanical power from force and velocity','Divide force by velocity or use work per time without relating the vectors.','Use P=Fv cosθ; here θ=0°, so the cosine is one.'],

  ['fis-fluidos','Física','Fluidos','Torricelli barometer and atmospheric pressure','A mercury barometer shows a column height of 0.75 m. Take mercury density as 13,600 kg/m³ and g=10 m/s². What atmospheric pressure does the column indicate?',[
    '10,200 Pa',
    '34,000 Pa',
    '102,000 Pa',
    '136,000 Pa'
  ],2,'The atmospheric pressure is p=ρgh=13,600·10·0.75=102,000 Pa. The barometer balances atmospheric pressure against the hydrostatic pressure of the mercury column.','intermediária','calculate atmospheric pressure from a mercury barometer','Use the density of water or forget the height of the mercury column.','Identify the barometer fluid and apply p=ρgh using SI units.'],
  ['fis-fluidos','Física','Fluidos','hydrostatic pressure in a tank with two liquid layers','A tank contains two immiscible liquid layers. The upper layer has density 800 kg/m³ and thickness 0.50 m; the lower layer has density 1,000 kg/m³ and thickness 1.0 m. With g=10 m/s², what is the gauge pressure at the bottom?',[
    '8,000 Pa',
    '10,000 Pa',
    '12,000 Pa',
    '14,000 Pa'
  ],3,'The gauge pressure is the sum of the pressure contributions of both layers: p=ρ₁gh₁+ρ₂gh₂=800·10·0.5+1,000·10·1=4,000+10,000=14,000 Pa.','avançada','sum hydrostatic pressure contributions from layered immiscible fluids','Use only the density of the lower fluid or use the total depth with one density.','Calculate ρgh for each layer separately and add the pressure differences.'],

  ['fis-termica','Física','Calor e termodinâmica','heat conduction rate through a plane wall','A wall has thermal conductivity 200 W/(m·K), area 0.01 m², thickness 0.50 m and temperature difference 20 K. What is the steady heat-transfer rate through it?',[
    '8 W',
    '40 W',
    '80 W',
    '200 W'
  ],2,'For steady one-dimensional conduction, the rate is P=kAΔT/L. Substituting gives 200·0.01·20/0.50=80 W.','intermediária','calculate heat-transfer rate by conduction through a plane layer','Multiply by thickness instead of dividing by it, or use temperature Celsius values as a difference in a mismatched unit.','Apply P=kAΔT/L and check that conductivity, area, length and temperature difference use compatible SI units.'],
  ['fis-termica','Física','Calor e termodinâmica','volume expansion using the volumetric coefficient','A solid has initial volume 2.0×10⁻³ m³ and linear expansion coefficient α=1.0×10⁻⁵ °C⁻¹. If its temperature rises by 100°C, what is its approximate volume increase?',[
    '2.0×10⁻⁶ m³',
    '4.0×10⁻⁶ m³',
    '6.0×10⁻⁶ m³',
    '2.0×10⁻⁵ m³'
  ],2,'For an isotropic solid, the volumetric coefficient is approximately β=3α=3.0×10⁻⁵ °C⁻¹. Then ΔV=βV₀ΔT=3.0×10⁻⁵·2.0×10⁻³·100=6.0×10⁻⁶ m³.','avançada','relate linear and volumetric expansion coefficients for a solid','Use the linear coefficient directly in the volume formula or omit the factor of three.','For an isotropic solid and small temperature changes, use β≈3α before calculating ΔV.'],

  ['fis-ondas','Física','Ondas e óptica','period of a mass-spring simple harmonic oscillator','A 0.25 kg mass is attached to an ideal spring with stiffness 100 N/m. What is the oscillation period?',[
    '0.10 s',
    '0.20 s',
    '0.31 s approximately',
    '0.50 s'
  ],2,'For an ideal mass-spring oscillator, T=2π√(m/k). Thus T=2π√(0.25/100)=2π·0.05=0.10π≈0.314 s.','intermediária','calculate the period of simple harmonic motion in a mass-spring system','Use the pendulum expression or invert the ratio of mass and spring stiffness.','Use T=2π√(m/k), keeping mass in kilograms and stiffness in N/m.'],
  ['fis-ondas','Física','Ondas e óptica','fundamental frequency of a tube closed at one end','A tube is closed at one end and has length 0.85 m. If the speed of sound is 340 m/s, what is the fundamental frequency?',[
    '50 Hz',
    '100 Hz',
    '200 Hz',
    '400 Hz'
  ],1,'For a tube closed at one end, the fundamental mode has wavelength λ=4L=3.4 m. Therefore f=v/λ=340/3.4=100 Hz.','avançada','calculate the fundamental resonance frequency of a tube closed at one end','Use the half-wavelength condition for an open-open tube or confuse tube length with wavelength.','Remember that the fundamental mode of a closed-open tube has L=λ/4.']]
;

export const internationalQuestionsV53 = [
  ...makeV53Set('pt', portugueseV53, officialBasis),
  ...makeV53Set('en', englishV53, officialBasis),
  ...makeV53Set('math', mathematicsV53, officialBasis),
  ...makeV53Set('physics', physicsV53, officialBasis)
];

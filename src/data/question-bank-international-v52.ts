import type { RadarQuestion } from './question-bank.ts';

type V52Spec = [
  string, RadarQuestion['subject'], string, string, string, string[], number, string,
  NonNullable<RadarQuestion['difficulty']>, string, string, string
];

function makeV52Set(prefix: string, specs: V52Spec[], sourceBasis: string): RadarQuestion[] {
  return specs.map((s, index) => {
    const [contentId, subject, topic, subtopic, prompt, options, answer, explanation, difficulty, skill, commonError, reviewHint] = s;
    return {
      id: 'int-v52-' + prefix + '-' + (index + 1),
      subject, topic, subtopic, prompt, options, answer, explanation, difficulty,
      origin: 'autoral/similar',
      source: 'Questão original do RADAR EEAR, elaborada para praticar competências do programa CFS 2/2027. Não é questão oficial da FAB/EEAR e não reproduz item de plataforma externa.',
      sourceBasis, skill, commonError,
      whyWrong: 'Os distratores representam confusões plausíveis entre conceitos próximos, relações lógicas, regras ou procedimentos. A resolução explicita a evidência ou operação que valida o gabarito.',
      reviewHint, contentId
    };
  });
}

const editorialBasis = 'Matriz do Anexo IV do CFS 2/2027 e guias locais do RADAR: escopo e habilidade foram conferidos; enunciado, contexto, valores, alternativas e resolução foram redigidos originalmente nesta versão.';

const portugueseV52: V52Spec[] = [
  ['pt-leitura','Português','Interpretação','pressuposição acionada por voltar a','Leia: “Depois de uma pausa de dois meses, a equipe voltou a publicar os boletins semanais.” O emprego de “voltou a publicar” permite pressupor que a equipe:',[
    'nunca havia produzido boletins semanais.',
    'já publicava boletins semanais antes da pausa.',
    'publicou boletins diariamente durante os dois meses.',
    'decidiu encerrar definitivamente a publicação.'
  ],1,'O verbo “voltar” em uma construção aspectual pressupõe a ocorrência anterior da ação. A informação nova é a retomada após uma interrupção; a publicação semanal já existia antes da pausa.','intermediária','identificar pressupostos desencadeados por verbos aspectuais','Tratar a oração apenas como informação futura e ignorar o que “voltar a” pressupõe.','Substitua “voltou a publicar” por “retomou a publicação” e identifique a informação que precisa ser verdadeira para a frase fazer sentido.'],
  ['pt-leitura','Português','Interpretação','distinção entre dado verificável e avaliação','Um relatório informa: “O tempo médio de inspeção caiu de 50 para 42 minutos. Para a coordenação, o resultado ainda é insuficiente.” Qual alternativa separa corretamente dado e avaliação?',[
    'A queda de oito minutos é uma opinião; considerar o resultado insuficiente é um dado medido.',
    'As duas afirmações são opiniões, pois foram reunidas em um relatório.',
    'A redução de 50 para 42 minutos é um dado quantificável; “insuficiente” expressa avaliação da coordenação.',
    'A avaliação comprova que o tempo médio aumentou.'
  ],2,'A comparação entre 50 e 42 minutos pode ser conferida por medição. Já “insuficiente” depende de um critério avaliativo da coordenação, que não foi definido numericamente no trecho.','avançada','distinguir informação mensurável de julgamento de valor em texto informativo','Confundir a presença de números com prova de todas as conclusões apresentadas no texto.','Procure separar valores que podem ser medidos de adjetivos avaliativos e pergunte qual critério os justificaria.'],

  ['pt-gramatica','Português','Gramática','plural de substantivo composto verbo mais substantivo','Assinale a forma plural adequada de “guarda-chuva” na frase: “Foram distribuídos novos ___ aos participantes.”',[
    'guardas-chuva',
    'guarda-chuvas',
    'guardas-chuvas',
    'guarda-chuvaes'
  ],1,'Em compostos formados por verbo seguido de substantivo, o verbo permanece invariável e o substantivo vai ao plural: guarda-chuvas.','intermediária','flexionar substantivos compostos conforme a classe dos elementos','Pluralizar os dois elementos sem observar que o primeiro funciona como verbo.','Identifique a classe gramatical de cada parte do composto antes de aplicar a flexão.'],
  ['pt-gramatica','Português','Gramática','flexão de adjetivo composto de cor','Complete conforme a norma-padrão: “A comissão analisou duas faixas ___ na sinalização do hangar.”',[
    'azul-escura',
    'azuis-escura',
    'azul-escuras',
    'azuis-escuras'
  ],2,'Em adjetivos compostos que indicam cor, em regra apenas o último elemento varia: “faixas azul-escuras”. O substantivo feminino plural exige a flexão de “escuras”, enquanto “azul” permanece invariável nesse composto.','avançada','aplicar a flexão de número em adjetivo composto de cor','Flexionar os dois elementos do composto como se fossem adjetivos independentes.','Observe se a cor é expressa por um adjetivo composto e aplique a regra de flexão do último elemento.'],

  ['pt-sintaxe','Português','Sintaxe','vocativo e isolamento por vírgula','Na frase “Candidatos, confiram os dados antes de enviar o formulário”, o termo “Candidatos” exerce a função de:',[
    'sujeito simples de “confiram”.',
    'objeto direto do verbo “confiram”.',
    'vocativo, pois nomeia os interlocutores a quem se dirige a ordem.',
    'aposto explicativo de “dados”.'
  ],2,'O sujeito de “confiram” é oculto (“vocês”). “Candidatos” é o chamamento dirigido aos interlocutores, separado por vírgula; portanto, é vocativo.','intermediária','distinguir vocativo de sujeito em período imperativo','Supor que o primeiro substantivo da frase é necessariamente o sujeito do verbo.','Localize o sujeito da forma verbal e observe se o termo isolado por vírgula apenas chama o interlocutor.'],
  ['pt-sintaxe','Português','Sintaxe','aposto explicativo de identificação','Em “A aeronave, modelo utilizado no treinamento básico, passou por revisão”, a expressão “modelo utilizado no treinamento básico” funciona como:',[
    'vocativo que chama a aeronave.',
    'aposto explicativo que esclarece o referente “a aeronave”.',
    'objeto indireto de “passou”.',
    'adjunto adverbial de tempo.'
  ],1,'A expressão entre vírgulas renomeia e acrescenta uma explicação sobre “a aeronave”. Não é complemento exigido pelo verbo nem chamamento ao interlocutor: é aposto explicativo.','avançada','reconhecer aposto explicativo e sua pontuação','Classificar a expressão como oração subordinada só porque acrescenta uma informação.','Verifique se o segmento pode ser retirado sem romper a estrutura sintática e se ele explica um termo anterior.'],

  ['pt-concordancia','Português','Concordância','concordância verbal com porcentagem e núcleo plural','Complete conforme a concordância: “32% dos equipamentos ___ revisados antes da liberação.”',[
    'foram',
    'foi',
    'era',
    'seria'
  ],0,'Quando a expressão percentual vem acompanhada de um nome plural, a concordância pode ser feita com esse núcleo: “32% dos equipamentos foram revisados”. A forma plural é adequada nesta construção.','intermediária','estabelecer concordância verbal com expressão percentual e complemento plural','Concordar automaticamente com o número percentual sem observar o substantivo que o acompanha.','Localize o núcleo nominal após “de”: equipamentos está no plural e orienta a concordância desta frase.'],
  ['pt-concordancia','Português','Concordância','concordância de obrigado com o enunciador','Em uma situação formal, uma candidata agradece ao instrutor e diz: “Muito ___ pela orientação.” A forma adequada é:',[
    'obrigado',
    'obrigada',
    'obrigados',
    'obrigadas'
  ],1,'Quando usado como fórmula de agradecimento, “obrigado/obrigada” concorda com a pessoa que agradece. Como a enunciadora é uma candidata, a forma adequada é “obrigada”.','avançada','estabelecer concordância nominal de obrigado conforme o referente','Fazer a expressão concordar com a pessoa que recebe o agradecimento, e não com quem o formula.','Pergunte quem está dizendo “obrigado”; a concordância acompanha o enunciador.'],

  ['pt-regencia','Português','Regência e crase','regência do verbo preferir em comparação','Assinale a construção adequada à regência tradicional do verbo “preferir”:',[
    'A candidata prefere revisar do que improvisar.',
    'A candidata prefere mais revisar a improvisar.',
    'A candidata prefere revisar a improvisar.',
    'A candidata prefere revisar que improvisar.'
  ],2,'“Preferir” estabelece a relação “preferir algo a outra coisa”. A norma-padrão tradicional evita reforços como “mais” e a correlação “do que” nesse emprego.','intermediária','aplicar a regência de preferir em estruturas comparativas','Transferir para “preferir” a construção comparativa “mais… do que”.','Memorize a estrutura preferir X a Y e verifique se não foi acrescentado um intensificador desnecessário.'],
  ['pt-regencia','Português','Regência e crase','regência de simpatizar com','Complete conforme a regência tradicional: “Os novos integrantes simpatizaram ___ a equipe de manutenção.”',[
    'a',
    'com',
    'de',
    'por'
  ],1,'O verbo “simpatizar”, assim como “antipatizar”, rege a preposição “com”: simpatizar com alguém. Não se emprega, na norma-padrão, a forma pronominal “simpatizar-se” nessa construção.','avançada','identificar a preposição exigida pelo verbo simpatizar','Escolher a preposição por analogia com verbos de sentido próximo, sem consultar a regência do verbo usado.','Associe o verbo “simpatizar” à construção fixa “simpatizar com”.'],

  ['pt-semantica','Português','Semântica e léxico','catacrese em denominação convencional','Na expressão “braço da cadeira”, a palavra “braço” designa uma parte do móvel por falta de um termo literal mais específico e por uso convencional. Esse emprego é exemplo de:',[
    'catacrese.',
    'hipérbole.',
    'antítese.',
    'onomatopeia.'
  ],0,'Catacrese é a extensão convencional de um termo para nomear algo que não possui denominação literal específica de uso corrente, como “braço da cadeira” ou “pé da mesa”.','intermediária','reconhecer catacrese em expressões lexicalizadas','Classificar toda transferência de sentido como metáfora expressiva, sem considerar a ausência de termo específico.','Pergunte se a expressão nomeia convencionalmente uma parte/objeto para a qual não há palavra literal usual.'],
  ['pt-semantica','Português','Semântica e léxico','paronomásia por aproximação sonora','A frase “O cavaleiro cumprimentou o cavalheiro” aproxima palavras de forma sonora semelhante, mas com significados diferentes. O recurso expressivo predominante é:',[
    'paronomásia.',
    'eufemismo.',
    'metonímia.',
    'pleonasmo.'
  ],0,'Paronomásia aproxima palavras de sonoridade semelhante, mas significados diferentes. “Cavaleiro” designa quem cavalga; “cavalheiro” designa um homem cortês.','avançada','identificar paronomásia e distinguir parônimos','Confundir semelhança sonora com identidade de significado ou com repetição redundante.','Compare a forma sonora e o significado das palavras aproximadas no enunciado.'],

  ['pt-ortografia','Português','Ortografia e recursos expressivos','acentuação de hiato com i ou u tônico','Assinale a alternativa em que todas as palavras estão corretamente acentuadas segundo a regra do hiato:',[
    'baú, saída, país.',
    'bau, saída, pais.',
    'baú, saïda, país.',
    'baú, saída, raíz.'
  ],0,'Acentuam-se “i” e “u” tônicos em hiato quando formam sílaba sozinhos ou acompanhados de “s”: ba-ú, sa-í-da, pa-ís. “Raiz” não recebe acento porque o “i” não fica sozinho nem seguido de “s” na sílaba.','intermediária','aplicar a regra de acentuação do hiato','Acentuar toda sequência de vogais sem verificar tonicidade, divisão silábica e contexto.','Separe as sílabas e confira se o i/u tônico forma hiato e fica sozinho ou com s.'],
  ['pt-ortografia','Português','Ortografia e recursos expressivos','uso de parônimos ratificar e retificar','Complete corretamente: “O setor precisou ___ o valor digitado antes de a chefia ___ o relatório.”',[
    'ratificar / retificar',
    'retificar / ratificar',
    'ratificar / ratificar',
    'retificar / retificar'
  ],1,'“Retificar” significa corrigir ou ajustar; por isso, o setor retifica o valor. “Ratificar” significa confirmar ou validar; por isso, a chefia ratifica o relatório.','avançada','distinguir parônimos de grafia e sentido próximos','Escolher a palavra apenas pela semelhança gráfica, sem conferir a relação semântica exigida pela frase.','Substitua cada lacuna por “corrigir” ou “confirmar” e escolha o verbo correspondente.']]
;

const englishV52: V52Spec[] = [
  ['en-reading','Inglês','Reading','logical scope of not every in a passage','Read: “Not every trainee completed the optional workshop, although all participants received the schedule.” What can be concluded?',[
    'No trainee received the schedule.',
    'At least one trainee did not complete the optional workshop.',
    'Every trainee completed the workshop.',
    'Only trainees who completed the workshop received the schedule.'
  ],1,'“Not every” denies that the statement applies to all members; it means at least one exception exists. The second clause separately states that all participants received the schedule.','intermediária','interpret the logical scope of quantifiers in an English text','Read “not every” as if it meant “none” or allow the second clause to change its scope.','Translate the quantifier carefully: “not all” means one or more exceptions, not zero members.'],
  ['en-reading','Inglês','Reading','distinguishing reported evidence from author recommendation','Read: “The trial involved two stations and showed fewer interruptions. The authors recommend a longer study before adopting the procedure nationwide.” Which statement is supported?',[
    'The procedure has already been proven effective in every station.',
    'The authors reject any further evaluation.',
    'The small trial showed fewer interruptions, but the authors call for broader evaluation.',
    'The trial measured nationwide performance over several years.'
  ],2,'The first sentence reports a limited result from two stations. The second recommends a longer study, so the text does not support a nationwide guarantee or a rejection of further evaluation.','avançada','identify the limits of evidence and a recommendation in a short technical passage','Turn a limited trial into a universal conclusion or confuse a recommendation with a measured result.','Separate the scope of the observed trial from the authors’ suggested next step.'],

  ['en-vocabulary','Inglês','Vocabulary','transitive and intransitive uses of raise and rise','Choose the correct words: “The technician ___ the platform, and the temperature ___ slowly during the test.”',[
    'rose / raised',
    'raised / rose',
    'raised / raised',
    'rose / rose'
  ],1,'“Raise” is normally transitive: someone raises something. “Rise” is intransitive: something rises. Thus the technician raised the platform, and the temperature rose.','intermediária','distinguish raise and rise by transitivity','Choose the verb by the general idea of upward movement and ignore whether it takes a direct object.','Check whether a direct object follows the verb: raise something; something rises.'],
  ['en-vocabulary','Inglês','Vocabulary','borrow and lend from opposite viewpoints','A trainee needs a field manual. The librarian can ___ the manual to the trainee, and the trainee can ___ it for a week.',[
    'lend / borrow',
    'borrow / lend',
    'borrow / borrow',
    'lend / lend'
  ],0,'The librarian gives the manual, so the librarian lends it. The trainee receives and uses it temporarily, so the trainee borrows it.','avançada','select borrow and lend according to the direction of transfer','Treat the two verbs as interchangeable translations of “emprestar”.','Fix the point of view: the receiver borrows; the giver lends.'],

  ['en-tenses','Inglês','Verb tenses','past perfect continuous for duration before a past event','Complete: “The mechanics were exhausted because they ___ the engine for six hours before the fault was found.”',[
    'had been inspecting',
    'have inspected',
    'will be inspecting',
    'are inspecting'
  ],0,'The past perfect continuous (“had been inspecting”) expresses an activity continuing for a period before another past event (“the fault was found”). The duration “for six hours” reinforces the ongoing process.','intermediária','use the past perfect continuous to describe duration before a past reference point','Use the simple past even though the sentence emphasizes duration before a later past event.','Locate the later past event first, then choose the tense for the activity that had been continuing before it.'],
  ['en-tenses','Inglês','Verb tenses','future continuous at a specified future time','At 10 a.m. tomorrow, the maintenance team ___ the cooling system. Choose the form that emphasizes an activity in progress at that time.',[
    'will have inspected',
    'will be inspecting',
    'has inspected',
    'was inspecting'
  ],1,'The future continuous, “will be inspecting”, describes an action that will be in progress at a specific future time. “Will have inspected” would present the inspection as completed by a future deadline.','avançada','distinguish future continuous from future perfect','Choose the future perfect merely because a deadline or future time is mentioned.','Look for whether the sentence emphasizes an ongoing action at a future moment or completion before it.'],

  ['en-pronouns','Inglês','Pronouns and determiners','substitution with one and ones','The first checklist is outdated. Please use the updated ___. Choose the correct replacement.',[
    'one',
    'ones',
    'them',
    'itself'
  ],0,'“One” replaces a singular countable noun already mentioned (“checklist”) to avoid repetition. “Ones” would replace a plural noun.','intermediária','use one/ones as nominal substitutes','Choose a plural substitute even though the noun being replaced is singular.','Identify the number of the noun being replaced before selecting one or ones.'],
  ['en-pronouns','Inglês','Pronouns and determiners','singular agreement with indefinite pronouns ending in body','During the briefing, the instructor wants to refer to all trainees without naming anyone individually. Choose the grammatically correct sentence:',[
    'Everybody have submitted their forms.',
    'Everybody has submitted the form assigned to them.',
    'Everybody are submitting the forms.',
    'Everybody were informed yesterday.'
  ],1,'“Everybody” is grammatically singular and takes “has”. The pronoun “them” can be used as a singular, gender-neutral reference in contemporary English.','avançada','apply singular verb agreement with indefinite pronouns','Make the verb plural because the pronoun refers to many people.','Separate grammatical number from real-world number: everybody takes a singular verb.'],

  ['en-modals','Inglês','Modals and passive voice','be supposed to for expected procedure','According to the maintenance instructions, all pressure readings ___ recorded before the valve is opened.',[
    'are supposed to be',
    'supposed to being',
    'are supposed being',
    'are suppose to be'
  ],0,'“Be supposed to” expresses an expectation or prescribed procedure. The passive infinitive “be recorded” is needed because the readings receive the action.','intermediária','use be supposed to with a passive infinitive','Omit the finite form of “be” or use an active form when the subject receives the action.','Use the pattern subject + be supposed to + base verb; add “be” before a past participle for the passive.'],
  ['en-modals','Inglês','Modals and passive voice','had better for strong advice and warning','The warning light is flashing. You ___ switch off the equipment immediately.',[
    'had better',
    'would rather',
    'are able to',
    'used to'
  ],0,'“Had better” introduces strong advice, often with an implied negative consequence if it is ignored. It is followed by the base form “switch”.','avançada','interpret had better as urgent advice or warning','Confuse a warning with a preference (“would rather”) or a past habit (“used to”).','Look at the risk in the context and remember the structure had better + base verb.'],

  ['en-connectors','Inglês','Connectors and prepositions','as soon as for immediate sequence','Choose the best connector: “___ the inspection is complete, the supervisor will sign the release form.” The signature follows immediately after completion.',[
    'As soon as',
    'Even though',
    'In case',
    'Unless'
  ],0,'“As soon as” introduces the time at which the next action follows immediately. The sentence expresses sequence, not contrast, precaution or a negative condition.','intermediária','select a temporal connector expressing immediate succession','Choose a connector based only on its frequency rather than the relation between the clauses.','Ask whether the second event happens immediately after, despite, in case of, or only if the first event occurs.'],
  ['en-connectors','Inglês','Connectors and prepositions','so as to introducing purpose with infinitive','The lights were dimmed ___ improve visibility on the display.',[
    'so as to',
    'because',
    'although',
    'whereas'
  ],0,'“So as to” introduces purpose and is followed by the base form of a verb (“improve”). “Because” would require a clause or noun phrase, while the other options express contrast.','avançada','express purpose with so as to plus infinitive','Use a causal or contrastive connector when the sentence states the intended result of an action.','Identify the intended action: “in order to improve” is a reliable paraphrase of “so as to improve”.'],

  ['en-reported','Inglês','Reported speech and advanced usage','reporting verbs say and tell with object patterns','Choose the correct reported sentence: “The instructor ___ the candidates that the schedule had changed.”',[
    'said',
    'told',
    'spoke',
    'explained'
  ],1,'“Tell” normally takes a person as its direct object: tell someone something. “Say” does not take the listener directly in the same way; it would be “said to the candidates”.','intermediária','distinguish the complementation patterns of say and tell','Use say directly before a person without the required “to”.','Check whether the listener appears as a direct object (tell someone) or after “to” (say to someone).'],
  ['en-reported','Inglês','Reported speech and advanced usage','reporting verb offer followed by a to infinitive','The technician said: “I can replace the filter for you.” Choose the correct reported statement.',[
    'The technician offered replacing the filter for the customer.',
    'The technician offered to replace the filter for the customer.',
    'The technician offered replace the filter for the customer.',
    'The technician offered that replace the filter for the customer.'
  ],1,'The reporting verb “offer” is followed by a to-infinitive when it introduces an action the speaker volunteers to perform: offered to replace.','avançada','report an offer using offer plus to-infinitive','Use a gerund or bare infinitive after “offer” in this reporting pattern.','Remember the pattern offer to do something when a person volunteers to perform an action.']]
;

const mathematicsV52: V52Spec[] = [
  ['mat-algebra','Matemática','Álgebra','product of complex numbers in algebraic form','Let z₁ = 2 + 3i and z₂ = 1 − 2i. What is the product z₁z₂ in algebraic form?',[
    '8 − i',
    '8 + i',
    '−4 − i',
    '−4 + 7i'
  ],0,'Expand: (2+3i)(1−2i)=2−4i+3i−6i². Since i²=−1, the last term is +6, giving 8−i.','intermediária','multiply complex numbers and use i² = −1','Treat i² as +1 or combine real and imaginary terms incorrectly.','Apply distributivity first, then replace i² with −1 before collecting terms.'],
  ['mat-algebra','Matemática','Álgebra','inverse of a two by two matrix','For the matrix A = [[2,1],[5,3]], which matrix represents its inverse A⁻¹?',[
    '[[3,−1],[−5,2]]',
    '[[2,−1],[−5,3]]',
    '[[3,1],[5,2]]',
    '[[1,−3],[2,5]]'
  ],0,'The determinant is 2·3−1·5=1. The inverse is 1/det(A) times [[d,−b],[−c,a]], hence [[3,−1],[−5,2]].','avançada','compute the inverse of a nonsingular 2×2 matrix','Swap the diagonal entries but forget to change the signs of the off-diagonal entries.','Calculate the determinant, form the adjugate matrix and divide every entry by the determinant.'],

  ['mat-analytic','Matemática','Geometria analítica','midpoint of a segment in the Cartesian plane','The endpoints of a segment are A(−4, 6) and B(8, −2). What are the coordinates of its midpoint?',[
    '(2, 2)',
    '(4, 4)',
    '(−2, 2)',
    '(2, −4)'
  ],0,'The midpoint is the average of each coordinate: ((−4+8)/2, (6−2)/2)=(2,2).','intermediária','calculate the midpoint of a segment from its endpoints','Subtract coordinates or average x and y values in the wrong order.','Average the two x-coordinates and, separately, the two y-coordinates.'],
  ['mat-analytic','Matemática','Geometria analítica','equation of a line through two distinct points','Find the equation of the line passing through P(1, 2) and Q(3, 6).',[
    'y = x + 1',
    'y = 2x',
    'y = 2x + 1',
    'y = 3x − 1'
  ],1,'The slope is (6−2)/(3−1)=2. Using y−2=2(x−1), we obtain y=2x.','avançada','obtain a line equation from two points','Use only one coordinate or compute the slope with reversed, inconsistent differences.','Calculate the slope with the same point order in numerator and denominator, then substitute one point.'],

  ['mat-geometria','Matemática','Geometria plana','Thales theorem with parallel transversals','Three parallel lines cut two transversals. On the first transversal, the consecutive segments measure 4 cm and 6 cm; on the second, the corresponding first segment is 10 cm. What is the length of the corresponding second segment?',[
    '12 cm',
    '15 cm',
    '16 cm',
    '18 cm'
  ],1,'By Thales’ theorem, corresponding segments are proportional: 4/6=10/x. Thus 4x=60 and x=15 cm.','intermediária','apply proportionality of segments cut by parallel lines','Compare non-corresponding segments or invert only one side of the proportion.','Pair the intervals in the same order on both transversals before writing the proportion.'],
  ['mat-geometria','Matemática','Geometria plana','area of a trapezoid from parallel bases and height','A trapezoid has parallel bases of 9 cm and 15 cm and height 7 cm. What is its area?',[
    '72 cm²',
    '84 cm²',
    '96 cm²',
    '105 cm²'
  ],1,'The area is the average of the parallel bases multiplied by the height: A=((9+15)/2)·7=12·7=84 cm².','avançada','calculate trapezoid area using its two parallel bases','Add both bases but forget to divide by two, or use a slanted side as the height.','Use the perpendicular distance between the bases, not the length of a non-parallel side.'],

  ['mat-progressions','Matemática','Progressões e funções','vertex and maximum of a quadratic function','For f(x)=−2x²+8x+1, what is the maximum value of the function?',[
    '1',
    '5',
    '8',
    '9'
  ],3,'The parabola opens downward because a=−2. Its vertex has x=−b/(2a)=−8/(−4)=2, and f(2)=−8+16+1=9. The maximum value is 9.','intermediária','find the vertex and maximum value of a quadratic function','Compute only the x-coordinate of the vertex or substitute it incorrectly.','Find x_v=−b/(2a) and then evaluate f(x_v); for a<0 the vertex is a maximum.'],
  ['mat-progressions','Matemática','Progressões e funções','exponential growth from a constant percentage rate','A quantity starts at 200 and increases by 10% at the end of each period. What is its value after two periods, assuming compound growth?',[
    '220',
    '240',
    '242',
    '260'
  ],2,'Compound growth multiplies by 1.10 in each period: 200·(1.10)²=200·1.21=242. Adding 10% of the original value twice would incorrectly treat the growth as simple.','avançada','model repeated percentage growth with an exponential function','Apply the percentage only to the initial value in every period.','Use the multiplicative factor 1+r once for each period.'],

  ['mat-spatial','Matemática','Geometria espacial','volume of a triangular prism','A right triangular prism has a triangular base with base 6 cm and height 4 cm. Its length is 10 cm. What is its volume?',[
    '60 cm³',
    '100 cm³',
    '120 cm³',
    '240 cm³'
  ],2,'The triangular base area is (6·4)/2=12 cm². The prism volume is base area times length: 12·10=120 cm³.','intermediária','calculate prism volume from the area of its polygonal base','Use the perimeter of the triangular base or forget the factor one-half in its area.','Calculate the two-dimensional base area first, then multiply by the prism length.'],
  ['mat-spatial','Matemática','Geometria espacial','total surface area of a regular tetrahedron','A regular tetrahedron has four equilateral triangular faces, each with side 3 cm. What is its total surface area?',[
    '9√3 cm²',
    '12√3 cm²',
    '18√3 cm²',
    '36√3 cm²'
  ],0,'Each equilateral face has area (√3/4)·3²=9√3/4 cm². There are four congruent faces, so the total area is 9√3 cm².','avançada','calculate the total area of a regular tetrahedron from its congruent faces','Use the lateral area of a pyramid formula without counting all four faces.','Find the area of one equilateral triangle and multiply by the number of faces.'],

  ['mat-stats','Matemática','Estatística e probabilidade','expected value of a discrete random variable','A discrete random variable X takes values 0, 1 and 3 with probabilities 0.2, 0.5 and 0.3, respectively. What is E(X)?',[
    '0.9',
    '1.1',
    '1.4',
    '1.8'
  ],2,'E(X)=Σx·P(X=x)=0·0.2+1·0.5+3·0.3=0.5+0.9=1.4. This weighted sum is the expected value.','intermediária','compute the expected value of a discrete random variable','Average the possible values without weighting them by their probabilities.','Multiply each value by its probability and add the products.'],
  ['mat-stats','Matemática','Estatística e probabilidade','coefficient of variation for relative dispersion','A data set has mean 50 and standard deviation 5. What is its coefficient of variation?',[
    '5%',
    '10%',
    '20%',
    '25%'
  ],1,'The coefficient of variation is (standard deviation/mean)·100%. Thus (5/50)·100%=10%.','avançada','calculate relative dispersion using the coefficient of variation','Divide the mean by the standard deviation or report a raw ratio as a percentage without multiplying by 100.','Use CV=(σ/μ)·100% and verify that the mean is positive and nonzero.'],

  ['mat-trig','Matemática','Trigonometria','period and amplitude of a transformed sine function','For f(x)=3·sen(2x), what are the amplitude and fundamental period?',[
    'Amplitude 3 and period π.',
    'Amplitude 2 and period 3π.',
    'Amplitude 3 and period 2π.',
    'Amplitude 6 and period π/2.'
  ],0,'For a·sen(bx), the amplitude is |a| and the period is 2π/|b|. Therefore the amplitude is 3 and the period is π.','intermediária','read amplitude and period from a transformed trigonometric function','Treat the coefficient of x as the amplitude or keep the untransformed period 2π.','Separate the coefficient outside the sine from the coefficient multiplying x inside it.'],
  ['mat-trig','Matemática','Trigonometria','maximum and minimum of a shifted cosine function','For f(x)=2−4·cos(x), what are the minimum and maximum values of the function?',[
    'Minimum −2 and maximum 6.',
    'Minimum −4 and maximum 2.',
    'Minimum 0 and maximum 4.',
    'Minimum −6 and maximum 2.'
  ],0,'Since −1≤cos(x)≤1, the term −4cos(x) ranges from −4 to 4. Adding 2 gives a range from −2 to 6.','avançada','determine the range of a trigonometric function using the cosine bounds','Assume that multiplying by a negative coefficient preserves the order of the endpoints.','Evaluate the expression at cos(x)=−1 and cos(x)=1, then order the resulting values.']]
;

const physicsV52: V52Spec[] = [
  ['fis-cinematica','Física','Cinemática','oblique projectile maximum height','A projectile is launched from level ground with initial vertical velocity 20 m/s. Neglect air resistance and use g=10 m/s². What is the maximum height above the launch point?',[
    '10 m',
    '20 m',
    '30 m',
    '40 m'
  ],1,'At the highest point the vertical velocity is zero. Using v²=v₀²−2gh, we get 0=20²−2·10·h, so h=400/20=20 m.','intermediária','apply vertical MRUV to the ascending branch of an oblique projectile','Use the horizontal component of velocity or divide the initial vertical speed by gravity without calculating height.','Use only the initial vertical component and set the final vertical velocity to zero at the top.'],
  ['fis-cinematica','Física','Cinemática','relative velocity with perpendicular motion directions','An aircraft moves east at 120 km/h relative to the air while the wind moves north at 50 km/h relative to the ground. What is the magnitude of the aircraft velocity relative to the ground, assuming perpendicular directions?',[
    '70 km/h',
    '120 km/h',
    '130 km/h',
    '170 km/h'
  ],2,'The velocity components are perpendicular, so the magnitude is √(120²+50²)=√16900=130 km/h.','avançada','combine perpendicular velocity vectors using components','Add the magnitudes as scalars even though the directions are perpendicular.','Draw the vector components and apply the Pythagorean theorem to their magnitudes.'],

  ['fis-dinamica','Física','Dinâmica','normal force in an upward accelerating elevator','A 60 kg passenger stands on a scale in an elevator accelerating upward at 2 m/s². Take g=10 m/s². What normal force does the scale exert on the passenger?',[
    '480 N',
    '600 N',
    '720 N',
    '800 N'
  ],2,'Taking upward as positive, N−mg=ma. Thus N=m(g+a)=60(10+2)=720 N. The scale reading exceeds the weight because the elevator accelerates upward.','intermediária','apply Newton’s second law to a passenger in an accelerating elevator','Assume the normal force always equals mg, regardless of acceleration.','Draw the free-body diagram and write the vertical force balance using the acceleration sign.'],
  ['fis-dinamica','Física','Dinâmica','Newton third law action reaction on different bodies','A person pushes a wall horizontally with a force of 80 N. According to Newton’s third law, the wall exerts on the person:',[
    '80 N in the opposite direction.',
    '80 N in the same direction.',
    '40 N in the opposite direction.',
    'zero force because the wall does not move.'
  ],0,'The interaction forces have equal magnitudes and opposite directions, and act on different bodies. The wall can exert the reaction force even if it remains at rest.','avançada','identify an action–reaction pair and its bodies','Assume that a stationary object cannot exert a reaction force.','Identify the interacting bodies and pair the forces with equal magnitude and opposite direction.'],

  ['fis-eletrica','Física','Eletricidade e magnetismo','electric potential of a point charge','A point charge of 2 μC is in vacuum. What is the electric potential at a point 0.30 m away? Use k=9×10⁹ N·m²/C².',[
    '6×10³ V',
    '6×10⁴ V',
    '2×10⁵ V',
    '6×10⁵ V'
  ],1,'The potential is V=kQ/r. Substituting gives V=(9×10⁹)(2×10⁻⁶)/0.30=18×10³/0.30=6×10⁴ V. The sign is positive because the source charge is positive.','intermediária','calculate electric potential generated by a point charge','Use the electric-field formula with r squared or forget that potential is a scalar.','Use V=kQ/r, convert μC to coulombs and preserve the sign of the source charge.'],
  ['fis-eletrica','Física','Eletricidade e magnetismo','energy stored in a capacitor','A 20 μF capacitor is charged to 100 V. What energy is stored in the capacitor?',[
    '0.01 J',
    '0.05 J',
    '0.10 J',
    '0.20 J'
  ],2,'The stored energy is U=½CV²=½·20×10⁻⁶·100²=0.10 J. This result is measured in joules.','avançada','calculate the energy stored in a capacitor from capacitance and voltage','Omit the factor one-half or convert microfarads incorrectly.','Convert capacitance to farads and apply U=½CV².'],

  ['fis-energia','Física','Trabalho, energia e potência','mechanical energy conservation on a frictionless slope','A 2 kg object starts from rest at a height of 5 m and slides down a frictionless track. Take g=10 m/s². What is its speed at the bottom?',[
    '5 m/s',
    '10 m/s',
    '√50 m/s',
    '20 m/s'
  ],1,'Mechanical energy is conserved: mgh=½mv². The mass cancels and v=√(2gh)=√(2·10·5)=10 m/s.','intermediária','apply conservation of mechanical energy when friction is absent','Include the object mass in the final speed or subtract energy even though no dissipative force acts.','Set initial gravitational potential energy equal to final kinetic energy.'],
  ['fis-energia','Física','Trabalho, energia e potência','zero work by centripetal force in uniform circular motion','A body moves in uniform circular motion. The centripetal force is always directed toward the center, while the instantaneous displacement is tangential. What is the work done by the centripetal force over one complete revolution?',[
    'Zero.',
    'Positive and equal to mv².',
    'Negative and equal to mv².',
    'Equal to the total distance travelled.'
  ],0,'At every instant the centripetal force is perpendicular to the tangential displacement, so dW=F·ds=0. Its work over the full revolution is also zero; it changes direction of velocity, not kinetic energy.','avançada','interpret work as the scalar product of force and displacement','Assume that any nonzero force must do positive or negative work over a path.','Use the angle between force and instantaneous displacement in W=F·d·cosθ.'],

  ['fis-fluidos','Física','Fluidos','U tube manometer with two fluid columns','A U-tube manometer contains the same liquid in both arms. One side is connected to a gas and the other is open to the atmosphere. The liquid level is 0.25 m higher on the gas side. If the liquid density is 800 kg/m³ and g=10 m/s², what is the gas gauge pressure?',[
    '−2,000 Pa',
    '2,000 Pa',
    '−4,000 Pa',
    '4,000 Pa'
  ],0,'The higher liquid level on the gas side means the gas pressure is below atmospheric pressure, not above it. Its gauge pressure is p_g=−ρgh=−800·10·0.25=−2,000 Pa. Thus the signed gauge pressure is −2,000 Pa; in magnitude it is 2,000 Pa.','intermediária','interpret pressure difference and sign in a U-tube manometer','Report only the magnitude and ignore which side has the higher liquid level.','Use the height difference to calculate ρgh, then decide the sign from the higher column.'],
  ['fis-fluidos','Física','Fluidos','communicating vessels with the same liquid','Two open containers with different cross-sectional areas are connected at their bases and contain the same liquid at rest. Ignoring capillary effects, the free surfaces will:',[
    'settle at the same height.',
    'settle at different heights proportional to the container areas.',
    'always have the same volume of liquid in each container.',
    'settle at the same pressure only if the areas are equal.'
  ],0,'In communicating vessels containing the same liquid and open to the same external pressure, hydrostatic equilibrium requires equal pressure at the same depth. The free surfaces therefore reach the same height, regardless of container shape or area.','avançada','apply hydrostatic equilibrium to communicating vessels','Assume that equal pressure requires equal volume or equal cross-sectional area.','Compare the pressure at the common bottom level; for the same liquid, equal heights give equal hydrostatic pressure.'],

  ['fis-termica','Física','Calor e termodinâmica','Carnot engine efficiency from reservoir temperatures','An ideal Carnot engine operates between a hot reservoir at 600 K and a cold reservoir at 300 K. What is its maximum theoretical efficiency?',[
    '25%',
    '40%',
    '50%',
    '75%'
  ],2,'The Carnot efficiency is η=1−T_c/T_h=1−300/600=0.50, or 50%. Temperatures must be expressed in kelvin.','intermediária','calculate the ideal efficiency of a Carnot heat engine','Use Celsius temperatures or divide the cold temperature by the hot temperature without subtracting from one.','Convert to kelvin and use η=1−T_c/T_h.'],
  ['fis-termica','Física','Calor e termodinâmica','work by an ideal gas in an isothermal expansion','An ideal gas expands isothermally at 300 K from 2 L to 4 L. Which statement is correct?',[
    'Its internal energy increases because its volume doubles.',
    'Its internal energy remains constant, and the gas absorbs heat equal to the work it performs.',
    'Its temperature decreases while its internal energy remains constant.',
    'The gas performs no work because the temperature is constant.'
  ],1,'For an ideal gas, internal energy depends only on temperature. In an isothermal process ΔU=0; by the first law, the absorbed heat equals the work done by the gas (Q=W, using the convention ΔU=Q−W).','avançada','interpret the first law for an isothermal ideal-gas process','Assume that constant temperature means zero work or zero heat transfer.','Use ΔU=0 for an ideal gas at constant temperature and then apply the first law with an explicit sign convention.'],
  ['fis-ondas','Física','Ondas e óptica','beat frequency from two close sound frequencies','Two tuning forks produce frequencies of 256 Hz and 260 Hz at the same time. What is the beat frequency?',[
    '2 Hz',
    '4 Hz',
    '256 Hz',
    '516 Hz'
  ],1,'The beat frequency is the absolute difference between the two frequencies: f_b=|260−256|=4 Hz. This is the rate of the loudness variation, not the sum or average of the frequencies.','intermediária','calculate beat frequency from two nearby sound frequencies','Add the two frequencies or confuse the beat rate with the carrier frequency.','Use the absolute difference f_b=|f₁−f₂|.'],
  ['fis-ondas','Física','Ondas e óptica','critical angle for total internal reflection','Light travels from glass with refractive index 1.5 into air with refractive index 1.0. What is the approximate critical angle measured inside the glass? Use sin(θc)=n₂/n₁.',[
    '30.0°',
    '41.8°',
    '48.2°',
    '60.0°'
  ],1,'For a glass-to-air transition, sin(θc)=1.0/1.5=2/3. Therefore θc=arcsin(2/3)≈41.8°. Total internal reflection occurs for incidence angles greater than this critical angle.','avançada','calculate the critical angle for total internal reflection','Reverse the refractive-index ratio or use the critical angle when light travels toward a higher-index medium.','Place the higher index in the denominator and calculate arcsin(n_lower/n_higher).']]
;

export const internationalQuestionsV52 = [
  ...makeV52Set('pt', portugueseV52, editorialBasis),
  ...makeV52Set('en', englishV52, editorialBasis),
  ...makeV52Set('math', mathematicsV52, editorialBasis),
  ...makeV52Set('physics', physicsV52, editorialBasis)
];

import type { RadarQuestion } from './question-bank';

type Subject = RadarQuestion['subject'];
type Difficulty = NonNullable<RadarQuestion['difficulty']>;
type QuestionSpec = [string, Subject, string, string, string, string[], number, string, Difficulty, string, string, string];

function make(spec: QuestionSpec, ordinal: number): RadarQuestion {
  const [contentId, subject, topic, subtopic, prompt, options, answer, explanation, difficulty, skill, commonError, reviewHint] = spec;
  const sourceBasis = subject === 'Matemática'
    ? 'Pesquisa de taxonomia e nível em Numbas/mathcentre, OER Commons e Wikimedia; enunciado, dados, alternativas e resolução redigidos originalmente pelo RADAR, sem transcrição ou adaptação de questão externa. https://numbas.mathcentre.ac.uk/ · https://www.oercommons.org/ · https://www.wikimedia.org/'
    : subject === 'Física'
      ? 'Pesquisa conceitual e de nível em OpenStax Exercises, OER Commons e material universitário aberto; enunciado, dados, alternativas e resolução redigidos originalmente pelo RADAR, sem transcrição ou adaptação de questão externa. https://exercises.openstax.org/copyright · https://www.oercommons.org/'
      : 'Pesquisa de escopo, leitura e taxonomia em Wikimedia, OER Commons e recursos de ensino aberto; enunciado, dados, alternativas e resolução redigidos originalmente pelo RADAR, sem copiar ou adaptar exercício de plataforma fechada. https://www.wikimedia.org/ · https://www.oercommons.org/';
  return {
    id: 'int-v48-' + contentId + '-' + ordinal,
    subject, topic, subtopic, prompt, options, answer, explanation, difficulty,
    origin: 'autoral/similar',
    source: 'Questão original do RADAR EEAR. Fontes externas foram consultadas apenas para conferir conceitos, taxonomia e nível; não é questão oficial da EEAR.',
    sourceBasis, skill, commonError,
    whyWrong: 'Os distratores representam erros de leitura, escolha de fórmula, operação, concordância ou interpretação próximos do procedimento correto. A resolução destaca a condição que elimina as alternativas incorretas.',
    reviewHint, contentId,
  };
}

const specs: QuestionSpec[] = [
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "inferência com ressalva argumentativa",
    "Leia: “A redução das etapas acelerou a análise inicial; contudo, os casos excepcionais passaram a exigir retrabalho. O ganho de produtividade, portanto, não pode ser medido apenas pelo tempo médio de processamento.” Qual conclusão respeita integralmente o argumento?",
    [
      "A redução das etapas foi inútil em todos os casos.",
      "O tempo médio é um indicador suficiente de produtividade.",
      "A produtividade precisa considerar também o retrabalho gerado pelos casos excepcionais.",
      "Os casos excepcionais devem ser excluídos de qualquer avaliação."
    ],
    2,
    "O conectivo “contudo” introduz uma limitação, e a conclusão rejeita medir produtividade apenas pelo tempo médio. O retrabalho também integra o custo do processo.",
    "avançada",
    "inferir a tese considerando ressalvas e limites de um indicador",
    "Tomar a primeira informação positiva como conclusão definitiva.",
    "Identifique a ressalva e verifique qual critério o autor afirma ser insuficiente."
  ],
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "distinção entre correlação e causalidade",
    "Um relatório observa que unidades com mais horas de treinamento também registraram menos falhas. O texto não apresenta controle de outras variáveis. Qual afirmação é metodologicamente mais rigorosa?",
    [
      "O treinamento certamente causou toda a redução de falhas.",
      "A associação é compatível com um efeito do treinamento, mas não prova causalidade isoladamente.",
      "A redução de falhas causou necessariamente o aumento do treinamento.",
      "Não existe relação possível entre treinamento e falhas."
    ],
    1,
    "A coexistência de duas tendências indica associação, mas fatores como experiência, recursos ou seleção das unidades podem influenciar ambas. Sem controle, não se conclui causalidade.",
    "avançada",
    "avaliar a força de uma inferência em texto informativo",
    "Confundir ocorrência simultânea com prova de causa e efeito.",
    "Procure variáveis alternativas e diferencie evidência compatível de demonstração causal."
  ],
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "referência pronominal e coesão",
    "Leia: “A comissão encaminhou o parecer à diretoria depois de revisá-lo, embora ela ainda aguardasse os anexos.” Considerando a construção mais natural e a sequência textual, o pronome “-lo” retoma:",
    [
      "a comissão",
      "o parecer",
      "a diretoria",
      "os anexos"
    ],
    1,
    "O pronome oblíquo masculino singular retoma “o parecer”, objeto que pode ser revisado. “Comissão” é feminino, e “anexos” está no plural.",
    "intermediária",
    "reconhecer referente pronominal pela concordância e pelo sentido",
    "Escolher o substantivo mais próximo sem verificar gênero, número e compatibilidade semântica.",
    "Teste cada antecedente substituindo o pronome pelo substantivo."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "correlação de tempos em hipótese",
    "Complete segundo a norma-padrão: “Se os técnicos ___ a divergência ontem, o relatório não ___ publicado hoje.”",
    [
      "identificassem / seria",
      "tivessem identificado / teria sido",
      "identificariam / fosse",
      "tenham identificado / será"
    ],
    1,
    "A hipótese não realizada no passado pede mais-que-perfeito composto do subjuntivo (“tivessem identificado”) e consequência no futuro do pretérito composto (“teria sido publicado”).",
    "avançada",
    "relacionar tempos verbais em período condicional irreal",
    "Usar imperfeito do subjuntivo para uma hipótese passada já encerrada sem ajustar a consequência.",
    "Observe se a condição se refere ao passado e se o resultado também é contrafactual."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "colocação pronominal em oração subordinada",
    "Assinale a alternativa em que a colocação do pronome oblíquo está adequada à norma-padrão:",
    [
      "O comandante informou que entregar-lhe-ia o documento.",
      "O comandante informou que lhe entregaria o documento.",
      "O comandante informou que entregaria-lhe o documento.",
      "O comandante informou que não entregaria-lhe o documento."
    ],
    1,
    "A conjunção integrante “que” atrai o pronome, favorecendo a próclise: “que lhe entregaria”. A presença de palavra negativa também exigiria próclise na última alternativa.",
    "avançada",
    "aplicar próclise em oração subordinada",
    "Considerar que o pronome deve ficar necessariamente depois do verbo no futuro.",
    "Verifique primeiro se há palavra atrativa antes do verbo."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "valor semântico de conjunção",
    "Em “A equipe revisou os cálculos, conquanto o prazo fosse reduzido”, a conjunção destacada estabelece relação de:",
    [
      "causa",
      "consequência",
      "concessão",
      "condição"
    ],
    2,
    "“Conquanto” equivale a “embora” e introduz uma circunstância que poderia contrariar a ação principal, mas não a impede.",
    "intermediária",
    "identificar valor semântico de conjunções menos frequentes",
    "Associar a conjunção apenas à ideia de tempo por aparecer no início da oração.",
    "Substitua por “embora” e veja se o sentido permanece."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "oração subordinada substantiva completiva nominal",
    "Em “A equipe tinha convicção de que o procedimento seria seguro”, a oração iniciada por “de que” exerce função de:",
    [
      "objeto indireto de “tinha”",
      "complemento nominal de “convicção”",
      "sujeito de “seria”",
      "adjunto adverbial de causa"
    ],
    1,
    "A oração completa o sentido do nome abstrato “convicção”, introduzido pela preposição “de”; por isso, é subordinada substantiva completiva nominal.",
    "avançada",
    "classificar oração substantiva pela função sintática",
    "Confundir complemento de nome com objeto exigido pelo verbo da oração principal.",
    "Localize o termo que fica incompleto: neste caso, o substantivo “convicção”."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "oração adverbial condicional reduzida",
    "Em “A menos que surja uma nova evidência, a decisão será mantida”, a oração destacada expressa:",
    [
      "causa",
      "condição negativa ou ressalva condicional",
      "concessão factual",
      "consequência"
    ],
    1,
    "“A menos que” equivale a “salvo se” e introduz condição cuja ocorrência impediria a manutenção da decisão.",
    "intermediária",
    "reconhecer valor semântico de oração subordinada adverbial",
    "Interpretar toda ressalva como concessão, sem verificar a estrutura condicional.",
    "Substitua a expressão por “salvo se”."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "coordenação explicativa e conclusiva",
    "Considere: I. “Revise os dados, pois há divergências.” II. “Há divergências; portanto, revise os dados.” A classificação de “pois” em I e “portanto” em II é, respectivamente:",
    [
      "explicativa e conclusiva",
      "conclusiva e explicativa",
      "causal e adversativa",
      "adversativa e alternativa"
    ],
    0,
    "Em I, “pois” apresenta a justificativa da ordem; em II, “portanto” introduz conclusão decorrente da informação anterior.",
    "avançada",
    "distinguir coordenação explicativa de conclusiva pelo encadeamento lógico",
    "Classificar conjunções por uma lista fixa sem analisar a relação entre as orações.",
    "Pergunte se a segunda oração justifica uma ordem ou conclui um raciocínio."
  ],
  [
    "pt-concordancia",
    "Português",
    "Concordância",
    "expressão percentual e núcleo do sujeito",
    "Assinale a concordância que segue a norma-padrão: “___ dos equipamentos foi inspecionada antes da partida.”",
    [
      "Vinte por cento",
      "A maioria",
      "Dois terços",
      "Menos de metade"
    ],
    1,
    "Com “a maioria”, o núcleo do sujeito é singular feminino; a concordância no singular (“foi inspecionada”) é a forma mais direta e inequívoca.",
    "intermediária",
    "identificar núcleo de sujeito partitivo",
    "Fazer concordância automática com o substantivo plural introduzido por “de”.",
    "Localize o núcleo sintático da expressão antes de flexionar o verbo."
  ],
  [
    "pt-concordancia",
    "Português",
    "Concordância",
    "construção mais de um com reciprocidade",
    "Assinale a alternativa em que a concordância plural é justificada pelo sentido recíproco:",
    [
      "Mais de um candidato faltou à chamada.",
      "Mais de um técnico se cumprimentaram após a instrução.",
      "Mais de um relatório foi arquivado.",
      "Mais de uma aeronave pousou no período."
    ],
    1,
    "A expressão “mais de um” normalmente exige verbo no singular, mas a reciprocidade da ação (“se cumprimentaram”) permite o plural porque a ação é necessariamente mútua.",
    "avançada",
    "aplicar exceção de concordância com expressão quantitativa",
    "Aplicar a regra geral de singular sem considerar a ação recíproca.",
    "Verifique se o verbo pronominal descreve uma ação realizada mutuamente pelos sujeitos."
  ],
  [
    "pt-concordancia",
    "Português",
    "Concordância",
    "verbos impessoais haver e fazer",
    "Assinale a frase inteiramente correta:",
    [
      "Fazem três meses que houveram mudanças.",
      "Faz três meses que houve mudanças.",
      "Fazem três meses que houve mudanças.",
      "Faz três meses que houveram mudanças."
    ],
    1,
    "“Fazer” indicando tempo decorrido e “haver” com sentido de existir são impessoais e permanecem na terceira pessoa do singular.",
    "intermediária",
    "reconhecer verbos impessoais em construções temporais e existenciais",
    "Concordar o verbo impessoal com o substantivo que vem depois.",
    "Substitua “haver” por “existir”: a comparação ajuda a perceber a impessoalidade."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "regência de assistir no sentido de presenciar",
    "Complete conforme a regência tradicional: “Os candidatos ___ à demonstração técnica e depois ___ ao instrutor.”",
    [
      "assistiram / agradeceram",
      "assistiram / agradeceram",
      "assistiram a / agradeceram",
      "assistiram à / agradeceram"
    ],
    3,
    "No sentido de presenciar, “assistir” rege preposição “a”; como “demonstração” admite artigo feminino, ocorre crase. “Agradecer” pode reger objeto indireto de pessoa e objeto direto de coisa, mas a frase apresentada não exige a preposição no segundo espaço.",
    "avançada",
    "aplicar regência verbal e crase em contexto",
    "Confundir assistir no sentido de ajudar com assistir no sentido de presenciar.",
    "Identifique o sentido do verbo antes de escolher a preposição."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "crase com pronome demonstrativo",
    "Assinale a frase em que a crase está corretamente empregada:",
    [
      "O relatório se refere àquela ocorrência.",
      "A equipe começou à revisar o relatório.",
      "A instrução foi entregue à todos os candidatos.",
      "O aviso foi dirigido à Vossa Senhoria."
    ],
    0,
    "A forma “àquela” resulta da fusão da preposição exigida por “referir-se” com o “a” inicial do demonstrativo. Não há crase antes de verbo, palavra masculina plural sem artigo ou “Vossa Senhoria”.",
    "intermediária",
    "reconhecer crase diante de demonstrativo iniciado por a",
    "Aplicar crase por aparecer um “a” antes de qualquer termo feminino ou plural.",
    "Confira se o termo anterior exige preposição e se o demonstrativo começa por “a”."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "regência de visar no sentido de objetivo",
    "Na norma-padrão tradicional, a construção “O projeto visa ___ melhoria dos procedimentos” completa-se com:",
    [
      "a",
      "à",
      "na",
      "pela"
    ],
    1,
    "No sentido de ter por objetivo, “visar” é tradicionalmente regido pela preposição “a”; diante do artigo feminino de “melhoria”, ocorre crase: “visa à melhoria”.",
    "avançada",
    "distinguir regências conforme a acepção verbal",
    "Usar a regência de “visar” no sentido de mirar para qualquer contexto.",
    "Identifique o sentido de “visar” e verifique a presença de artigo feminino."
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "ironia dependente do contexto",
    "Após uma sequência de falhas, o supervisor comenta: “Excelente demonstração de precisão: nenhum dos três cálculos coincidiu.” O efeito de sentido decorre principalmente de:",
    [
      "metáfora que aproxima cálculo e instrumento",
      "ironia, pois a avaliação positiva contradiz os fatos apresentados",
      "eufemismo, pois suaviza a quantidade de erros",
      "hipérbole, pois transforma três cálculos em número ilimitado"
    ],
    1,
    "A palavra “excelente” é usada com sentido oposto ao que os fatos sustentam, produzindo ironia. Não há suavização nem exagero quantitativo.",
    "intermediária",
    "inferir figura de linguagem pela oposição entre fala e situação",
    "Classificar a figura apenas por uma palavra isolada, sem observar o contexto.",
    "Compare o elogio literal com a informação que o antecede."
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "polissemia e seleção contextual",
    "Em “A equipe consultou o banco de dados antes de encaminhar o processo”, a palavra “banco” foi empregada no sentido de:",
    [
      "instituição financeira",
      "assento coletivo",
      "conjunto organizado de registros",
      "margem de um rio"
    ],
    2,
    "O complemento “de dados” seleciona a acepção de repositório organizado de informações, não instituição financeira ou assento.",
    "intermediária",
    "selecionar acepção de palavra polissêmica pelo contexto",
    "Escolher o significado mais frequente sem considerar o complemento.",
    "Use as palavras que acompanham o termo para restringir o sentido possível."
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "ambiguidade estrutural por adjunto",
    "A frase “O instrutor observou o mecânico com o binóculo” é ambígua porque:",
    [
      "o verbo “observar” não admite objeto direto",
      "o adjunto “com o binóculo” pode indicar instrumento do instrutor ou característica do mecânico",
      "“mecânico” não pode ser substantivo",
      "o sujeito está oculto e não pode ser recuperado"
    ],
    1,
    "O sintagma preposicionado pode ligar-se ao verbo (o instrutor usou o binóculo) ou ao nome (o mecânico estava com o binóculo). A estrutura permite duas leituras.",
    "avançada",
    "localizar ambiguidade de adjunto em construção sintática",
    "Supor que todo sintagma preposicionado modifica necessariamente o verbo.",
    "Reescreva a frase explicitando “usando o binóculo” e “que estava com o binóculo”."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "emprego de por que e porque",
    "Complete: “A comissão não explicou ___ o prazo foi alterado, ___ ainda aguardava o parecer final.”",
    [
      "porque / por que",
      "por que / porque",
      "por quê / porquê",
      "porquê / porque"
    ],
    1,
    "Na pergunta indireta, “por que” equivale a “por qual razão”. Na segunda lacuna, “porque” introduz a causa da ausência de explicação.",
    "intermediária",
    "distinguir formas de por que em contexto sintático",
    "Escolher a grafia apenas pela posição na frase, sem observar a função.",
    "Transforme a primeira oração em pergunta direta e verifique se a segunda introduz causa."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "há e a em expressões temporais",
    "Assinale a alternativa correta:",
    [
      "A inspeção começou a duas horas e terminará há meia hora.",
      "A inspeção começou há duas horas e terminará daqui a meia hora.",
      "A inspeção começou à duas horas e terminará daqui há meia hora.",
      "A inspeção começou há duas horas e terminará daqui há meia hora."
    ],
    1,
    "“Há” indica tempo decorrido; “daqui a” indica tempo futuro. As outras alternativas misturam as duas relações temporais ou usam crase indevidamente.",
    "intermediária",
    "distinguir tempo decorrido de tempo futuro",
    "Usar “há” sempre que a expressão mencionar horas ou duração.",
    "Associe “há” ao passado e “daqui a” ao intervalo que ainda falta."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "pontuação em oração adjetiva explicativa",
    "Em “Os candidatos, que haviam concluído a etapa, aguardaram o resultado”, as vírgulas indicam que a oração “que haviam concluído a etapa”:",
    [
      "restringe o grupo aos candidatos que concluíram a etapa",
      "apresenta uma explicação adicional sobre todos os candidatos mencionados",
      "funciona como objeto direto de “aguardaram”",
      "expressa uma condição para que aguardassem"
    ],
    1,
    "A oração adjetiva explicativa vem isolada por vírgulas e acrescenta informação sobre o referente já delimitado. Sem as vírgulas, a leitura seria restritiva.",
    "avançada",
    "distinguir oração adjetiva explicativa de restritiva pela pontuação",
    "Tratar as vírgulas como pausa estilística sem impacto na referência.",
    "Retire as vírgulas e compare se o grupo de candidatos passa a ser delimitado."
  ],
  [
    "en-reading",
    "Inglês",
    "Reading",
    "inference from contrast",
    "Read: “The revised checklist added two minutes to each inspection. Yet the number of repeated omissions fell sharply, and the team spent less time correcting reports afterwards.” Which conclusion is best supported?",
    [
      "The checklist reduced every type of error to zero.",
      "The initial inspection became faster after the checklist was added.",
      "The extra inspection time may have been offset by less rework later.",
      "The team stopped preparing reports."
    ],
    2,
    "The passage contrasts a small initial delay with a later reduction in rework. It supports a net efficiency benefit, but does not claim that all errors disappeared.",
    "intermediária",
    "inferir resultado global a partir de contraste",
    "Focar apenas no primeiro custo ou exagerar a conclusão até afirmar perfeição.",
    "Compare o custo imediato com o efeito posterior descrito."
  ],
  [
    "en-reading",
    "Inglês",
    "Reading",
    "author purpose and limitation",
    "Read: “The survey included volunteers from three training units. Its results describe those respondents, but they should not automatically be generalized to every unit in the service.” The author mainly intends to:",
    [
      "reject all survey-based evidence",
      "warn against generalizing beyond the sample",
      "claim that volunteers represent every unit",
      "argue that three units are always sufficient"
    ],
    1,
    "The author accepts the descriptive value of the survey while limiting external validity. The warning concerns generalization, not the survey’s total usefulness.",
    "avançada",
    "identificar propósito e limite metodológico em texto",
    "Interpretar uma ressalva como rejeição integral da pesquisa.",
    "Observe o contraste entre o que os resultados descrevem e o que não autorizam concluir."
  ],
  [
    "en-reading",
    "Inglês",
    "Reading",
    "referential cohesion in technical text",
    "Read: “The sensor sends a signal to the controller, which compares it with the reference value. If the difference exceeds the threshold, the device triggers an alert.” The expression “the difference” refers to:",
    [
      "the distance between the sensor and controller",
      "the contrast between the signal and the reference value",
      "the time required to send the signal",
      "the number of alerts already triggered"
    ],
    1,
    "The prior sentence identifies two values being compared: the sensor signal and the reference value. “The difference” refers to the result of that comparison.",
    "intermediária",
    "recuperar referente nominal em texto técnico",
    "Escolher o substantivo mais próximo sem considerar a lógica do processo.",
    "Siga a cadeia de ações: send, compare, difference, trigger."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "phrasal verb carry out in formal context",
    "Choose the best completion: “Before releasing the equipment, the technicians must ___ a final safety inspection.”",
    [
      "carry out",
      "turn up",
      "put off",
      "break into"
    ],
    0,
    "“Carry out” means perform or conduct a task, which fits “a final safety inspection”. The other phrasal verbs mean appear/increase, postpone, or enter forcibly.",
    "intermediária",
    "selecionar phrasal verb por colocação e contexto formal",
    "Traduzir cada palavra isoladamente em vez de reconhecer a unidade lexical.",
    "Associe “carry out” a tasks, tests, procedures and inspections."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "false cognate actually",
    "In “The report is actually incomplete”, the word “actually” means:",
    [
      "atualmente",
      "eventualmente",
      "na verdade",
      "automaticamente"
    ],
    2,
    "“Actually” is a false cognate of “atualmente”; in this context it means “na verdade” or “de fato”.",
    "intermediária",
    "reconhecer falso cognato de alta frequência",
    "Inferir significado pela semelhança gráfica com o português.",
    "Substitua a palavra por “in fact” e verifique se o sentido permanece."
  ],
  [
    "en-vocabulary",
    "Inglês",
    "Vocabulary",
    "idiomatic meaning of turn down",
    "Choose the sentence in which “turn down” means “reject”: ",
    [
      "Please turn down the volume before the briefing.",
      "The board may turn down the proposal if the costs are unjustified.",
      "Turn down the road after the bridge.",
      "The temperature will turn down overnight."
    ],
    1,
    "In the second sentence, “turn down” means reject or refuse a proposal. In the first it means lower volume; in the third it is a directional phrase.",
    "avançada",
    "distinguir acepções de phrasal verb polissêmico",
    "Assumir que um phrasal verb tem sempre uma única tradução.",
    "Use o objeto do verbo para identificar o sentido: proposal, volume ou direção."
  ],
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "present perfect versus simple past",
    "Choose the grammatically correct sentence for a completed event at a specific time yesterday:",
    [
      "The team has completed the test yesterday.",
      "The team completed the test yesterday.",
      "The team had complete the test yesterday.",
      "The team completes the test yesterday."
    ],
    1,
    "A finished time expression such as “yesterday” normally takes the simple past. Present perfect is not used with a definite finished past-time marker.",
    "intermediária",
    "selecionar tempo verbal por marcador temporal",
    "Usar present perfect sempre que a ação tenha relevância no presente.",
    "Separe períodos concluídos com tempo definido de experiências ou resultados sem tempo definido."
  ],
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "past perfect sequence",
    "Complete: “By the time the supervisor arrived, the technicians ___ the calibration.”",
    [
      "have finished",
      "finished",
      "had finished",
      "are finishing"
    ],
    2,
    "The calibration was completed before another past event (“the supervisor arrived”), so the past perfect marks the earlier action.",
    "intermediária",
    "ordenar dois eventos passados com past perfect",
    "Usar simple past nos dois eventos quando a ordem precisa ser explicitada.",
    "Procure o evento que aconteceu primeiro e relacione-o ao ponto de referência passado."
  ],
  [
    "en-tenses",
    "Inglês",
    "Verb tenses",
    "third conditional result",
    "Complete: “If the warning had been noticed earlier, the team ___ the shutdown.”",
    [
      "would avoid",
      "will have avoided",
      "would have avoided",
      "had avoided"
    ],
    2,
    "The third conditional describes an unreal past condition and its unreal past result: if + past perfect, would have + past participle.",
    "avançada",
    "formar third conditional em situação contrafactual passada",
    "Misturar a condição passada com resultado no presente ou futuro.",
    "Reconheça “had been noticed” como condição passada não realizada e use would have + particípio."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "relative pronoun with preposition",
    "Choose the correct formal completion: “The engineer to ___ the documents were sent confirmed receipt.”",
    [
      "who",
      "whom",
      "whose",
      "which"
    ],
    1,
    "After the preposition “to”, the objective form “whom” is used for a person: “to whom the documents were sent”.",
    "avançada",
    "empregar pronome relativo em estrutura formal com preposição",
    "Escolher “who” por ser a forma mais frequente em posição de sujeito.",
    "Reorganize a oração: “the documents were sent to him”; o objeto corresponde a whom."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "either neither and agreement",
    "Choose the correct sentence:",
    [
      "Neither of the two explanations are convincing.",
      "Either of the routes lead to the same gate.",
      "Neither of the two explanations is convincing.",
      "Either routes is acceptable."
    ],
    2,
    "“Neither of” is commonly treated as singular in formal standard agreement, and “explanation” is plural after “of”. “Either” takes a singular noun in this construction.",
    "intermediária",
    "aplicar determinantes correlativos em contexto formal",
    "Concordar com o substantivo plural após “of” sem observar o núcleo do sujeito.",
    "Identifique “neither” como núcleo e verifique o substantivo que vem diretamente depois dele."
  ],
  [
    "en-pronouns",
    "Inglês",
    "Pronouns and determiners",
    "few little and countability",
    "Complete: “There is ___ evidence to support the claim, and only ___ technicians have reviewed it.”",
    [
      "few / little",
      "little / few",
      "many / much",
      "a few / a little"
    ],
    1,
    "“Evidence” is uncountable and takes “little”; “technicians” is countable plural and takes “few”.",
    "intermediária",
    "selecionar quantificadores conforme contabilidade do substantivo",
    "Usar few e little como sinônimos sem considerar se o substantivo é contável.",
    "Classifique o substantivo antes de escolher o quantificador."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "must not versus do not have to",
    "The regulation says that using a personal device inside the restricted area is forbidden. The correct paraphrase is:",
    [
      "Personnel do not have to use personal devices.",
      "Personnel must not use personal devices.",
      "Personnel might not use personal devices.",
      "Personnel should have used personal devices."
    ],
    1,
    "“Must not” expresses prohibition. “Do not have to” means lack of obligation, not prohibition.",
    "intermediária",
    "distinguir proibição de ausência de obrigação",
    "Interpretar “must not” e “do not have to” como equivalentes.",
    "Pergunte se a regra proíbe a ação ou apenas diz que ela é opcional."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "modal perfect deduction",
    "The hangar is empty, the lights are off, and the last shift has signed out. The team ___ already.",
    [
      "must have left",
      "must leave",
      "should leaving",
      "can to leave"
    ],
    0,
    "“Must have + past participle” expresses a strong deduction about a past event. The evidence supports the conclusion that the team has already left.",
    "avançada",
    "expressar dedução sobre evento passado com modal perfect",
    "Usar modal simples quando a inferência se refere a uma ação já concluída.",
    "Para uma dedução sobre o passado, use modal + have + past participle."
  ],
  [
    "en-modals",
    "Inglês",
    "Modals and passive voice",
    "passive voice with modal",
    "Choose the correct passive form of “The committee must review every application”: ",
    [
      "Every application must review by the committee.",
      "Every application must be reviewed by the committee.",
      "Every application must have review by the committee.",
      "Every application is must reviewed by the committee."
    ],
    1,
    "The passive structure with a modal is modal + be + past participle: “must be reviewed”.",
    "intermediária",
    "formar voz passiva com modal verb",
    "Manter o verbo na forma ativa ou omitir o auxiliar be.",
    "Use: object + modal + be + past participle."
  ],
  [
    "en-connectors",
    "Inglês",
    "Connectors and prepositions",
    "despite versus although",
    "Choose the grammatically correct sentence:",
    [
      "Despite the weather was poor, the flight continued.",
      "Although the weather was poor, the flight continued.",
      "Despite it was poor weather, the flight continued.",
      "Although of the poor weather, the flight continued."
    ],
    1,
    "“Although” introduces a finite clause with subject and verb. “Despite” is normally followed by a noun phrase or gerund, not a complete clause without “the fact that”.",
    "intermediária",
    "distinguir conectores que exigem oração ou sintagma nominal",
    "Tratar although e despite como estruturas sintaticamente idênticas.",
    "Observe se depois do conector há uma oração completa ou um nome/gerúndio."
  ],
  [
    "en-connectors",
    "Inglês",
    "Connectors and prepositions",
    "unless and negative condition",
    "The instruction reads: “Do not open the panel unless the power has been disconnected.” This means:",
    [
      "Open the panel whenever the power is on.",
      "Open the panel only if the power has been disconnected.",
      "The panel must never be opened.",
      "Disconnecting the power is optional."
    ],
    1,
    "“Unless” means “if not”. The panel must not be opened if the power has not been disconnected; disconnection is the necessary condition.",
    "intermediária",
    "interpretar condição negativa com unless",
    "Ler unless como if e inverter a condição.",
    "Reescreva “unless” como “if ... not” e teste as duas situações."
  ],
  [
    "en-connectors",
    "Inglês",
    "Connectors and prepositions",
    "in spite of followed by gerund",
    "Complete: “In spite of ___ the procedure twice, the team found a discrepancy.”",
    [
      "repeat",
      "repeated",
      "repeating",
      "to repeat"
    ],
    2,
    "“In spite of” is a preposition and is followed by a noun phrase or gerund. Therefore, “repeating” is correct.",
    "intermediária",
    "usar gerúndio após locução prepositiva",
    "Aplicar a regra do infinitivo após qualquer expressão que indique finalidade.",
    "Identifique “in spite of” como preposição composta."
  ],
  [
    "en-reported",
    "Inglês",
    "Reported speech and advanced usage",
    "reported question word order",
    "Change to reported speech: “Where did the technician store the files?” The manager asked:",
    [
      "where did the technician store the files.",
      "where the technician had stored the files.",
      "where had the technician stored the files.",
      "where the technician stores the files yesterday."
    ],
    1,
    "Reported questions use statement word order, not subject-auxiliary inversion. “Did store” commonly backshifts to “had stored” when the reporting verb is past.",
    "avançada",
    "converter pergunta direta em indireta",
    "Manter a ordem interrogativa depois de “asked”.",
    "Retire o auxiliar interrogativo e coloque sujeito antes do verbo."
  ],
  [
    "en-reported",
    "Inglês",
    "Reported speech and advanced usage",
    "backshift and universal truth",
    "Choose the correct reported version: “The instructor said, ‘Water boils at 100°C at standard atmospheric pressure.’”",
    [
      "The instructor said that water boiled at 100°C at standard atmospheric pressure.",
      "The instructor said that water boils at 100°C at standard atmospheric pressure.",
      "The instructor said water will boiling at 100°C.",
      "The instructor said that water has boil at 100°C."
    ],
    1,
    "A general scientific fact may remain in the present simple in reported speech. Backshift is not obligatory when the statement remains universally true.",
    "avançada",
    "avaliar backshift em afirmações científicas gerais",
    "Aplicar backshift mecanicamente sem considerar se a afirmação continua válida.",
    "Diferencie relato de um fato pontual de relato de uma verdade geral."
  ],
  [
    "en-reported",
    "Inglês",
    "Reported speech and advanced usage",
    "question tag with let's",
    "Choose the correct question tag: “Let’s review the calculations once more, ___?”",
    [
      "will we",
      "shall we",
      "do we",
      "aren’t we"
    ],
    1,
    "The conventional tag after “Let’s” is “shall we?”, forming a suggestion and inviting agreement.",
    "intermediária",
    "formar question tag em sugestão com let’s",
    "Aplicar a regra geral de tags afirmativas/negativas sem considerar a construção fixa.",
    "Memorize the conventional pattern: Let’s ..., shall we?."
  ],
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "sistema linear com combinação de equações",
    "A solução do sistema 2x − y = 5 e x + 2y = 5 é usada para calcular x + y. Qual é o resultado?",
    [
      "2",
      "3",
      "4",
      "5"
    ],
    2,
    "Da primeira equação, y = 2x − 5. Substituindo na segunda: x + 4x − 10 = 5, logo x = 3 e y = 1. Portanto, x + y = 4.",
    "intermediária",
    "resolver sistema linear por substituição e combinação",
    "Somar equações sem alinhar os coeficientes ou sinais.",
    "Isole uma variável e substitua na outra equação."
  ],
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "equação logarítmica com restrição de domínio",
    "Resolva log₂(x − 1) + log₂(x + 1) = 3, considerando o domínio real. O valor admissível de x é:",
    [
      "−3",
      "−1",
      "2",
      "3"
    ],
    3,
    "O domínio exige x > 1. Somando logaritmos: log₂[(x−1)(x+1)] = 3, então x²−1 = 8; x² = 9. A única solução no domínio é x = 3.",
    "avançada",
    "resolver equação logarítmica e aplicar restrição de domínio",
    "Aceitar a raiz negativa produzida pela equação algébrica sem conferir o domínio.",
    "Resolva a equação e, ao final, descarte valores que tornem algum logaritmo indefinido."
  ],
  [
    "mat-algebra",
    "Matemática",
    "Álgebra",
    "raízes de polinômio e soma de quadrados",
    "As raízes da equação x³ − 2x² − 5x + 6 = 0 são reais. Qual é a soma dos quadrados dessas raízes?",
    [
      "10",
      "12",
      "14",
      "16"
    ],
    2,
    "A fatoração é (x−1)(x−3)(x+2), com raízes 1, 3 e −2. A soma dos quadrados é 1 + 9 + 4 = 14.",
    "avançada",
    "fatorar polinômio e operar sobre suas raízes",
    "Somar as raízes em vez de somar seus quadrados.",
    "Teste raízes inteiras candidatas e use a divisão polinomial para fatorar."
  ],
  [
    "mat-geometria",
    "Matemática",
    "Geometria plana",
    "potência de ponto e cordas",
    "Duas cordas de uma circunferência se cruzam. Os segmentos de uma delas medem 4 cm e 6 cm; na outra, medem x cm e 8 cm. O valor de x é:",
    [
      "2",
      "3",
      "4",
      "6"
    ],
    1,
    "Pelo teorema das cordas que se intersectam, 4·6 = x·8. Assim, 24 = 8x e x = 3 cm.",
    "intermediária",
    "aplicar potência de ponto em cordas concorrentes",
    "Somar segmentos em vez de multiplicar os pares correspondentes.",
    "Use o produto dos dois segmentos de cada corda."
  ],
  [
    "mat-geometria",
    "Matemática",
    "Geometria plana",
    "semelhança e razão entre áreas",
    "Dois triângulos semelhantes têm razão entre lados correspondentes de 3:5. Se a área do menor é 54 cm², a área do maior é:",
    [
      "90 cm²",
      "120 cm²",
      "150 cm²",
      "180 cm²"
    ],
    2,
    "A razão entre áreas é o quadrado da razão linear: 9:25. Logo, a área maior vale 54·25/9 = 150 cm².",
    "avançada",
    "relacionar razão de semelhança com razão de áreas",
    "Multiplicar a área pela razão linear em vez de elevá-la ao quadrado.",
    "Ao passar de comprimento para área, eleve a razão de semelhança ao quadrado."
  ],
  [
    "mat-geometria",
    "Matemática",
    "Geometria plana",
    "fórmula de Heron",
    "Um triângulo tem lados 13 cm, 14 cm e 15 cm. Sua área, em cm², é:",
    [
      "72",
      "78",
      "84",
      "90"
    ],
    2,
    "O semiperímetro é 21. Pela fórmula de Heron, A = √[21·(21−13)·(21−14)·(21−15)] = √(21·8·7·6) = √7056 = 84.",
    "avançada",
    "calcular área sem altura pela fórmula de Heron",
    "Usar o perímetro completo no lugar do semiperímetro.",
    "Calcule primeiro o semiperímetro e depois os quatro fatores da fórmula."
  ],
  [
    "mat-trig",
    "Matemática",
    "Trigonometria",
    "equação trigonométrica no intervalo",
    "No intervalo 0 ≤ x < 2π, as soluções de 2 sen x − 1 = 0 têm soma igual a:",
    [
      "π/3",
      "π/2",
      "π",
      "3π/2"
    ],
    2,
    "A equação dá sen x = 1/2. No intervalo indicado, x = π/6 ou 5π/6. A soma é π.",
    "intermediária",
    "resolver equação trigonométrica e considerar quadrantes",
    "Encontrar apenas o ângulo de referência e esquecer a segunda solução.",
    "Use o sinal do seno para identificar os quadrantes I e II."
  ],
  [
    "mat-trig",
    "Matemática",
    "Trigonometria",
    "lei dos cossenos",
    "Dois lados de um triângulo medem 5 cm e 7 cm, e o ângulo compreendido entre eles mede 60°. O terceiro lado mede:",
    [
      "√29 cm",
      "√34 cm",
      "√39 cm",
      "√49 cm"
    ],
    2,
    "Pela lei dos cossenos, c² = 5² + 7² − 2·5·7·cos60° = 25 + 49 − 35 = 39. Portanto, c = √39 cm.",
    "avançada",
    "aplicar lei dos cossenos em triângulo oblíquo",
    "Usar Pitágoras sem verificar se o ângulo é reto.",
    "Substitua o ângulo na lei dos cossenos e simplifique antes de extrair a raiz."
  ],
  [
    "mat-trig",
    "Matemática",
    "Trigonometria",
    "sinais de razões no segundo quadrante",
    "Sabendo que sen θ = 3/5 e que θ pertence ao segundo quadrante, o valor de tg θ é:",
    [
      "−4/3",
      "−3/4",
      "3/4",
      "4/3"
    ],
    1,
    "Como sen θ = 3/5, o cosseno tem módulo 4/5 pelo teorema fundamental. No segundo quadrante o cosseno é negativo, então tg θ = (3/5)/(−4/5) = −3/4.",
    "intermediária",
    "combinar identidade fundamental e sinais por quadrante",
    "Usar cosseno positivo sem considerar o quadrante.",
    "Determine primeiro o módulo pela identidade e só depois atribua o sinal."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "média ponderada",
    "Uma nota final é calculada com pesos 2, 3 e 5 para três avaliações cujas notas foram 6, 8 e 5. A média ponderada é:",
    [
      "5,8",
      "6,0",
      "6,1",
      "6,5"
    ],
    2,
    "A média ponderada é (2·6 + 3·8 + 5·5)/(2+3+5) = (12+24+25)/10 = 6,1.",
    "intermediária",
    "calcular média ponderada com pesos distintos",
    "Somar as notas e dividir pelo número de avaliações, ignorando os pesos.",
    "Multiplique cada nota por seu peso e divida pela soma dos pesos."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "probabilidade sem reposição e combinação",
    "Uma caixa contém 5 peças vermelhas e 3 azuis. Duas peças são retiradas, sem reposição. A probabilidade de ambas terem a mesma cor é:",
    [
      "5/14",
      "13/28",
      "3/8",
      "1/2"
    ],
    1,
    "Há C(5,2)=10 pares vermelhos e C(3,2)=3 azuis, em C(8,2)=28 pares possíveis. A probabilidade é (10+3)/28 = 13/28.",
    "avançada",
    "calcular probabilidade sem reposição por combinações",
    "Multiplicar probabilidades como se houvesse reposição ou ignorar uma das cores.",
    "Conte pares favoráveis e pares possíveis, mantendo o mesmo espaço amostral."
  ],
  [
    "mat-stats",
    "Matemática",
    "Estatística e probabilidade",
    "variância populacional",
    "Considere a população de valores 2, 4, 6 e 8. A variância populacional é:",
    [
      "4",
      "5",
      "6",
      "8"
    ],
    1,
    "A média é 5. Os quadrados dos desvios são 9, 1, 1 e 9; a soma é 20. Dividindo por N=4, a variância populacional é 5.",
    "avançada",
    "calcular variância populacional a partir dos desvios",
    "Dividir por n−1, que seria o estimador amostral, não a variância populacional solicitada.",
    "Leia se o conjunto é população ou amostra e escolha o divisor correspondente."
  ],
  [
    "mat-spatial",
    "Matemática",
    "Geometria espacial",
    "volume de tronco de cone",
    "Um tronco de cone reto tem altura 9 cm, raio maior 5 cm e raio menor 2 cm. Seu volume é:",
    [
      "81π cm³",
      "99π cm³",
      "117π cm³",
      "135π cm³"
    ],
    2,
    "V = (πh/3)(R² + Rr + r²) = 3π(25 + 10 + 4) = 117π cm³.",
    "avançada",
    "aplicar volume de tronco de cone",
    "Usar somente a diferença entre os quadrados dos raios e esquecer o termo Rr.",
    "Identifique os três termos R², Rr e r² antes de multiplicar por πh/3."
  ],
  [
    "mat-spatial",
    "Matemática",
    "Geometria espacial",
    "volume de cone por geratriz e altura",
    "Um cone circular reto tem raio da base 3 cm e geratriz 5 cm. O volume é:",
    [
      "9π cm³",
      "12π cm³",
      "15π cm³",
      "18π cm³"
    ],
    1,
    "A altura é √(5²−3²)=4 cm. Logo, V = (1/3)π·3²·4 = 12π cm³.",
    "intermediária",
    "combinar Pitágoras com volume de cone",
    "Usar a geratriz como se fosse a altura do cone.",
    "Calcule a altura no triângulo formado pelo raio, altura e geratriz."
  ],
  [
    "mat-spatial",
    "Matemática",
    "Geometria espacial",
    "escala linear e volume da esfera",
    "Uma esfera tem seu raio reduzido à metade. O novo volume corresponde a que fração do volume original?",
    [
      "1/2",
      "1/4",
      "1/6",
      "1/8"
    ],
    3,
    "O volume da esfera é proporcional a r³. Reduzindo o raio a 1/2, o volume passa a (1/2)³ = 1/8 do original.",
    "intermediária",
    "relacionar fator de escala com volume",
    "Aplicar a razão linear diretamente ao volume.",
    "Lembre que volumes variam com o cubo da escala linear."
  ],
  [
    "mat-analytic",
    "Matemática",
    "Geometria analítica",
    "distância de ponto a reta",
    "A distância do ponto P(2, −1) à reta 3x − 4y + 10 = 0 é:",
    [
      "2",
      "3",
      "4",
      "5"
    ],
    2,
    "d = |3·2 − 4·(−1) + 10|/√(3²+(-4)²) = |20|/5 = 4.",
    "intermediária",
    "aplicar distância de ponto a reta no plano cartesiano",
    "Esquecer o módulo ou usar o coeficiente linear como denominador.",
    "Substitua as coordenadas no numerador e use √(a²+b²) no denominador."
  ],
  [
    "mat-analytic",
    "Matemática",
    "Geometria analítica",
    "área de triângulo por coordenadas",
    "Os vértices de um triângulo são A(1,2), B(7,2) e C(1,8). A área desse triângulo é:",
    [
      "12",
      "16",
      "18",
      "24"
    ],
    2,
    "AB mede 6 e AC mede 6; os segmentos são perpendiculares. A área é (6·6)/2 = 18 unidades².",
    "intermediária",
    "calcular área cartesiana por base e altura",
    "Confundir a distância entre vértices com a área do retângulo envolvente.",
    "Observe que os pontos compartilham ordenadas/abscissas, formando catetos perpendiculares."
  ],
  [
    "mat-analytic",
    "Matemática",
    "Geometria analítica",
    "posição de ponto em circunferência",
    "A circunferência tem centro C(2, −1) e raio √13. O ponto P(5, 1) está:",
    [
      "no interior da circunferência",
      "sobre a circunferência",
      "no exterior da circunferência",
      "no centro da circunferência"
    ],
    1,
    "A distância CP = √[(5−2)² + (1+1)²] = √(9+4) = √13, igual ao raio. Portanto, P pertence à circunferência.",
    "intermediária",
    "comparar distância ao centro e raio",
    "Comparar a distância sem elevar ou simplificar corretamente.",
    "Calcule a distância ao centro e compare com o raio."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "soma de PA a partir de termos",
    "Em uma PA, a₅ = 17 e a₁₂ = 45. A soma dos 12 primeiros termos é:",
    [
      "264",
      "276",
      "288",
      "300"
    ],
    1,
    "a₁₂−a₅ = 7r = 28, então r=4 e a₁=17−4·4=1. S₁₂ = 12(1+45)/2 = 276.",
    "avançada",
    "determinar razão, primeiro termo e soma de PA",
    "Tratar a diferença entre os índices como 12−5 termos, mas esquecer que há sete intervalos.",
    "Calcule primeiro r pela diferença dos termos e depois recupere a₁."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "soma de PG a partir de termos",
    "Em uma PG de razão positiva, a₂ = 6 e a₅ = 162. A soma dos cinco primeiros termos é:",
    [
      "121",
      "162",
      "242",
      "486"
    ],
    2,
    "a₅/a₂ = q³ = 162/6 = 27, logo q=3 e a₁=2. S₅ = 2(3⁵−1)/(3−1) = 242.",
    "avançada",
    "recuperar razão e primeiro termo de PG para calcular soma",
    "Confundir a diferença dos índices com o expoente errado da razão.",
    "Divida termos afastados para obter a potência de q correspondente ao número de intervalos."
  ],
  [
    "mat-progressions",
    "Matemática",
    "Progressões e funções",
    "função inversa racional",
    "Se f(x) = (3x − 2)/(2x + 1), com x ≠ −1/2, então f⁻¹(1) é:",
    [
      "1",
      "2",
      "3",
      "4"
    ],
    2,
    "Para calcular f⁻¹(1), resolva f(x)=1: (3x−2)/(2x+1)=1, então 3x−2=2x+1 e x=3. Portanto, f⁻¹(1)=3.",
    "avançada",
    "interpretar função inversa como resolução de equação",
    "Substituir 1 diretamente em f(x), em vez de resolver f(x)=1.",
    "Para achar f⁻¹(a), procure o x cuja imagem pela função original é a."
  ],
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "área sob gráfico velocidade-tempo",
    "Um móvel parte do repouso, acelera uniformemente até 8 m/s em 4 s, mantém essa velocidade por 5 s e freia uniformemente até parar em 2 s. O deslocamento total é:",
    [
      "56 m",
      "60 m",
      "64 m",
      "72 m"
    ],
    2,
    "O deslocamento é a área sob o gráfico v×t: triângulo inicial (4·8/2=16 m), retângulo (5·8=40 m) e triângulo final (2·8/2=8 m). Total: 64 m.",
    "avançada",
    "interpretar gráfico velocidade-tempo por áreas",
    "Somar velocidades ou tempos sem converter a área em deslocamento.",
    "Divida o gráfico em figuras geométricas e some as áreas algébricas."
  ],
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "velocidade relativa em sentidos opostos",
    "Dois trens aproximam-se em sentidos opostos a 72 km/h e 54 km/h. Quando estão separados por 1,4 km, quanto tempo falta para o encontro, supondo velocidades constantes?",
    [
      "30 s",
      "36 s",
      "40 s",
      "45 s"
    ],
    2,
    "A velocidade relativa é 72+54=126 km/h = 35 m/s. O tempo é 1400/35 = 40 s.",
    "intermediária",
    "calcular velocidade relativa e converter unidades",
    "Subtrair velocidades mesmo quando os móveis se aproximam em sentidos opostos.",
    "Some os módulos das velocidades e converta distância e velocidade para unidades compatíveis."
  ],
  [
    "fis-cinematica",
    "Física",
    "Cinemática",
    "deslocamento com desaceleração",
    "Um corpo move-se inicialmente a 4 m/s e sofre aceleração constante de −1 m/s² durante 6 s. O deslocamento nesse intervalo é:",
    [
      "4 m",
      "6 m",
      "8 m",
      "10 m"
    ],
    1,
    "Δs = v₀t + at²/2 = 4·6 − 1·36/2 = 24−18 = 6 m. A velocidade final é −2 m/s, mas isso não altera o cálculo do deslocamento assinado.",
    "avançada",
    "aplicar equação horária com aceleração negativa",
    "Usar a velocidade final como se fosse constante durante todo o intervalo.",
    "Mantenha o sinal da aceleração e use a equação do deslocamento, não a distância percorrida."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "plano inclinado com atrito cinético",
    "Um bloco desliza para baixo em um plano inclinado de 37° com coeficiente de atrito cinético 0,25. Adote sen37°=0,6, cos37°=0,8 e g=10 m/s². A aceleração do bloco é:",
    [
      "2 m/s²",
      "3 m/s²",
      "4 m/s²",
      "6 m/s²"
    ],
    2,
    "Ao longo do plano: a = g(senθ − μcosθ) = 10(0,6 − 0,25·0,8) = 10(0,4) = 4 m/s².",
    "avançada",
    "decompor forças e incluir atrito em plano inclinado",
    "Subtrair o atrito usando a normal igual ao peso total, sem projetá-lo.",
    "Calcule N=mg cosθ e projete o peso ao longo do plano."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "força centrípeta",
    "Um corpo de massa 0,5 kg descreve movimento circular uniforme com velocidade 6 m/s em trajetória de raio 3 m. O módulo da força centrípeta é:",
    [
      "3 N",
      "4 N",
      "6 N",
      "9 N"
    ],
    2,
    "Fcentrípeta = mv²/r = 0,5·36/3 = 6 N.",
    "intermediária",
    "relacionar massa, velocidade e raio na força centrípeta",
    "Usar v/r em vez de v²/r.",
    "Confira as unidades e mantenha o quadrado da velocidade."
  ],
  [
    "fis-dinamica",
    "Física",
    "Dinâmica",
    "equilíbrio de torques",
    "Uma força perpendicular de 50 N atua a 0,40 m do eixo. Qual força perpendicular aplicada a 0,25 m do outro lado equilibra o torque?",
    [
      "50 N",
      "60 N",
      "75 N",
      "80 N"
    ],
    3,
    "No equilíbrio rotacional, os torques se igualam: 50·0,40 = F·0,25. Logo, F=20/0,25=80 N.",
    "avançada",
    "aplicar equilíbrio de momentos de força",
    "Somar forças sem considerar as distâncias ao eixo.",
    "Iguale os módulos dos torques em sentidos opostos."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "colisão perfeitamente inelástica",
    "Um carrinho de 2 kg move-se a 4 m/s e colide com outro de 3 kg inicialmente em repouso. Eles permanecem unidos após o choque. A velocidade do conjunto é:",
    [
      "0,8 m/s",
      "1,2 m/s",
      "1,6 m/s",
      "2,4 m/s"
    ],
    2,
    "Conservando a quantidade de movimento: 2·4 + 3·0 = (2+3)v. Assim, v=8/5=1,6 m/s.",
    "avançada",
    "aplicar conservação do momento linear em colisão inelástica",
    "Conservar energia cinética em colisão perfeitamente inelástica.",
    "Conserve o momento total e use a massa conjunta após o choque."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "energia elástica convertida em cinética",
    "Uma mola de constante elástica 200 N/m é comprimida 0,30 m e libera um bloco de 0,50 kg em superfície horizontal sem atrito. A velocidade do bloco ao perder contato com a mola é:",
    [
      "3 m/s",
      "4 m/s",
      "5 m/s",
      "6 m/s"
    ],
    3,
    "A energia elástica inicial é kx²/2 = 200·0,09/2 = 9 J. Convertendo em energia cinética: mv²/2=9; 0,25v²=9, logo v=6 m/s.",
    "avançada",
    "conservar energia mecânica entre mola e bloco",
    "Esquecer o fator 1/2 ou usar a compressão como deslocamento de força constante.",
    "Iguale energia potencial elástica e cinética no instante de liberação."
  ],
  [
    "fis-energia",
    "Física",
    "Trabalho, energia e potência",
    "teorema trabalho-energia com atrito",
    "Um bloco de 2 kg possui velocidade inicial 10 m/s. Uma força de atrito constante de 12 N atua ao longo de 5 m, em sentido contrário ao movimento. A energia cinética final é:",
    [
      "20 J",
      "30 J",
      "40 J",
      "60 J"
    ],
    2,
    "A energia cinética inicial é mv²/2=100 J. O trabalho do atrito é −12·5=−60 J. Pelo teorema trabalho-energia, Kf=100−60=40 J.",
    "avançada",
    "aplicar trabalho resultante à variação da energia cinética",
    "Somar o módulo do trabalho do atrito como se fosse positivo.",
    "Use o sinal do trabalho conforme o sentido da força em relação ao deslocamento."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "pressão hidrostática",
    "Em água de densidade 1000 kg/m³, a pressão manométrica a 12 m de profundidade, usando g=10 m/s², é:",
    [
      "1,2×10³ Pa",
      "1,2×10⁴ Pa",
      "1,2×10⁵ Pa",
      "1,2×10⁶ Pa"
    ],
    2,
    "A pressão manométrica é p=ρgh=1000·10·12=120 000 Pa = 1,2×10⁵ Pa.",
    "intermediária",
    "calcular pressão hidrostática por profundidade",
    "Somar a pressão atmosférica quando o enunciado pede pressão manométrica.",
    "Verifique se a pressão pedida é absoluta ou manométrica."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "empuxo e peso aparente",
    "Um corpo totalmente submerso desloca 0,004 m³ de água. Adotando ρ=1000 kg/m³ e g=10 m/s², o empuxo sobre o corpo é:",
    [
      "4 N",
      "20 N",
      "40 N",
      "400 N"
    ],
    2,
    "Pelo princípio de Arquimedes, E=ρfluido·g·Vdeslocado=1000·10·0,004=40 N.",
    "intermediária",
    "aplicar princípio de Arquimedes ao volume deslocado",
    "Usar a massa do corpo em vez da densidade do fluido e do volume deslocado.",
    "O empuxo depende do fluido e do volume imerso, não diretamente do material do corpo."
  ],
  [
    "fis-fluidos",
    "Física",
    "Fluidos",
    "prensa hidráulica e princípio de Pascal",
    "Uma prensa hidráulica possui êmbolo menor de área 4 cm² e maior de área 200 cm². Aplicando 40 N no êmbolo menor, a força ideal no maior é:",
    [
      "200 N",
      "800 N",
      "1200 N",
      "2000 N"
    ],
    3,
    "Pelo princípio de Pascal, F₁/A₁=F₂/A₂. Assim, F₂=40·(200/4)=2000 N.",
    "avançada",
    "usar igualdade de pressão em prensa hidráulica",
    "Inverter a razão das áreas e reduzir a força no êmbolo maior.",
    "A força é proporcional à área quando a pressão se transmite igualmente."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "equilíbrio térmico entre massas de água",
    "Misturam-se 200 g de água a 80 °C com 300 g de água a 20 °C, sem perdas de calor. A temperatura final é:",
    [
      "40 °C",
      "44 °C",
      "48 °C",
      "50 °C"
    ],
    1,
    "Como a substância é a mesma e não há perdas, Tf=(200·80+300·20)/(200+300)=22 000/500=44 °C.",
    "intermediária",
    "resolver calorimetria por conservação de energia",
    "Calcular a média simples sem ponderar pelas massas.",
    "Iguale o calor cedido ao absorvido, ou use média ponderada pelas massas."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "primeira lei da termodinâmica",
    "Um gás recebe 500 J de calor e realiza 200 J de trabalho sobre o ambiente. A variação de sua energia interna é:",
    [
      "−700 J",
      "−300 J",
      "300 J",
      "700 J"
    ],
    2,
    "Pela primeira lei, ΔU=Q−W, considerando W positivo quando realizado pelo gás. ΔU=500−200=300 J.",
    "avançada",
    "aplicar primeira lei com convenção de sinais explícita",
    "Somar o trabalho ao calor recebido sem observar que o gás realizou trabalho.",
    "Registre Q positivo quando o sistema recebe calor e W positivo quando o sistema realiza trabalho."
  ],
  [
    "fis-termica",
    "Física",
    "Calor e termodinâmica",
    "calor latente de fusão",
    "Para fundir completamente 0,20 kg de gelo a 0 °C, usando calor latente de fusão 334 kJ/kg, a energia necessária é:",
    [
      "16,7 kJ",
      "33,4 kJ",
      "66,8 kJ",
      "133,6 kJ"
    ],
    2,
    "Durante a fusão a temperatura permanece constante. Q=mL=0,20·334 kJ=66,8 kJ.",
    "intermediária",
    "aplicar calor latente em mudança de fase",
    "Usar calor específico e variação de temperatura quando não há variação térmica durante a mudança de fase.",
    "Diferencie aquecimento (mcΔT) de mudança de fase (mL)."
  ],
  [
    "fis-ondas",
    "Física",
    "Ondas e óptica",
    "efeito Doppler com observador em movimento",
    "Uma fonte sonora estacionária emite 500 Hz. Um observador aproxima-se dela a 34 m/s. Considerando a velocidade do som igual a 340 m/s, a frequência percebida é:",
    [
      "450 Hz",
      "500 Hz",
      "550 Hz",
      "600 Hz"
    ],
    2,
    "Para observador que se aproxima de fonte estacionária, f' = f(v+vo)/v = 500·(340+34)/340 = 550 Hz.",
    "avançada",
    "aplicar efeito Doppler com observador em movimento",
    "Usar a velocidade da fonte na fórmula quando é o observador que se move.",
    "Identifique quem se move e use o sinal que aumenta a frequência na aproximação."
  ],
  [
    "fis-ondas",
    "Física",
    "Ondas e óptica",
    "interferência em dupla fenda",
    "Em uma experiência de dupla fenda, λ=600 nm, distância entre fendas d=0,30 mm e distância até a tela L=2,0 m. A distância entre franjas claras consecutivas é:",
    [
      "2 mm",
      "3 mm",
      "4 mm",
      "6 mm"
    ],
    2,
    "O espaçamento é Δy=λL/d=(600×10⁻⁹·2)/(0,30×10⁻³)=4×10⁻³ m = 4 mm.",
    "avançada",
    "relacionar comprimento de onda, geometria e franjas de interferência",
    "Confundir distância entre fendas com distância entre franjas ou errar conversões de prefixos.",
    "Converta todos os valores para metros antes de substituir na expressão."
  ],
  [
    "fis-ondas",
    "Física",
    "Ondas e óptica",
    "harmônicos em corda fixa nas duas extremidades",
    "Uma corda de comprimento 0,80 m tem velocidade de propagação de 160 m/s. A frequência do terceiro harmônico é:",
    [
      "100 Hz",
      "200 Hz",
      "300 Hz",
      "400 Hz"
    ],
    2,
    "Para corda fixa nas duas extremidades, fn=n·v/(2L). No terceiro harmônico: f₃=3·160/(2·0,80)=300 Hz.",
    "intermediária",
    "calcular frequências de harmônicos em corda",
    "Usar f=v/L sem considerar as duas extremidades fixas.",
    "Calcule a fundamental e multiplique pelo número do harmônico."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "circuito misto e potência",
    "Um resistor de 6 Ω está em série com uma associação paralela de 3 Ω e 6 Ω, ligada a uma fonte ideal de 24 V. A potência dissipada no resistor de 6 Ω que está em série é:",
    [
      "24 W",
      "36 W",
      "54 W",
      "72 W"
    ],
    2,
    "A associação paralela equivale a 2 Ω; a resistência total é 8 Ω e a corrente total é 24/8=3 A. No resistor em série, P=I²R=9·6=54 W.",
    "avançada",
    "reduzir associação mista e calcular potência",
    "Somar diretamente todos os resistores sem reconhecer o ramo paralelo.",
    "Reduza o paralelo primeiro; depois calcule a corrente total e a potência do componente em série."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "leis de Kirchhoff em circuito misto",
    "Uma fonte ideal de 12 V alimenta um resistor de 2 Ω em série com um paralelo de 6 Ω e 3 Ω. A corrente no resistor de 3 Ω é:",
    [
      "1 A",
      "1,5 A",
      "2 A",
      "3 A"
    ],
    2,
    "O paralelo equivale a 2 Ω; em série com o primeiro resistor, Rtotal=4 Ω e Itotal=3 A. A queda no resistor em série é 6 V, então o paralelo também recebe 6 V. No ramo de 3 Ω, I=6/3=2 A.",
    "avançada",
    "aplicar redução de associação e lei de Ohm em cada ramo",
    "Distribuir igualmente a corrente em resistores paralelos de valores diferentes.",
    "Calcule primeiro a tensão comum aos ramos e depois a corrente de cada um."
  ],
  [
    "fis-eletrica",
    "Física",
    "Eletricidade e magnetismo",
    "lei de Faraday e força eletromotriz induzida",
    "Uma bobina de 100 espiras sofre redução uniforme do fluxo magnético por espira de 0,020 Wb para 0,005 Wb em 0,050 s. O módulo da força eletromotriz média induzida é:",
    [
      "3 V",
      "15 V",
      "30 V",
      "45 V"
    ],
    2,
    "Pela lei de Faraday, |ε|=N·|ΔΦ|/Δt=100·0,015/0,050=30 V.",
    "avançada",
    "aplicar lei de Faraday com número de espiras",
    "Esquecer o número de espiras ou usar fluxo final no lugar da variação.",
    "Calcule primeiro a variação absoluta do fluxo por espira e depois multiplique por N."
  ]
];
export const internationalQuestionsV48: RadarQuestion[] = specs.map((spec, index) => make(spec, index + 1));

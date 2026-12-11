import { makeV50Set, type V50QuestionSpec } from './question-bank-v50-utils.ts';
const specs: V50QuestionSpec[] = [
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "inferência de tom com concessão",
    "Leia: “O novo protocolo reduziu as etapas de conferência. Ainda assim, a equipe manteve uma verificação final para os casos de maior risco.” Qual conclusão é mais compatível com o trecho?",
    [
      "A verificação final foi abolida em todos os casos.",
      "A redução de etapas foi acompanhada por uma salvaguarda seletiva.",
      "O protocolo aumentou todas as etapas de conferência.",
      "Os casos de maior risco deixaram de ser analisados."
    ],
    1,
    "A expressão “ainda assim” introduz uma ressalva: a simplificação não eliminou a verificação final nos casos de maior risco.",
    "intermediária",
    "inferir uma ressalva em texto informativo",
    "Ler apenas a primeira frase e generalizar a redução para todos os casos.",
    "Observe o alcance da expressão concessiva e a restrição apresentada depois dela."
  ],
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "paráfrase sem perda de condição",
    "A afirmação “A medida será eficaz somente se houver manutenção periódica” pode ser reescrita, sem alterar seu sentido, como:",
    [
      "A manutenção periódica garante, por si só, qualquer resultado.",
      "A eficácia da medida depende da realização de manutenção periódica.",
      "A medida será eficaz mesmo sem manutenção.",
      "A manutenção periódica é consequência da eficácia."
    ],
    1,
    "“Somente se” estabelece uma condição necessária: sem manutenção periódica, a eficácia não está assegurada; isso não significa que a manutenção seja condição suficiente isolada.",
    "avançada",
    "preservar a relação lógica de condição necessária em uma paráfrase",
    "Trocar condição necessária por condição suficiente ou por consequência.",
    "Teste as duas direções: o texto exige manutenção para eficácia, mas não promete eficácia apenas por mantê-la."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "formação de palavras por prefixação e sufixação",
    "Na palavra “deslealdade”, a formação ocorre por:",
    [
      "composição por justaposição",
      "prefixação e sufixação a partir de “leal”",
      "parassíntese obrigatória a partir de “leal”",
      "derivação regressiva de “lealdade”"
    ],
    1,
    "A base “leal” recebe o prefixo “des-” e o sufixo nominal “-dade”, formando “deslealdade”. A palavra intermediária “lealdade” existe, por isso não é necessário classificar o processo como parassíntese.",
    "intermediária",
    "identificar afixos na estrutura de uma palavra",
    "Confundir a presença simultânea de prefixo e sufixo com parassíntese.",
    "Verifique se a forma com apenas um dos afixos também existe na língua."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "valor adverbial de meio em contexto",
    "Em “Os instrumentos ficaram meio instáveis durante o teste”, a palavra “meio” é:",
    [
      "numeral e varia para “meios”",
      "substantivo e funciona como núcleo do sujeito",
      "advérbio de intensidade e permanece invariável",
      "adjetivo e concorda com “instrumentos”"
    ],
    2,
    "“Meio” modifica o adjetivo “instáveis” com sentido de “um pouco”; nesse uso adverbial, é invariável.",
    "avançada",
    "distinguir advérbio de numeral fracionário pelo contexto",
    "Flexionar “meio” automaticamente por estar próximo de um substantivo plural.",
    "Observe qual palavra “meio” modifica: adjetivo, verbo ou substantivo."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "oração reduzida de particípio com valor temporal",
    "Em “Concluída a inspeção, a aeronave foi liberada”, a oração inicial equivale, em sentido, a:",
    [
      "Embora a inspeção fosse concluída",
      "Quando a inspeção foi concluída",
      "Para que a inspeção fosse concluída",
      "Porque a inspeção será concluída"
    ],
    1,
    "“Concluída a inspeção” é uma oração subordinada adverbial reduzida de particípio, com valor temporal: quando a inspeção foi concluída.",
    "intermediária",
    "reconhecer oração reduzida de particípio e seu valor circunstancial",
    "Classificar toda oração reduzida como causal ou adjetiva.",
    "Reponha a conjunção e o verbo flexionado que preservam a relação temporal."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "oração reduzida de infinitivo com valor temporal",
    "Em “Ao terminar o relatório, a equipe conferiu os anexos”, a oração “Ao terminar o relatório” expressa:",
    [
      "tempo",
      "concessão",
      "consequência",
      "comparação"
    ],
    0,
    "A construção “ao + infinitivo” indica simultaneidade ou proximidade temporal entre terminar o relatório e conferir os anexos.",
    "avançada",
    "classificar oração adverbial reduzida de infinitivo",
    "Interpretar “ao” como preposição sem considerar a relação entre as orações.",
    "Substitua por “quando terminou o relatório” e confira se o sentido central permanece."
  ],
  [
    "pt-concordancia",
    "Português",
    "Concordância",
    "concordância em construção um dos que",
    "Assinale a forma adequada à norma-padrão: “Ela é uma das candidatas que ___ os requisitos do edital.”",
    [
      "atende",
      "atendem",
      "atenderá",
      "atendesse"
    ],
    1,
    "O pronome relativo “que” retoma “candidatas”; por isso, o verbo da oração relativa fica no plural: “que atendem”.",
    "intermediária",
    "identificar o antecedente do pronome relativo para estabelecer concordância",
    "Concordar o verbo da oração relativa com “uma” em vez de “candidatas”.",
    "Localize o antecedente imediato de “que” e observe seu número."
  ],
  [
    "pt-concordancia",
    "Português",
    "Concordância",
    "concordância com expressão de quantidade e núcleo",
    "Complete: “Cerca de um terço dos equipamentos ___ substituído após a avaliação.”",
    [
      "foi",
      "foram",
      "serão",
      "sejam"
    ],
    0,
    "O núcleo da expressão partitiva é “um terço”, singular. A forma singular “foi substituído” concorda com esse núcleo.",
    "avançada",
    "analisar o núcleo de expressão partitiva",
    "Fazer o verbo concordar mecanicamente com “equipamentos”.",
    "Isole o núcleo da expressão quantitativa antes de decidir a flexão."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "regência do verbo obedecer",
    "Assinale a construção de acordo com a regência-padrão de “obedecer”:",
    [
      "Os candidatos obedeceram o regulamento.",
      "Os candidatos obedeceram ao regulamento.",
      "Os candidatos obedeceram no regulamento.",
      "Os candidatos obedeceram pelo regulamento."
    ],
    1,
    "No sentido de cumprir ou acatar, “obedecer” é transitivo indireto e rege a preposição “a”: obedecer ao regulamento.",
    "intermediária",
    "aplicar a regência verbal de obedecer",
    "Tratar “obedecer” como verbo transitivo direto por influência de outros verbos.",
    "Substitua mentalmente por “acatar” e compare a estrutura de regência."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "regência de aspirar em sentidos diferentes",
    "Assinale a frase em que “aspirar” foi empregado com a regência adequada ao sentido de desejar:",
    [
      "O técnico aspirou ao cargo de supervisor.",
      "O técnico aspirou o cargo de supervisor.",
      "O técnico aspirou no cargo de supervisor.",
      "O técnico aspirou pelo cargo de supervisor."
    ],
    0,
    "No sentido de desejar ou pretender, “aspirar” rege a preposição “a”: aspirar ao cargo. No sentido de sorver, o verbo é transitivo direto.",
    "avançada",
    "distinguir acepções e regências do mesmo verbo",
    "Aplicar a regência do sentido de sorver ao sentido de desejar.",
    "Identifique o significado do verbo antes de escolher a preposição."
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "metonímia por instituição e sede",
    "Na frase “O Planalto divulgou uma nota oficial”, a palavra “Planalto” representa:",
    [
      "uma forma de hipérbole",
      "a instituição ou o governo associado à sede",
      "uma comparação explícita",
      "um sentido literal de relevo geográfico"
    ],
    1,
    "O nome do local é usado para representar a instituição que nele funciona; trata-se de metonímia por associação entre sede e órgão.",
    "intermediária",
    "reconhecer metonímia em referência institucional",
    "Interpretar toda palavra concreta como referência literal ao objeto físico.",
    "Pergunte se o texto trata do lugar físico ou da instituição representada por ele."
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "oxímoro como figura de contradição aparente",
    "A expressão “silêncio ensurdecedor” reúne dois termos que, em sentido literal, parecem incompatíveis. Ela constitui principalmente:",
    [
      "uma antítese, que contrapõe ideias em segmentos distintos",
      "um oxímoro, que concentra a contradição em uma única expressão",
      "uma metonímia de causa e efeito",
      "uma comparação introduzida por conectivo"
    ],
    1,
    "O oxímoro combina termos semanticamente incompatíveis numa unidade; “silêncio ensurdecedor” concentra a contradição e intensifica o efeito expressivo.",
    "avançada",
    "distinguir oxímoro de antítese",
    "Classificar qualquer contraste como antítese sem observar a contradição interna.",
    "Verifique se há apenas oposição entre ideias ou uma combinação aparentemente incompatível."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "uso de mal e mau",
    "Complete corretamente: “O equipamento apresentou um ___ funcionamento, mas foi ___ utilizado após a revisão.”",
    [
      "mal / mau",
      "mau / mal",
      "mau / mau",
      "mal / mal"
    ],
    1,
    "“Mau” é adjetivo, oposto de bom, e caracteriza “funcionamento”; “mal” é advérbio, oposto de bem, e modifica “utilizado”.",
    "intermediária",
    "distinguir mal e mau pela classe gramatical",
    "Escolher a grafia apenas pelo som, sem identificar a função sintática.",
    "Substitua por “bom” ou “bem” e veja qual forma mantém a estrutura."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "distinção entre seção sessão e cessão",
    "Complete: “A ___ de treinamento ocorrerá após a ___ de documentos à nova ___ administrativa.”",
    [
      "sessão / seção / cessão",
      "seção / cessão / sessão",
      "sessão / cessão / seção",
      "cessão / sessão / seção"
    ],
    2,
    "“Sessão” é reunião ou período de atividade; “cessão” é ato de ceder; “seção” é divisão ou setor administrativo.",
    "avançada",
    "distinguir homófonos pela função semântica",
    "Escolher as palavras apenas pela sonoridade idêntica.",
    "Associe cada lacuna ao significado: evento, transferência ou divisão organizacional."
  ]
];
export const portugueseV50 = makeV50Set('pt', specs, "Elaboração autoral baseada na matriz de cobertura CFS 2/2027 e no relatório RADAR de fontes de Português por subtema. As referências foram usadas para conferir escopo e terminologia, não para copiar enunciados ou resoluções. Reutilização de material externo só é presumida quando a licença específica da obra/unidade permite.");

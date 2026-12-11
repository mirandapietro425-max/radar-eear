import { makeV51Set, type V51QuestionSpec } from './question-bank-v51-utils.ts';
const specs: V51QuestionSpec[] = [
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "comparação de taxas em texto com dados",
    "Um relatório registra 4 falhas em 200 horas de operação no setor A e 6 falhas em 600 horas no setor B. Qual leitura compara corretamente as taxas, sem confundir quantidade absoluta e frequência relativa?",
    [
      "O setor A tem taxa menor porque apresentou menos falhas no total.",
      "O setor B apresenta metade da taxa de falhas do setor A por 100 horas de operação.",
      "Os setores têm a mesma taxa porque ambos registraram falhas.",
      "O setor B tem o dobro da taxa porque registrou seis ocorrências."
    ],
    1,
    "No setor A, 4/200 corresponde a 2 falhas por 100 horas. No setor B, 6/600 corresponde a 1 falha por 100 horas. O total bruto é maior em B, mas sua taxa normalizada é metade da taxa de A.",
    "intermediária",
    "interpretar dados e comparar medidas relativas em um texto informativo",
    "Comparar apenas o número absoluto de ocorrências, ignorando o tempo de exposição.",
    "Calcule a taxa por uma mesma unidade de exposição antes de comparar os setores."
  ],
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "limite de generalização de amostra voluntária",
    "Uma pesquisa sobre hábitos de estudo recebeu respostas de 120 pessoas que decidiram participar voluntariamente de um formulário divulgado em um grupo de concurseiros. Dessas respostas, 84 indicaram estudo diário. Qual conclusão respeita o alcance dos dados?",
    [
      "Exatamente 70% de todos os candidatos do país estudam diariamente.",
      "A pesquisa prova que a maioria dos inscritos no concurso estuda diariamente.",
      "Entre os participantes que responderam, 70% declararam estudar diariamente; a amostra não garante representatividade de todos os candidatos.",
      "Como a participação foi voluntária, nenhuma porcentagem pode ser calculada."
    ],
    2,
    "84 dividido por 120 equivale a 70%. Esse percentual descreve os respondentes. Como a participação foi voluntária e a divulgação ocorreu em um grupo específico, não se pode generalizar automaticamente o resultado para toda a população de candidatos.",
    "avançada",
    "avaliar representatividade e alcance de uma conclusão estatística",
    "Estender um resultado de amostra voluntária a toda a população sem justificar a seleção.",
    "Separe o que a amostra efetivamente mede da população sobre a qual seria desejável concluir."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "derivação imprópria por substantivação",
    "Em “O jantar foi adiado por causa da inspeção”, a palavra “jantar” é empregada como substantivo. Considerando sua forma de origem, esse processo é classificado como:",
    [
      "derivação regressiva com retirada de sufixo",
      "derivação imprópria, pois uma forma verbal passa a exercer função nominal sem alteração formal",
      "composição por justaposição",
      "derivação parassintética com prefixo e sufixo"
    ],
    1,
    "A forma “jantar” existe como verbo e passa a funcionar como substantivo em “o jantar”. A mudança ocorre na classe gramatical, sem acréscimo ou retirada de afixos; por isso, é derivação imprópria ou conversão.",
    "intermediária",
    "identificar mudança de classe gramatical sem alteração morfológica",
    "Supor que toda formação de substantivo exige acréscimo de sufixo.",
    "Observe se houve mudança na forma da palavra ou apenas na função que ela exerce na frase."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "infinitivo pessoal em oração reduzida",
    "Complete segundo a norma-padrão: “Ao ___ os dados, os analistas perceberam a divergência entre as tabelas.” A forma verbal deve indicar que o sujeito do infinitivo é “os analistas”.",
    [
      "revisarem",
      "revisarão",
      "revisassem",
      "revisando"
    ],
    0,
    "O infinitivo pessoal flexionado em “revisarem” concorda com o sujeito plural “os analistas”. A construção “ao + infinitivo” expressa a circunstância temporal em que perceberam a divergência.",
    "avançada",
    "empregar o infinitivo pessoal em uma oração reduzida",
    "Usar o infinitivo impessoal mesmo quando a flexão explicita o sujeito plural da oração reduzida.",
    "Localize o sujeito da ação expressa pelo infinitivo antes de escolher a forma verbal."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "predicativo do objeto em construção transitiva",
    "Na oração “A comissão considerou o relatório insuficiente”, o termo “insuficiente” exerce a função de:",
    [
      "adjunto adnominal de “comissão”",
      "predicativo do objeto “o relatório”",
      "objeto indireto de “considerou”",
      "predicativo do sujeito “a comissão”"
    ],
    1,
    "“Insuficiente” atribui uma característica ao objeto direto “o relatório” como resultado da avaliação expressa pelo verbo “considerou”. Portanto, funciona como predicativo do objeto.",
    "intermediária",
    "identificar predicativo do objeto em uma oração",
    "Classificar todo adjetivo da oração como adjunto adnominal do substantivo mais próximo.",
    "Pergunte a que termo o adjetivo atribui uma qualidade e qual relação ele mantém com o verbo."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "partícula se como índice de indeterminação e pronome apassivador",
    "Compare: I. “Vendem-se equipamentos revisados.” II. “Precisa-se de técnicos experientes.” A classificação do “se” é, respectivamente:",
    [
      "índice de indeterminação do sujeito e pronome apassivador",
      "pronome apassivador e índice de indeterminação do sujeito",
      "conjunção integrante e pronome reflexivo",
      "pronome reflexivo nas duas orações"
    ],
    1,
    "Em I, “equipamentos” é sujeito paciente e o verbo concorda no plural: “vendem-se equipamentos”. Em II, o verbo “precisar” exige preposição “de”, e o sujeito fica indeterminado; o verbo permanece na terceira pessoa do singular.",
    "avançada",
    "distinguir pronome apassivador de índice de indeterminação do sujeito",
    "Classificar o “se” apenas pela presença da palavra, sem observar a regência e a concordância.",
    "Verifique se existe sujeito paciente que permita a transformação para a voz passiva analítica e observe se o verbo exige preposição."
  ],
  [
    "pt-concordancia",
    "Português",
    "Concordância",
    "concordância nominal com anexo",
    "Assinale a frase que segue a norma-padrão de concordância nominal:",
    [
      "Seguem anexo as planilhas solicitadas.",
      "Seguem anexas as planilhas solicitadas.",
      "Segue anexas as planilhas solicitadas.",
      "Seguem anexa as planilhas solicitadas."
    ],
    1,
    "“Anexas” funciona como adjetivo e concorda em gênero e número com “planilhas”, feminino plural. O verbo “seguem” também concorda com o sujeito plural.",
    "intermediária",
    "estabelecer concordância nominal entre adjetivo e substantivo",
    "Deixar “anexo” invariável mesmo quando empregado como adjetivo.",
    "Identifique o substantivo a que “anexo” se refere e confira gênero e número."
  ],
  [
    "pt-concordancia",
    "Português",
    "Concordância",
    "concordância em expressão predicativa com artigo",
    "Complete: “É ___ a entrada de pessoas sem identificação na área restrita.” A presença do artigo definido antes do substantivo exige:",
    [
      "proibido",
      "proibida",
      "proibidos",
      "proibirem"
    ],
    1,
    "Com o artigo definido “a”, o sujeito é “a entrada”, feminino singular, e o predicativo “proibida” concorda com ele. Sem artigo, construções genéricas como “É proibido entrada” podem seguir outra estrutura.",
    "avançada",
    "aplicar concordância nominal em construção predicativa",
    "Ignorar o artigo definido que determina a concordância do predicativo.",
    "Observe se o substantivo está determinado por artigo e estabeleça a concordância com o núcleo do sujeito."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "regência do verbo chegar",
    "Assinale a construção adequada à regência tradicional do verbo “chegar” no sentido de atingir um lugar:",
    [
      "Os técnicos chegaram no hangar às oito horas.",
      "Os técnicos chegaram ao hangar às oito horas.",
      "Os técnicos chegaram pelo hangar às oito horas.",
      "Os técnicos chegaram do hangar às oito horas."
    ],
    1,
    "Na norma-padrão tradicional, “chegar” no sentido de atingir um destino rege a preposição “a”: chegar ao hangar. O uso de “em” é frequente na fala, mas não é a construção normativa cobrada aqui.",
    "intermediária",
    "aplicar a regência de chegar no sentido de alcançar um destino",
    "Transferir para “chegar” a preposição usada com verbos como “entrar em”.",
    "Identifique o sentido de destino e verifique a preposição exigida pelo verbo na norma-padrão."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "regência de esquecer-se",
    "Complete conforme a regência tradicional: “O técnico esqueceu-se ___ conferir o registro antes da partida.”",
    [
      "a",
      "de",
      "com",
      "em"
    ],
    1,
    "Na construção pronominal “esquecer-se”, o verbo rege a preposição “de”: esquecer-se de algo ou de fazer algo. Sem o pronome, também existe a construção transitiva direta “esquecer algo”.",
    "avançada",
    "distinguir a regência de esquecer e esquecer-se",
    "Aplicar à forma pronominal a mesma estrutura da forma não pronominal.",
    "Observe se o verbo está acompanhado do pronome “se” e selecione a regência correspondente."
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "eufemismo em expressão contextual",
    "Na frase “Após longa enfermidade, o servidor nos deixou”, a expressão “nos deixou” foi utilizada principalmente como:",
    [
      "hipérbole para exagerar a duração da doença",
      "eufemismo para comunicar a morte de modo atenuado",
      "metonímia para indicar o local da enfermidade",
      "antítese para contrapor doença e saúde"
    ],
    1,
    "“Nos deixou” substitui uma expressão direta relacionada à morte por uma formulação atenuada. O recurso reduz o impacto da informação e caracteriza um eufemismo.",
    "intermediária",
    "reconhecer eufemismo pelo efeito de atenuação do sentido",
    "Interpretar a expressão apenas em seu sentido literal de afastamento físico.",
    "Considere o contexto e pergunte se a formulação suaviza uma informação potencialmente desagradável."
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "hiperonímia e hiponímia em relação lexical",
    "Na relação entre “avião”, “helicóptero” e “aeronave”, a palavra “aeronave” funciona como:",
    [
      "hipônimo de “avião” e “helicóptero”",
      "hiperônimo de “avião” e “helicóptero”",
      "antônimo de “helicóptero”",
      "homônimo de “avião”"
    ],
    1,
    "“Aeronave” designa uma classe mais abrangente que inclui aviões e helicópteros. Portanto, é hiperônimo; “avião” e “helicóptero” são seus hipônimos.",
    "avançada",
    "identificar relações hierárquicas de sentido entre palavras",
    "Confundir termo geral com termo específico.",
    "Verifique qual palavra nomeia a categoria mais ampla e quais nomeiam membros ou tipos dessa categoria."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "distinção entre senão e se não",
    "Complete corretamente: “___ houver autorização, o acesso será bloqueado; revise o cadastro, ___ a pendência persistirá.”",
    [
      "Senão / se não",
      "Se não / senão",
      "Se não / se não",
      "Senão / senão"
    ],
    1,
    "“Se não” introduz uma condição negativa: caso não haja autorização. “Senão”, na segunda lacuna, significa “caso contrário”: revise o cadastro, caso contrário a pendência persistirá.",
    "intermediária",
    "distinguir senão e se não pelo valor sintático e semântico",
    "Confundir a condição negativa “se não” com a consequência alternativa “senão”.",
    "Teste “caso não” na primeira lacuna e “caso contrário” na segunda."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "distinção entre acerca de a cerca de e há cerca de",
    "Complete: “A reunião discutiu ___ do novo edital; o auditório fica ___ de dois quilômetros daqui; o regulamento foi publicado ___ três meses.”",
    [
      "há cerca / acerca / a cerca de",
      "acerca / a cerca de / há cerca de",
      "a cerca de / há cerca / acerca de",
      "acerca de / há cerca de / a cerca"
    ],
    1,
    "“Acerca de” significa “sobre”; “a cerca de” indica distância aproximada; “há cerca de” indica tempo decorrido. As três expressões têm funções distintas.",
    "avançada",
    "distinguir locuções homófonas de acordo com o sentido",
    "Usar “há” para distância ou “a” para tempo decorrido sem analisar a referência temporal.",
    "Classifique cada lacuna: assunto, distância física ou tempo passado."
  ]
];
export const portugueseV51 = makeV51Set('pt', specs, "Itens autorais do RADAR, elaborados a partir da matriz editorial do Anexo IV do CFS 2/2027 e do relatório interno de fontes de Português por subtema. Fontes abertas orientam escopo e terminologia; enunciados, dados, alternativas e resoluções são originais, sem transcrição de exercícios protegidos.");

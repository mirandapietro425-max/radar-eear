import { makeV49Set, type V49QuestionSpec } from './question-bank-v49-utils.ts';
const specs: V49QuestionSpec[] = [
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "tese condicionada por ressalva",
    "Leia: “A automatização reduziu o tempo de triagem, mas transferiu parte do trabalho para a conferência. O ganho só será efetivo se essa etapa adicional não anular a economia inicial.” A conclusão mais fiel é:",
    [
      "A automatização elimina todo trabalho humano.",
      "O ganho de eficiência depende do balanço entre tempo economizado e conferência adicional.",
      "A conferência deve ser eliminada.",
      "A triagem manual é sempre mais rápida."
    ],
    1,
    "O texto condiciona o benefício líquido ao custo da etapa posterior; não rejeita a automatização nem afirma que ela elimina todo trabalho humano.",
    "avançada",
    "inferir tese com condição limitadora",
    "Ignorar o adversativo “mas” e considerar apenas o ganho inicial.",
    "Compare o ganho inicial com a condição apresentada na última frase."
  ],
  [
    "pt-leitura",
    "Português",
    "Interpretação",
    "limite de inferência causal",
    "Um levantamento encontrou menos falhas nas equipes que receberam mais horas de treinamento. Como não houve distribuição aleatória nem controle de experiência prévia, qual conclusão é metodologicamente adequada?",
    [
      "O treinamento foi a causa exclusiva da redução.",
      "A associação é compatível com um efeito do treinamento, mas não demonstra causalidade por si só.",
      "A experiência prévia não pode influenciar falhas.",
      "A pesquisa prova que aumentar horas sempre reduz falhas."
    ],
    1,
    "A associação é evidência, mas outras variáveis podem explicar parte da diferença. Sem controle, não se prova causalidade exclusiva.",
    "avançada",
    "avaliar alcance lógico de informação estatística",
    "Confundir correlação observada com causa comprovada.",
    "Procure variáveis alternativas que possam explicar ambas as medidas."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "correlação verbal em hipótese passada",
    "Complete: “Se os fiscais ___ a divergência na primeira análise, o documento não ___ devolvido para correção.”",
    [
      "identificassem / seria",
      "tivessem identificado / teria sido",
      "identificariam / fosse",
      "tenham identificado / será"
    ],
    1,
    "A condição não realizada no passado usa “tivessem identificado”; a consequência contrafactual, “teria sido devolvido”.",
    "avançada",
    "correlacionar tempos em período condicional irreal",
    "Usar imperfeito do subjuntivo para hipótese passada encerrada.",
    "Identifique se a condição e o resultado pertencem a um passado não realizado."
  ],
  [
    "pt-gramatica",
    "Português",
    "Gramática",
    "colocação pronominal com palavra negativa",
    "Assinale a frase que atende à norma-padrão quanto à colocação do pronome:",
    [
      "A equipe jamais comunicou-lhe a alteração.",
      "A equipe jamais lhe comunicou a alteração.",
      "A equipe jamais comunicaria-lhe a alteração.",
      "A equipe jamais comunicar-lhe-ia a alteração."
    ],
    1,
    "O advérbio negativo “jamais” atrai o pronome, exigindo próclise: “jamais lhe comunicou”.",
    "intermediária",
    "aplicar próclise diante de palavra negativa",
    "Preferir ênclise por considerar que o pronome deve seguir o verbo.",
    "Localize palavras negativas antes de decidir a posição do pronome."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "oração completiva nominal",
    "Em “A equipe tinha certeza de que os dados seriam conferidos”, a oração iniciada por “de que” exerce função de:",
    [
      "objeto indireto de “tinha”",
      "complemento nominal de “certeza”",
      "sujeito de “seriam”",
      "adjunto adverbial de finalidade"
    ],
    1,
    "A oração completa o sentido do substantivo abstrato “certeza”, introduzido pela preposição “de”; é subordinada substantiva completiva nominal.",
    "avançada",
    "classificar oração substantiva pela função sintática",
    "Confundir complemento de nome com complemento exigido pelo verbo.",
    "Identifique qual termo fica semanticamente incompleto sem a oração."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "coordenação explicativa e conclusiva",
    "Compare: I. “Revise o quadro, pois há uma divergência.” II. “Há uma divergência; portanto, revise o quadro.” As conjunções destacadas são, respectivamente:",
    [
      "explicativa e conclusiva",
      "conclusiva e explicativa",
      "causal e adversativa",
      "adversativa e alternativa"
    ],
    0,
    "Em I, “pois” justifica a ordem; em II, “portanto” apresenta conclusão decorrente da informação anterior.",
    "avançada",
    "distinguir relações lógico-sintáticas entre coordenadas",
    "Classificar a conjunção sem observar a relação entre as orações.",
    "Pergunte se a oração justifica uma ordem ou conclui um raciocínio."
  ],
  [
    "pt-sintaxe",
    "Português",
    "Sintaxe",
    "oração adjetiva explicativa",
    "Em “Os relatórios, que haviam sido revisados, seguiram para a chefia”, as vírgulas indicam que a oração “que haviam sido revisados”:",
    [
      "restringe o grupo aos relatórios revisados",
      "acrescenta explicação sobre todos os relatórios mencionados",
      "exerce função de objeto direto",
      "expressa uma condição para o envio"
    ],
    1,
    "A oração adjetiva explicativa vem isolada por vírgulas e acrescenta informação sobre o referente já delimitado; sem as vírgulas, a leitura seria restritiva.",
    "avançada",
    "distinguir oração adjetiva explicativa e restritiva pela pontuação",
    "Tratar as vírgulas como pausa sem efeito sobre a referência.",
    "Retire as vírgulas e compare se o grupo de relatórios fica delimitado."
  ],
  [
    "pt-concordancia",
    "Português",
    "Concordância",
    "sujeito partitivo com núcleo singular",
    "Complete conforme a concordância com o núcleo do sujeito: “A maior parte das medições ___ repetida após a manutenção.”",
    [
      "foram",
      "foi",
      "seriam",
      "sejam"
    ],
    1,
    "O núcleo do sujeito é “parte”, singular. A concordância solicitada com esse núcleo é “foi repetida”.",
    "intermediária",
    "identificar núcleo de sujeito partitivo",
    "Concordar automaticamente com o substantivo plural após “de”.",
    "Localize o núcleo do sujeito antes de flexionar o verbo."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "regência de assistir no sentido de presenciar",
    "Assinale a construção adequada à norma-padrão tradicional:",
    [
      "Os candidatos assistiram o treinamento técnico.",
      "Os candidatos assistiram ao treinamento técnico.",
      "Os candidatos assistiram no treinamento técnico.",
      "Os candidatos assistiram do treinamento técnico."
    ],
    1,
    "No sentido de presenciar, “assistir” rege a preposição “a”. Diante do artigo masculino “o”, ocorre “ao treinamento”.",
    "intermediária",
    "distinguir acepções e regência de assistir",
    "Usar a regência do sentido de ajudar no sentido de presenciar.",
    "Identifique o sentido do verbo antes de escolher a preposição."
  ],
  [
    "pt-regencia",
    "Português",
    "Regência e crase",
    "regência de preferir",
    "Assinale a frase de acordo com a regência tradicional do verbo “preferir”:",
    [
      "A comissão prefere mais a revisão do que o arquivamento.",
      "A comissão prefere a revisão ao arquivamento.",
      "A comissão prefere antes a revisão que o arquivamento.",
      "A comissão prefere pela revisão em vez do arquivamento."
    ],
    1,
    "A construção tradicional é “preferir X a Y”, sem o intensificador comparativo “mais”.",
    "avançada",
    "aplicar regência de verbo bitransitivo",
    "Acrescentar “mais” ou substituir a preposição exigida.",
    "Use a estrutura preferir um termo a outro."
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "ambiguidade de pronome possessivo",
    "Em “O chefe informou ao técnico que sua escala seria alterada”, a ambiguidade decorre:",
    [
      "da polissemia do verbo “informar”",
      "da referência incerta do possessivo “sua”",
      "da ausência de sujeito na oração principal",
      "da concordância nominal de “alterada”"
    ],
    1,
    "“Sua escala” pode pertencer ao chefe ou ao técnico. O possessivo não explicita o referente e cria ambiguidade referencial.",
    "intermediária",
    "identificar ambiguidade referencial",
    "Atribuir o possessivo automaticamente ao termo mais próximo.",
    "Teste a frase substituindo “sua” por “do chefe” e “do técnico.”"
  ],
  [
    "pt-semantica",
    "Português",
    "Semântica e léxico",
    "pressuposição acionada por verbo",
    "Em “A equipe voltou a registrar as ocorrências no sistema”, a construção “voltou a registrar” pressupõe que:",
    [
      "o sistema foi criado naquele momento",
      "a equipe já havia registrado ocorrências anteriormente",
      "as ocorrências nunca foram registradas",
      "o registro foi definitivamente encerrado"
    ],
    1,
    "“Voltar a fazer” pressupõe a ocorrência anterior da ação e indica sua retomada, sem afirmar que ela havia sido concluída definitivamente.",
    "avançada",
    "reconhecer pressupostos lexicais",
    "Confundir retomada com início absoluto da atividade.",
    "Pergunte o que precisa ter ocorrido antes para que alguém possa “voltar” a fazer algo."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "por que porque por quê porquê em período",
    "Complete: “Não se sabe ___ a inspeção foi suspensa, ___ faltava uma autorização; esse foi o ___ da suspensão, e a equipe perguntou: ‘___?’”",
    [
      "porque / por que / por quê / porquê",
      "por que / porque / porquê / por quê",
      "por quê / porque / por que / porquê",
      "porquê / por quê / porque / por que"
    ],
    1,
    "Na pergunta indireta usa-se “por que”; a causa é introduzida por “porque”; o substantivo é “porquê”; no final de pergunta, “por quê” recebe acento.",
    "avançada",
    "distinguir as quatro grafias conforme a função sintática",
    "Escolher a forma apenas pela posição sem reconhecer a função.",
    "Classifique cada lacuna: pergunta, causa, nome ou pergunta no final."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "há e a em tempo decorrido e futuro",
    "Considerando as expressões que indicam tempo decorrido e tempo futuro, assinale a frase em que “há” e “a” foram empregados corretamente:",
    [
      "A inspeção ocorreu a três dias e será retomada há duas horas.",
      "A inspeção ocorreu há três dias e será retomada daqui a duas horas.",
      "A inspeção ocorreu à três dias e será retomada daqui há duas horas.",
      "A inspeção ocorreu há três dias e será retomada daqui há duas horas."
    ],
    1,
    "“Há três dias” indica tempo decorrido; “daqui a duas horas” indica intervalo futuro. Não se usa crase nesse contexto.",
    "intermediária",
    "distinguir tempo decorrido e tempo futuro",
    "Usar “há” sempre que a expressão indicar duração.",
    "Associe “há” ao passado e “daqui a” ao tempo que falta."
  ],
  [
    "pt-ortografia",
    "Português",
    "Ortografia e recursos expressivos",
    "hífen e grafia de prefixos",
    "Assinale a alternativa em que todas as palavras estão grafadas corretamente:",
    [
      "microondas, anti-social, auto-escola, infraestrutura",
      "micro-ondas, antissocial, autoescola, infraestrutura",
      "micro-ondas, anti-social, auto-escola, infra-estrutura",
      "microondas, antissocial, autoescola, infra-estrutura"
    ],
    1,
    "“Micro-ondas” recebe hífen pelo encontro de vogais iguais; “antissocial” dobra o s; “autoescola” e “infraestrutura” são grafadas sem hífen.",
    "avançada",
    "aplicar regras de hífen e duplicação consonantal",
    "Generalizar a regra de hífen para todos os prefixos terminados em vogal.",
    "Verifique o encontro de vogais e os casos em que a consoante inicial é duplicada."
  ]
];
export const portugueseV49 = makeV49Set('pt', specs);

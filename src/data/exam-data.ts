export const examEditions = [
  {
    id:'cfs-2-2027',
    label:'CFS 2 2027',
    course:'Curso de Formação de Sargentos da Aeronáutica',
    examDate:'2026-11-22T00:00:00-03:00',
    inscriptionStart:'2026-06-11T10:00:00-03:00',
    inscriptionEnd:'2026-07-02T15:00:00-03:00',
    fee:'R$ 100,00',
    source:'https://ingresso.eear.fab.mil.br/SOO/home/processa_home.php?pagina=1&sigla_conc=CFS+2+2027',
    status:'prova-realizada-aguardando-resultado',
    note:'Prova escrita realizada em 22/11/2026. Na consulta de 10/12/2026, o portal oficial indicava gabaritos oficiais e resultados provisórios para 11/12/2026; confira possíveis atualizações na própria EEAR.'
  },
  {
    id:'cfs-1-2027',
    label:'CFS 1 2027',
    course:'Curso de Formação de Sargentos da Aeronáutica',
    examDate:'2026-05-31T00:00:00-03:00',
    inscriptionStart:'2026-02-13T10:00:00-03:00',
    inscriptionEnd:'2026-03-06T15:00:00-03:00',
    fee:'R$ 100,00',
    source:'https://ingresso.eear.fab.mil.br/?concurso=CFS+1+2027',
    status:'encerrada',
    note:'Edição oficial já realizada; mantida como histórico de referência. A fonte oficial permanece como referência de verdade.'
  },
] as const;
export const officialEearSource='https://www.fab.mil.br/admissao/militares-de-carreira/eear/';

export const editorialSubjects = [
  {id:'portugues',name:'Português',image:'/assets/subjects/portugues.svg',topics:['interpretação','gramática','sintaxe','concordância','regência','crase','semântica','ortografia','figuras de linguagem','formação de palavras']},
  {id:'ingles',name:'Inglês',image:'/assets/subjects/ingles.svg',topics:['reading','vocabulário','tempos verbais','pronomes','determinantes','modais','voz passiva','discurso indireto','conectivos','preposições']},
  {id:'matematica',name:'Matemática',image:'/assets/subjects/matematica.svg',topics:['álgebra','geometria plana','trigonometria','álgebra avançada','estatística','geometria espacial','analítica']},
  {id:'fisica',name:'Física',image:'/assets/subjects/fisica.svg',topics:['fundamentos','mecânica','gravitação','fluidos','calor','termodinâmica','ondas','óptica','eletricidade','eletromagnetismo','radiação']},
] as const;

export type ExamPhase = { id:string; label:string; start:string; end?:string; note?:string };
/**
 * Fases posteriores à prova escrita do CFS 2/2027.
 * Fonte primária: portal oficial EEAR e alteração publicada pela DIRENS/CENDOC.
 * A página HTML da alteração apresenta divergência na identificação de anexo;
 * confira o BCA e o portal oficial antes de tomar providências.
 */
export const examTimelines:Record<string,{source:string;amendmentSource:string;calendarNote:string;phases:ExamPhase[]}> = {
  'cfs-2-2027':{
    source:'https://ingresso.eear.fab.mil.br/SOO/home/processa_home.php?pagina=1&sigla_conc=CFS+2+2027',
    amendmentSource:'https://www.sislaer.fab.mil.br/TerminalWebCENDOC/VisualizadorHtml?codigoArquivo=51259&tipoMidia=0',
    calendarNote:'Calendário consultado no portal EEAR e na alteração publicada pela DIRENS em novembro de 2026. A página HTML do CENDOC tem divergência na identificação do anexo; confirme datas e convocação no BCA e no portal oficial antes de se deslocar ou tomar providências.',
    phases:[
      {id:'gab-prov',label:'Gabaritos provisórios',start:'2026-11-24T00:00:00-03:00'},
      {id:'gab-oficial',label:'Gabaritos oficiais e resultado provisório',start:'2026-12-11T00:00:00-03:00'},
      {id:'resultado',label:'Resultado das provas',start:'2027-01-07T00:00:00-03:00'},
      {id:'conv',label:'Convocação para a Concentração Intermediária',start:'2027-01-15T00:00:00-03:00'},
      {id:'saude',label:'Inspeção de saúde e exame psicológico',start:'2027-02-16T00:00:00-03:00',end:'2027-02-26T23:59:00-03:00'},
      {id:'saude-recurso',label:'Período indicado para INSPSAU em grau de recurso',start:'2027-03-29T00:00:00-03:00',end:'2027-04-02T23:59:00-03:00',note:'Data constante da atualização consultada no CENDOC; confirmar publicação correspondente no BCA e o chamamento individual.'},
      {id:'taf',label:'Teste de Avaliação do Condicionamento Físico',start:'2027-04-26T00:00:00-03:00',end:'2027-04-30T23:59:00-03:00'},
      {id:'hetero',label:'Procedimento de heteroidentificação',start:'2027-05-19T00:00:00-03:00'},
      {id:'matricula',label:'Concentração final, matrícula e início do curso',start:'2027-06-27T00:00:00-03:00'}
    ]
  }
};

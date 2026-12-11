export type LearningEvent = {
  type: string; entityId: string; createdAt: string; seconds?: number; correct?: boolean; subject?: string;
  meta?: Record<string, string|number|boolean|undefined>;
};
export type ReviewItem = { memoryState:string; stability:number; repetitionCount:number; lapseCount:number; lastSeenAt?:string; lastCorrectAt?:string; lastWrongAt?:string; lastConfidence?:number; averageElapsedMs:number; nextReviewAt:string; intervalDays:number; easiness:number };
export type ResumeState = { user_id:string; content_type:string; content_id:string; subcontent_id?:string; route:string; position?:number; current_question_index?:number; elapsed_seconds:number; scroll_position?:number; started_at:string; last_activity_at:string; status:'started'|'active'|'paused'|'abandoned'|'completed'|'expired'; metadata_json?:Record<string,unknown> };

export function qualityFrom(correct:boolean, confidence:number){
  if(!correct)return 0;
  return confidence===3?5:confidence===2?4:3;
}

export function updateMemory(prev:ReviewItem|undefined, correct:boolean, confidence:number, elapsedMs:number, now=new Date()):ReviewItem {
  const old=prev ?? {memoryState:'new',stability:0,repetitionCount:0,lapseCount:0,averageElapsedMs:0,nextReviewAt:now.toISOString(),intervalDays:0,easiness:2.5};
  const quality=qualityFrom(correct,confidence);
  let repetitionCount=old.repetitionCount,lapseCount=old.lapseCount,stability=Math.max(.1,old.stability),interval=Math.max(1,old.intervalDays),easiness=old.easiness;
  if(quality<3){ repetitionCount=0;lapseCount+=1;stability*=.5;interval=1;easiness=Math.max(1.3,easiness-.2); }
  else { repetitionCount+=1; const confidenceFactor=confidence===3?1.25:confidence===2?1:0.85; const speedFactor=elapsedMs>0&&elapsedMs<10000?1.1:1; interval=repetitionCount===1?1:repetitionCount===2?3:Math.min(90,Math.max(1,Math.round(interval*easiness*confidenceFactor*speedFactor))); stability=Math.min(100,stability+quality*confidenceFactor*8); easiness=Math.min(3.0,easiness+.05); }
  const state=quality<3?(repetitionCount?'relearning':'learning'):(repetitionCount<2?'young':repetitionCount<4?'review':repetitionCount<8?'stable':'mastered');
  const next=new Date(now); next.setDate(next.getDate()+interval);
  return {memoryState:state,stability,repetitionCount,lapseCount,lastSeenAt:now.toISOString(),lastCorrectAt:correct?now.toISOString():old.lastCorrectAt,lastWrongAt:correct?old.lastWrongAt:now.toISOString(),lastConfidence:confidence,averageElapsedMs:old.averageElapsedMs?Math.round((old.averageElapsedMs+elapsedMs)/2):elapsedMs,nextReviewAt:next.toISOString(),intervalDays:interval,easiness};
}

function localDayKey(iso:string){const d=new Date(iso);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
const validActivityTypes = new Set(['session_completed','session_finished','question_answered','review_completed','reviewed','game_completed','finished_game','book_progress','bible_chapter_completed','experiment_completed','topic_completed','bible_daily_completed']);
export function getValidActivityDays(events:LearningEvent[], minStudyMinutes=5){
  const byDay=new Map<string,LearningEvent[]>();
  for(const e of events){if(!validActivityTypes.has(e.type))continue;const day=localDayKey(e.createdAt);(byDay.get(day)??byDay.set(day,[]).get(day)!).push(e);}
  let count=0;
  for(const dayEvents of byDay.values()){
    const studySeconds=dayEvents.filter(e=>e.type==='session_completed'||e.type==='session_finished').reduce((n,e)=>n+(e.seconds||0),0);
    const validNonSession=dayEvents.some(e=>!['session_completed','session_finished'].includes(e.type));
    if(studySeconds >= minStudyMinutes*60 || validNonSession) count++;
  }
  return count;
}

export function computeProgress(events:LearningEvent[]){
  const attempts=events.filter(e=>e.type==='question_answered');
  const correct=attempts.filter(e=>e.correct).length;
  const completed=new Set(events.filter(e=>e.type==='content_completed'||e.type==='topic_completed'||e.type==='game_completed'||e.type==='finished_game').map(e=>e.entityId));
  const seconds=events.filter(e=>e.type==='session_completed'||e.type==='session_finished').reduce((n,e)=>n+(e.seconds||0),0);
  const days=getValidActivityDays(events);
  const reviewCompleted=events.filter(e=>e.type==='review_completed'||e.type==='reviewed').length;
  const bookStarts=new Set(events.filter(e=>e.type==='book_opened'||e.type==='book_progress').map(e=>e.entityId));
  const bibleChapters=new Set(events.filter(e=>e.type==='bible_chapter_completed').map(e=>e.entityId));
  return {attempts:attempts.length,correct,accuracy:attempts.length?correct/attempts.length:null,seconds,completed:completed.size,activeDays:days,reviewCompleted,booksStarted:bookStarts.size,bibleChaptersCompleted:bibleChapters.size};
}

export function recommendNext(args:{events:LearningEvent[]; reviews:Record<string,ReviewItem>; lastResume?:ResumeState; now?:Date; goalMinutes:number; availableMinutes:number; currentSubject?:string; examRelevance?:Record<string,number>; preferredSubjects?:string[]}){
  const now=args.now??new Date();
  const nowMs=now.getTime();
  const events=Array.isArray(args.events)?args.events:[];
  const attempts=events.filter(e=>e?.type==='question_answered');
  const sessions=events.filter(e=>e && (e.type==='session_completed'||e.type==='session_finished'));
  const recentCutMs=nowMs-7*86400000;
  const todayKey=localDayKey(now.toISOString());
  const availableMinutes=Math.max(0,Number(args.availableMinutes)||0);
  const goalMinutes=Math.max(1,Number(args.goalMinutes)||1);
  const validTimestamp=(value:string)=>{const n=Date.parse(value);return Number.isFinite(n)&&n<=nowMs?n:0};
  const validSessions=sessions.map(e=>({...e,_time:validTimestamp(e.createdAt)})).filter(e=>e._time>0);
  const studiedToday=validSessions.filter(e=>localDayKey(e.createdAt)===todayKey).reduce((n,e)=>n+Math.max(0,Number(e.seconds)||0),0)/60;
  const recentSessions=validSessions.filter(e=>e._time>=nowMs-14*86400000);
  const recentStudyMinutes=recentSessions.reduce((n,e)=>n+Math.max(0,Number(e.seconds)||0),0)/60;
  const fatigue=recentStudyMinutes>=120||studiedToday>=90;

  // Retomadas antigas ou com destinos externos não devem prender o painel inicial.
  const resume=args.lastResume;
  const resumeTime=resume?validTimestamp(resume.last_activity_at||resume.started_at):0;
  const resumeAgeDays=resumeTime?(nowMs-resumeTime)/86400000:Infinity;
  const resumeRoute=String(resume?.route||'').trim();
  const safeResumeRoute=resumeRoute.startsWith('/')&&!resumeRoute.startsWith('//')&&!/^https?:/i.test(resumeRoute)&&!/[\r\n]/.test(resumeRoute);
  const resumable=Boolean(
    resume&&['started','active','paused'].includes(resume.status)&&
    resumeAgeDays<=30&&safeResumeRoute
  );
  if(resumable&&resume){
    return {type:'continue',reason:'continuity',title:'Continuar exatamente de onde parou',detail:`Retome ${resume.content_type} no ponto salvo.`,href:resumeRoute,score:1};
  }

  const due=Object.entries(args.reviews||{}).filter(([,r])=>{
    const next=Date.parse(String(r?.nextReviewAt||''));
    return Number.isFinite(next)&&next<=nowMs;
  });
  if(due.length){
    return {type:'review',reason:'overdue_review',title:'Revisar agora',detail:`${due.length} revisão${due.length>1?'ões':''} vencida${due.length>1?'s':''}.`,href:'/revisoes',score:0.95};
  }
  if(fatigue&&availableMinutes<=20){
    return {type:'rest',reason:'fatigue',title:'Fazer uma pausa curta',detail:'Você já acumulou bastante estudo recentemente. Use o tempo disponível para uma pausa ou uma retomada leve.',href:'/ciclo',score:.75};
  }

  type Candidate={subject:string;topic:string;contentId:string;wrong:number;total:number;last:number;recentWrong:number;recentTotal:number;risk:number;recentRisk:number};
  const candidateMap=new Map<string,Candidate>();
  for(const e of attempts){
    const timestamp=validTimestamp(e.createdAt);
    if(!timestamp)continue;
    const topic=String(e.meta?.topic||e.entityId||'Tema').trim();
    const subject=String(e.subject||e.meta?.subject||'').trim();
    const contentId=String(e.meta?.contentId||'').trim();
    const key=`${subject}::${contentId||topic}`;
    const x=candidateMap.get(key)||{subject,topic,contentId,wrong:0,total:0,last:0,recentWrong:0,recentTotal:0,risk:0,recentRisk:0};
    const correct=e.correct===true;
    const confidence=Number(e.meta?.confidence||0);
    const doubt=e.meta?.marked_doubt===true;
    // Erro tem maior peso; dúvida e baixa confiança antecipam uma revisão sem
    // transformar uma única resposta correta e insegura em diagnóstico definitivo.
    const signal=Math.min(1.5,(correct?0:1)+(doubt ? 0.4 : 0)+(confidence===1 ? 0.45 : confidence===2 ? 0.2 : 0));
    x.total++;
    if(!correct)x.wrong++;
    x.risk+=signal;
    x.last=Math.max(x.last,timestamp);
    if(timestamp>=recentCutMs){
      x.recentTotal++;
      x.recentRisk+=signal;
      if(!correct)x.recentWrong++;
    }
    candidateMap.set(key,x);
  }

  const normalize=(value:string)=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const preferences=(args.preferredSubjects||[]).map(normalize);
  const currentSubject=normalize(args.currentSubject||'');
  const candidates=[...candidateMap.values()].filter(x=>{
    const meanRisk=x.total?x.risk/x.total:0;
    const recentRisk=x.recentTotal?x.recentRisk/x.recentTotal:0;
    // Com pouca amostra, só um erro ou sinal combinado recente gera sugestão
    // exploratória; a fragilidade consolidada exige ao menos três tentativas.
    return (x.total>=3&&meanRisk>=.3)||recentRisk>=.75||meanRisk>=.8;
  }).map(x=>{
    const meanRisk=x.risk/Math.max(1,x.total);
    const recentRisk=x.recentTotal?x.recentRisk/x.recentTotal:0;
    const ageDays=Math.max(0,(nowMs-x.last)/86400000);
    const recency=Math.max(0,1-ageDays/14);
    const preference=preferences.includes(normalize(x.subject))||preferences.includes(normalize(x.subject).replace(/\s+/g,''))?1:0;
    const examRaw=Number(args.examRelevance?.[x.topic]??.5);
    const exam=Math.max(0,Math.min(1,Number.isFinite(examRaw)?examRaw:.5));
    const timeFit=Math.min(1,availableMinutes/20);
    const repetitionPenalty=currentSubject&&currentSubject===normalize(x.subject) ? 0.1 : 0;
    const score=(meanRisk*(.65+.35*recency))+(recentRisk*.8)+(recency*.2)+(exam*.25)+(preference*.15)+(timeFit*.15)-repetitionPenalty;
    return {...x,meanRisk,recentRisk,score};
  }).sort((a,b)=>b.score-a.score||b.last-a.last)[0];

  if(candidates){
    const href=candidates.contentId
      ?`/questoes?subject=${encodeURIComponent(candidates.subject)}&contentId=${encodeURIComponent(candidates.contentId)}`
      :`/questoes?subject=${encodeURIComponent(candidates.subject)}&topic=${encodeURIComponent(candidates.topic)}`;
    const early=candidates.total<3;
    const detail=early
      ?`Há um sinal inicial de dificuldade ou insegurança em ${candidates.topic}. A amostra ainda é pequena; faça mais questões para confirmar.`
      :`${candidates.wrong} erro${candidates.wrong!==1?'s':''} em ${candidates.total} tentativas; este tema merece reforço.`;
    return {type:'questions',reason:early?'early_signal':'weakness',title:`Reforçar ${candidates.topic}`,detail,href,score:Math.min(1,candidates.score/2.5)};
  }

  const preferred=(args.preferredSubjects||[])[0];
  if(preferred&&studiedToday<Math.min(goalMinutes,20)){
    const slug=normalize(preferred).replace(/\s+/g,'-');
    return {type:'lesson',reason:'daily_goal_fit',title:`Começar ${preferred}`,detail:`Ainda há espaço na meta diária e essa matéria está entre suas preferidas.`,href:`/estudar/${slug}`,score:.6};
  }
  if(sessions.length===0&&attempts.length===0){
    const minutes=Math.max(5,Math.min(availableMinutes||goalMinutes,goalMinutes));
    const starter=preferred||'Matemática';
    const slug=normalize(starter).replace(/\s+/g,'-');
    return {type:'lesson',reason:'first_session',title:`Começar ${starter}`,detail:`Primeiro bloco de ${minutes} min para gerar seus primeiros dados reais.`,href:`/estudar/${slug}`,score:.55};
  }
  return {type:'lesson',reason:'coverage',title:'Abrir uma nova frente',detail:'Escolha um tópico ainda não estudado para ampliar a cobertura do ciclo.',href:'/ciclo',score:.45};
}

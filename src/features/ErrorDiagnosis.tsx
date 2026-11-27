import { useMemo, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, Stethoscope } from 'lucide-react';
import { editorialSubjects } from '../data/exam-data';

type Ev = { type: string; entityId: string; createdAt: string; subject?: string; correct?: boolean; meta?: Record<string, any> };
export type QInfo = { id: string; subject: string; topic?: string; contentId?: string };

export const ERROR_LABELS: Record<string, string> = { knowledge: 'Não sabia', concept: 'Confundi o conceito', calculation: 'Errei a conta', interpretation: 'Interpretei errado', attention: 'Foi distração', guess: 'Chutei' };
const TIPS: Record<string, string> = {
  knowledge: 'Volte ao conteúdo da matéria e só depois refaça as questões.',
  concept: 'Releia o resumo do conceito e compare com um exemplo resolvido.',
  calculation: 'Resolva por etapas, confira unidades e refaça a conta de trás para frente.',
  interpretation: 'Sublinhe o que o enunciado pede (exceto, incorreto, não) antes de olhar as alternativas.',
  attention: 'Releia o enunciado e a alternativa escolhida antes de confirmar.',
  guess: 'Chutar mascara lacunas: marque “dúvida” e revise o conteúdo antes de arriscar.',
};
const subjectName = (id?: string) => editorialSubjects.find((s) => s.id === id || s.name === id)?.name || id || 'Outras';
const href = (q: QInfo) => `/questoes?focus=${encodeURIComponent(q.id)}&subject=${encodeURIComponent(q.subject)}${q.contentId ? `&contentId=${encodeURIComponent(q.contentId)}` : ''}`;
const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);

export function ErrorDiagnosis({ events, questions }: { events: Ev[]; questions: QInfo[] }) {
  const [subject, setSubject] = useState<string>('all');
  const qMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);

  const d = useMemo(() => {
    const answers = events.filter((e) => e.type === 'question_answered' && typeof e.correct === 'boolean')
      .map((e) => ({ ...e, sub: subjectName(qMap.get(e.entityId)?.subject || e.subject), topic: String(e.meta?.topic || qMap.get(e.entityId)?.topic || '—') }))
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const scoped = subject === 'all' ? answers : answers.filter((a) => a.sub === subjectName(subject));

    const bySubject = new Map<string, { n: number; ok: number }>();
    for (const a of answers) { const k = a.sub; const v = bySubject.get(k) || { n: 0, ok: 0 }; v.n++; if (a.correct) v.ok++; bySubject.set(k, v); }

    const byTopic = new Map<string, { n: number; ok: number; sub: string; topic: string }>();
    for (const a of scoped) { const k = `${a.sub}|${a.topic}`; const v = byTopic.get(k) || { n: 0, ok: 0, sub: a.sub, topic: a.topic }; v.n++; if (a.correct) v.ok++; byTopic.set(k, v); }
    const weak = [...byTopic.values()].filter((t) => t.n >= 3 && t.ok / t.n < 0.75).sort((a, b) => a.ok / a.n - b.ok / b.n || b.n - a.n).slice(0, 5);

    const wrong = scoped.filter((a) => a.correct === false);
    const causes = new Map<string, number>();
    for (const w of wrong) { const t = String(w.meta?.error_type || ''); if (t) causes.set(t, (causes.get(t) || 0) + 1); }
    const causeTotal = [...causes.values()].reduce((a, b) => a + b, 0);

    const last = new Map<string, (typeof answers)[number]>();
    for (const a of scoped) last.set(a.entityId, a);
    const open = [...last.values()].filter((a) => a.correct === false).reverse();

    return { total: scoped.length, ok: scoped.filter((a) => a.correct).length, bySubject, weak, causes: [...causes.entries()].sort((a, b) => b[1] - a[1]), causeTotal, open, wrongTotal: wrong.length };
  }, [events, subject, qMap]);

  const top = d.causes[0];
  const [shown, setShown] = useState(15);

  return (
    <div className="stack-lg x-diag">
      <header className="section-head">
        <div className="eyebrow accent-text">Diagnóstico</div>
        <h1>Onde você está perdendo pontos</h1>
        <p className="muted">Calculado só a partir das suas respostas registradas. Complementa as Revisões: aqui você vê o padrão dos erros, não apenas o que vence hoje.</p>
      </header>

      <div className="range-tabs" role="tablist" aria-label="Filtrar por matéria">
        <button role="tab" aria-selected={subject === 'all'} className={subject === 'all' ? 'active' : ''} onClick={() => { setSubject('all'); setShown(15); }}>Todas</button>
        {editorialSubjects.map((s) => <button role="tab" aria-selected={subject === s.id} key={s.id} className={subject === s.id ? 'active' : ''} onClick={() => { setSubject(s.id); setShown(15); }}>{s.name}</button>)}
      </div>

      {d.total === 0 ? (
        <div className="surface empty-state"><Stethoscope size={28} aria-hidden="true" /><b>Ainda sem dados{subject !== 'all' ? ' nesta matéria' : ''}.</b><span>Responda algumas questões para o Radar identificar seus padrões de erro.</span><Link href="/questoes" className="secondary-btn">Fazer questões</Link></div>
      ) : (
        <>
          <div className="metric-grid">
            <div className="surface"><div className="eyebrow">Respostas</div><strong className="x-big">{d.total}</strong></div>
            <div className="surface"><div className="eyebrow">Acertos</div><strong className="x-big">{pct(d.ok, d.total)}%</strong></div>
            <div className="surface"><div className="eyebrow">Erros</div><strong className="x-big">{d.wrongTotal}</strong></div>
            <div className="surface"><div className="eyebrow">Ainda erradas</div><strong className="x-big">{d.open.length}</strong></div>
          </div>
          {d.total < 20 && <p className="muted x-note">Base pequena ({d.total} respostas): trate os percentuais como indício, não como conclusão.</p>}

          {subject === 'all' && (
            <section className="surface"><div className="eyebrow">Desempenho por matéria</div>
              <div className="x-bars">{[...d.bySubject.entries()].sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([k, v]) => (
                <div className="x-bar" key={k}><span>{subjectName(k)}</span><div className="progress-track" role="img" aria-label={`${pct(v.ok, v.n)}% de acerto em ${v.n} respostas`}><i style={{ width: `${pct(v.ok, v.n)}%` }} /></div><b>{pct(v.ok, v.n)}%</b><small>{v.n}</small></div>
              ))}</div>
            </section>
          )}

          <div className="two-col">
            <section className="surface"><div className="eyebrow">Por que você erra</div>
              {d.causeTotal === 0 ? <p className="muted">Você ainda não classificou o motivo dos erros. Ao errar uma questão, escolha o motivo para ver o padrão aqui.</p> : (
                <>
                  <div className="x-bars">{d.causes.map(([k, n]) => <div className="x-bar" key={k}><span>{ERROR_LABELS[k] || k}</span><div className="progress-track"><i style={{ width: `${pct(n, d.causeTotal)}%` }} /></div><b>{pct(n, d.causeTotal)}%</b><small>{n}</small></div>)}</div>
                  {top && TIPS[top[0]] && <p className="x-tip"><b>Maior causa: {ERROR_LABELS[top[0]] || top[0]}.</b> {TIPS[top[0]]}</p>}
                </>
              )}
            </section>
            <section className="surface"><div className="eyebrow">Tópicos para reforçar</div>
              {d.weak.length === 0 ? <p className="muted">Nenhum tópico com 3+ respostas e acerto abaixo de 75% — ou ainda há pouca base.</p> : (
                <ul className="x-weak">{d.weak.map((t) => <li key={t.sub + t.topic}><div><b>{t.topic}</b><small>{subjectName(t.sub)} · {t.ok}/{t.n} certas</small></div><span className="pill">{pct(t.ok, t.n)}%</span></li>)}</ul>
              )}
            </section>
          </div>

          <section className="surface"><div className="section-inline"><div><div className="eyebrow">Caderno de erros</div><h2>{d.open.length ? `${d.open.length} questão(ões) em que a última resposta foi errada` : 'Nenhuma questão pendente'}</h2></div></div>
            {d.open.length > 0 && <div className="review-list">{d.open.slice(0, shown).map((a) => {
              const q = qMap.get(a.entityId); const t = String(a.meta?.error_type || '');
              return <div className="review-row x-row" key={a.entityId}><div><b>{a.topic}</b><small>{subjectName(a.sub)}{t ? ` · motivo: ${ERROR_LABELS[t] || t}` : ''}</small>{q && <div className="button-row"><Link className="text-link" href={href(q)}>Refazer <ArrowRight size={12} aria-hidden="true" /></Link></div>}</div></div>;
            })}</div>}
            {d.open.length > shown && <button className="secondary-btn" onClick={() => setShown((n) => n + 15)}>Mostrar mais</button>}
          </section>
        </>
      )}
    </div>
  );
}

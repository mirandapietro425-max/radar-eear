import { Link } from 'wouter';
import { CalendarClock, ExternalLink } from 'lucide-react';
import { getCountdownState, previousCycleReference, fmtDate } from '../lib/exam-timeline';
import { examTimelines } from '../data/exam-data';

/** Contagem regressiva honesta: só mostra data futura que existe nos dados; nunca inventa edição. */
export function ExamCountdown({ compact = false }: { compact?: boolean }) {
  const s = getCountdownState();
  const ref = previousCycleReference();

  let big = '';
  let unit = '';
  let title = '';
  let detail = '';
  let source = '';
  let amendmentSource = '';
  let calendarNote = '';

  if (s.kind === 'exam-ahead') {
    big = String(s.days); unit = s.days === 1 ? 'dia' : 'dias';
    title = `Para a prova do ${s.edition.label}`;
    detail = `Prova em ${fmtDate(s.edition.examDate)}.`;
    source = s.edition.source;
  } else if (s.kind === 'exam-today') {
    big = 'Hoje'; title = `Dia da prova do ${s.edition.label}`; detail = 'Boa prova! Confira local e horário na fonte oficial.'; source = s.edition.source;
  } else if (s.kind === 'post-exam') {
    source = examTimelines[s.edition.id]?.source ?? s.edition.source;
    amendmentSource = examTimelines[s.edition.id]?.amendmentSource ?? '';
    calendarNote = examTimelines[s.edition.id]?.calendarNote ?? '';
    if (s.next) {
      const oneDay = !s.next.phase.end; // evento de um dia só: "Hoje"; intervalo em curso: "Agora"
      big = s.next.ongoing ? (oneDay ? 'Hoje' : 'Agora') : String(s.next.days);
      unit = s.next.ongoing ? '' : s.next.days === 1 ? 'dia' : 'dias';
      title = s.next.ongoing ? (oneDay ? 'Acontece hoje' : 'Fase em andamento') : 'Para a próxima fase';
      detail = `${s.next.phase.label} · ${fmtDate(s.next.phase.start)}`;
    } else {
      big = '✓'; title = `${s.edition.label} concluído`; detail = 'Todas as fases do calendário já passaram.';
    }
  } else {
    big = '—'; title = 'Nenhuma edição cadastrada'; detail = 'Consulte a fonte oficial da EEAR.';
  }

  return (
    <section className={`surface x-countdown${compact ? ' x-compact' : ''}`} aria-label="Contagem regressiva do concurso">
      <div className="x-countdown-main">
        <div className="x-countdown-num" aria-live="polite"><b>{big}</b>{unit && <span>{unit}</span>}</div>
        <div>
          <div className="eyebrow accent-text"><CalendarClock size={11} aria-hidden="true" /> Calendário do concurso</div>
          <h2>{title}</h2>
          <p className="muted">{detail}</p>
        </div>
      </div>

      {s.kind === 'post-exam' && (
        <>
          <p className="x-countdown-note">
            A prova do <b>{s.edition.label}</b> já foi realizada. A <b>próxima edição ainda não tem datas divulgadas</b> — o Radar não estima datas.
            {ref && <> Como referência histórica, no {ref.label} as inscrições abriram em {fmtDate(ref.inscriptionStart)} e a prova foi em {fmtDate(ref.examDate)}.</>}
          </p>
          {calendarNote && <p className="x-countdown-note">{calendarNote}</p>}
          {!compact && s.upcoming.length > 0 && (
            <ol className="x-phase-list">
              {s.upcoming.map((p) => (
                <li key={p.id}>
                  <time>{fmtDate(p.start)}{p.end ? ` → ${fmtDate(p.end)}` : ''}</time>
                  <span>{p.label}{p.note && <small className="x-phase-note">{p.note}</small>}</span>
                </li>
              ))}
            </ol>
          )}
        </>
      )}

      <div className="x-countdown-links">
        {source && <a className="text-link" href={source} target="_blank" rel="noreferrer">Ver fonte oficial <ExternalLink size={12} aria-hidden="true" /></a>}
        {amendmentSource && <a className="text-link" href={amendmentSource} target="_blank" rel="noreferrer">Ver alteração do calendário <ExternalLink size={12} aria-hidden="true" /></a>}
        <Link className="text-link" href="/edital">Edital e provas anteriores</Link>
      </div>
    </section>
  );
}

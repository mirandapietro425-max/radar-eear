import { examEditions, examTimelines, type ExamPhase } from '../data/exam-data';

const DAY = 86400000;

/** Dias de calendário entre agora e a data (negativo se já passou). */
export function daysUntil(iso: string, now = new Date()): number {
  const t = new Date(iso);
  const a = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const b = new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
  return Math.round((b - a) / DAY);
}

export type CountdownState =
  | { kind: 'exam-ahead'; edition: (typeof examEditions)[number]; days: number }
  | { kind: 'exam-today'; edition: (typeof examEditions)[number] }
  | { kind: 'post-exam'; edition: (typeof examEditions)[number]; next?: { phase: ExamPhase; days: number; ongoing: boolean }; upcoming: ExamPhase[]; allDone: boolean }
  | { kind: 'no-edition' };

/** Decide o que mostrar: prova futura confirmada > fases pós-prova > aguardando edital. */
export function getCountdownState(now = new Date()): CountdownState {
  const editions = [...examEditions].sort((a, b) => Date.parse(a.examDate) - Date.parse(b.examDate));
  const future = editions.find((e) => daysUntil(e.examDate, now) > 0);
  if (future) return { kind: 'exam-ahead', edition: future, days: daysUntil(future.examDate, now) };
  const today = editions.find((e) => daysUntil(e.examDate, now) === 0);
  if (today) return { kind: 'exam-today', edition: today };

  const latest = editions[editions.length - 1];
  const phases = latest ? examTimelines[latest.id]?.phases ?? [] : [];
  if (!latest) return { kind: 'no-edition' };

  const status = (p: ExamPhase) => {
    const startD = daysUntil(p.start, now);
    const endD = p.end ? daysUntil(p.end, now) : startD;
    return { startD, endD };
  };
  const pending = phases.filter((p) => status(p).endD >= 0);
  const first = pending[0];
  return {
    kind: 'post-exam',
    edition: latest,
    next: first ? { phase: first, days: Math.max(0, status(first).startD), ongoing: status(first).startD <= 0 } : undefined,
    upcoming: pending.slice(0, 4),
    allDone: phases.length > 0 && pending.length === 0,
  };
}

/** Referência histórica (não é data confirmada): quando abriu a última edição do mesmo semestre. */
export function previousCycleReference() {
  const e = examEditions.find((x) => x.id === 'cfs-1-2027');
  return e ? { label: e.label, inscriptionStart: e.inscriptionStart, examDate: e.examDate } : null;
}

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'America/Sao_Paulo' });

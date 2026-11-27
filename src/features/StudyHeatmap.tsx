import { useMemo } from 'react';
import { Flame } from 'lucide-react';

type Ev = { createdAt: string; type: string; seconds?: number };
const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ACTIVITY = new Set(['session_completed', 'session_finished', 'question_answered', 'reviewed', 'review_completed', 'simulation_completed', 'bible_chapter_completed', 'content_completed', 'game_completed', 'finished_game']);

/** Nível 0–4 a partir de minutos de sessão; atividade sem cronômetro vale nível 1. */
export function levelFor(minutes: number, hasActivity: boolean): 0 | 1 | 2 | 3 | 4 {
  if (minutes >= 90) return 4;
  if (minutes >= 45) return 3;
  if (minutes >= 15) return 2;
  return minutes > 0 || hasActivity ? 1 : 0;
}

export function computeStreaks(activeDays: Set<string>, today = new Date()) {
  let current = 0;
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!activeDays.has(key(d))) d.setDate(d.getDate() - 1); // hoje ainda pode contar
  while (activeDays.has(key(d))) { current++; d.setDate(d.getDate() - 1); }
  const sorted = [...activeDays].sort();
  let best = 0, run = 0, prev: Date | null = null;
  for (const k of sorted) {
    const [y, m, dd] = k.split('-').map(Number);
    const cur = new Date(y, m - 1, dd);
    run = prev && Math.round((cur.getTime() - prev.getTime()) / 86400000) === 1 ? run + 1 : 1;
    best = Math.max(best, run); prev = cur;
  }
  return { current, best };
}

export function StudyHeatmap({ events, weeks = 17 }: { events: Ev[]; weeks?: number }) {
  const data = useMemo(() => {
    const secs = new Map<string, number>();
    const act = new Set<string>();
    for (const e of events) {
      if (!ACTIVITY.has(e.type)) continue;
      const k = key(new Date(e.createdAt));
      act.add(k);
      if (e.type === 'session_completed') secs.set(k, (secs.get(k) || 0) + Math.max(0, Number(e.seconds || 0)));
    }
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const start = new Date(today); start.setDate(start.getDate() - today.getDay() - (weeks - 1) * 7); // domingo da semana atual, voltando `weeks-1` semanas
    const cells: { k: string; min: number; lvl: number; future: boolean }[] = [];
    for (let d = new Date(start); d <= today || d.getDay() !== 0; d.setDate(d.getDate() + 1)) {
      const k = key(d); const min = Math.round((secs.get(k) || 0) / 60);
      cells.push({ k, min, lvl: levelFor(min, act.has(k)), future: d > today });
      if (cells.length > weeks * 7 + 7) break;
    }
    const inRange = cells.filter((c) => !c.future && c.lvl > 0).length;
    return { cells, activeInRange: inRange, ...computeStreaks(act) };
  }, [events, weeks]);

  const fmt = (k: string) => new Date(k + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
  return (
    <section className="surface x-heat" aria-label="Constância de estudo">
      <div className="section-inline">
        <div><div className="eyebrow accent-text">Constância</div><h2>Últimas {weeks} semanas</h2></div>
        <div className="x-heat-stats">
          <span className="pill"><Flame size={11} aria-hidden="true" /> {data.current} dia(s) seguidos</span>
          <span className="pill">recorde {data.best}</span>
          <span className="pill">{data.activeInRange} dias ativos</span>
        </div>
      </div>
      <div className="x-heat-scroll">
        <div className="x-heat-grid" role="img" aria-label={`${data.activeInRange} dias com atividade nas últimas ${weeks} semanas; sequência atual de ${data.current} dias.`}>
          {data.cells.map((c) => (
            <i key={c.k} data-l={c.future ? 'f' : c.lvl} title={c.future ? '' : `${fmt(c.k)} · ${c.min ? `${c.min} min de sessão` : c.lvl ? 'atividade sem cronômetro' : 'sem atividade'}`} />
          ))}
        </div>
      </div>
      <div className="x-heat-legend" aria-hidden="true">menos <i data-l="0" /><i data-l="1" /><i data-l="2" /><i data-l="3" /><i data-l="4" /> mais</div>
      <small className="muted">Cores = minutos em sessões encerradas (15/45/90). Atividade sem cronômetro (questões, revisões) aparece no nível mais claro.</small>
    </section>
  );
}

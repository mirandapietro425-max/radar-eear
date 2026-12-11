import React, { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { BookOpen, CalendarDays, Camera, Check, ChevronDown, Clock3, Film, Heart, ImagePlus, Pause, Play, Plus, Save, Search, Star, Trash2 } from "lucide-react";
import { bibleBooks } from "../experience-data";
import "./personal-studies.css";

type StudyEvent = { type: string; entityId: string; createdAt?: string };
type PhotoRecord = { id: string; entryKey: string; name: string; createdAt: string; blob: Blob };
type PhotoView = PhotoRecord & { url: string };

const PERSONAL_KEY = "radar-personal-religious-studies-v1";
const TIMER_KEY = "radar-bible-book-timer-v1";
const PHOTO_DB = "radar-religious-study-photos-v1";
const PHOTO_STORE = "photos";

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? ({ ...fallback, ...JSON.parse(raw) } as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeLocal(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota or private mode */ }
}
function makeId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : "study-" + Date.now() + "-" + Math.random().toString(16).slice(2);
}
function dayKey(date = new Date()) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}
function formatDuration(seconds: number) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}
function formatMinutes(seconds: number) {
  const m = Math.floor(Math.max(0, seconds) / 60);
  const h = Math.floor(m / 60);
  return h ? h + "h " + String(m % 60).padStart(2, "0") + "min" : m + " min";
}

function openPhotoDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) return reject(new Error("Este navegador não oferece armazenamento de fotos."));
    const request = indexedDB.open(PHOTO_DB, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PHOTO_STORE)) db.createObjectStore(PHOTO_STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Não foi possível abrir o álbum de fotos."));
  });
}
async function listPhotos(entryKey: string): Promise<PhotoRecord[]> {
  const db = await openPhotoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PHOTO_STORE, "readonly");
    const request = tx.objectStore(PHOTO_STORE).getAll();
    request.onsuccess = () => {
      resolve((request.result as PhotoRecord[]).filter((photo) => photo.entryKey === entryKey).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    };
    request.onerror = () => reject(request.error || new Error("Não foi possível carregar as fotos."));
    tx.oncomplete = () => db.close();
    tx.onerror = () => db.close();
  });
}
async function savePhoto(photo: PhotoRecord): Promise<void> {
  const db = await openPhotoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PHOTO_STORE, "readwrite");
    tx.objectStore(PHOTO_STORE).put(photo);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error || new Error("Não foi possível salvar a foto.")); };
  });
}
async function deletePhoto(id: string): Promise<void> {
  const db = await openPhotoDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PHOTO_STORE, "readwrite");
    tx.objectStore(PHOTO_STORE).delete(id);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error || new Error("Não foi possível excluir a foto.")); };
  });
}

export function BiblePhotoAttachments({ entryKey, label = "Fotos das minhas anotações" }: { entryKey: string; label?: string }) {
  const [photos, setPhotos] = useState<PhotoRecord[]>([]);
  const [views, setViews] = useState<PhotoView[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    listPhotos(entryKey).then((rows) => { if (active) setPhotos(rows); }).catch((e) => { if (active) setError(String(e.message || e)); });
    return () => { active = false; };
  }, [entryKey]);
  useEffect(() => {
    const next = photos.map((photo) => ({ ...photo, url: URL.createObjectURL(photo.blob) }));
    setViews(next);
    return () => next.forEach((photo) => URL.revokeObjectURL(photo.url));
  }, [photos]);
  const addFiles = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;
    setBusy(true); setError("");
    try {
      const existing = await listPhotos(entryKey);
      if (existing.length + files.length > 10) throw new Error("Limite de 10 fotos por anotação.");
      for (const file of files) {
        if (!file.type.startsWith("image/")) continue;
        if (file.size > 12 * 1024 * 1024) throw new Error("Cada foto precisa ter no máximo 12 MB.");
        await savePhoto({ id: makeId(), entryKey, name: file.name, createdAt: new Date().toISOString(), blob: file });
      }
      setPhotos(await listPhotos(entryKey));
    } catch (e) {
      setError(String((e as Error).message || e));
    } finally { setBusy(false); }
  };
  const remove = async (id: string) => {
    try { await deletePhoto(id); setPhotos(await listPhotos(entryKey)); }
    catch (e) { setError(String((e as Error).message || e)); }
  };
  return <section className="ps-photos">
    <div className="ps-photos-heading"><span><Camera size={15}/>{label}</span><small>{photos.length}/10</small></div>
    <label className="ps-photo-add">
      <ImagePlus size={17}/><span>{busy ? "Salvando..." : "Fotografar ou escolher imagens"}</span>
      <input type="file" accept="image/*" capture="environment" multiple disabled={busy || photos.length >= 10} onChange={addFiles}/>
    </label>
    {error && <p className="ps-error">{error}</p>}
    {views.length > 0 && <div className="ps-photo-grid">{views.map((photo) => <figure key={photo.id}>
      <a href={photo.url} target="_blank" rel="noreferrer"><img src={photo.url} alt={photo.name || "Foto de anotação"}/></a>
      <figcaption><span>{new Date(photo.createdAt).toLocaleDateString("pt-BR")}</span><button type="button" onClick={() => remove(photo.id)} aria-label="Excluir foto"><Trash2 size={13}/></button></figcaption>
    </figure>)}</div>}
    <small className="ps-muted">As fotos ficam salvas neste navegador, no armazenamento local do Radariar.</small>
  </section>;
}

type TimerSession = { id: string; bookId: string; startedAt: number; seconds: number; date: string };
type TimerData = { active: { bookId: string; startedAt: number } | null; sessions: TimerSession[] };
const emptyTimer: TimerData = { active: null, sessions: [] };

export type BibleTimerSession = { sessionId: string; bookId: string; startedAt: number; endedAt: number; seconds: number };
export function BibleBookTimer({ bookId, bookName, onSessionSaved }: { bookId: string; bookName: string; onSessionSaved?: (session: BibleTimerSession) => void }) {
  const [data, setData] = useState<TimerData>(() => readLocal(TIMER_KEY, emptyTimer));
  const [tick, setTick] = useState(0);
  useEffect(() => writeLocal(TIMER_KEY, data), [data]);
  useEffect(() => {
    if (!data.active) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, [data.active?.bookId, data.active?.startedAt]);
  void tick;
  const active = data.active;
  const isThisBookRunning = active?.bookId === bookId;
  const otherBook = active && active.bookId !== bookId ? bibleBooks.find((book) => book[1] === active.bookId)?.[0] || active.bookId : "";
  const elapsedNow = active ? Math.max(0, Math.floor((Date.now() - active.startedAt) / 1000)) : 0;
  const allBookSeconds = data.sessions.filter((session) => session.bookId === bookId).reduce((sum, session) => sum + session.seconds, 0) + (isThisBookRunning ? elapsedNow : 0);
  const today = dayKey();
  const todaySeconds = data.sessions.filter((session) => session.bookId === bookId && session.date === today).reduce((sum, session) => sum + session.seconds, 0) + (isThisBookRunning && dayKey(new Date(active!.startedAt)) === today ? elapsedNow : 0);
  const lastSessions = data.sessions.filter((session) => session.bookId === bookId).slice(-4).reverse();
  const begin = () => {
    if (data.active) return;
    setData((current) => ({ ...current, active: { bookId, startedAt: Date.now() } }));
  };
  const finish = () => {
    if (!data.active) return;
    const endedAt = Date.now();
    const startedAt = data.active.startedAt;
    const seconds = Math.max(1, Math.floor((endedAt - startedAt) / 1000));
    const session = { id: makeId(), bookId: data.active.bookId, startedAt, seconds, date: dayKey(new Date(startedAt)) };
    setData((current) => ({ active: null, sessions: [...current.sessions, session] }));
    onSessionSaved?.({ sessionId: session.id, bookId: session.bookId, startedAt, endedAt, seconds });
  };
  return <section className="ps-timer surface">
    <div className="ps-timer-main">
      <div className="ps-kicker"><Clock3 size={14}/> TEMPO DE ESTUDO · POR LIVRO</div>
      <div className="ps-timer-name">{bookName}</div>
      <strong className="ps-timer-clock">{formatDuration(allBookSeconds)}</strong>
      <div className="ps-timer-actions">
        {isThisBookRunning
          ? <button type="button" className="secondary-btn" onClick={finish}><Pause size={15}/> Pausar e salvar</button>
          : otherBook
            ? <button type="button" className="secondary-btn" onClick={finish}><Pause size={15}/> Pausar {otherBook}</button>
            : <button type="button" className="primary-btn" onClick={begin}><Play size={15}/> Iniciar estudo</button>}
        {isThisBookRunning && <span className="ps-live"><i/> Cronômetro ativo</span>}
      </div>
    </div>
    <div className="ps-timer-stats">
      <div><small>Hoje neste livro</small><b>{formatMinutes(todaySeconds)}</b></div>
      <div><small>Total acumulado</small><b>{formatMinutes(allBookSeconds)}</b></div>
      <div><small>Sessões salvas</small><b>{data.sessions.filter((session) => session.bookId === bookId).length + (isThisBookRunning ? 1 : 0)}</b></div>
    </div>
    {lastSessions.length > 0 && <div className="ps-session-history"><small>Últimas sessões</small>{lastSessions.map((session) => <span key={session.id}>{new Date(session.startedAt).toLocaleDateString("pt-BR")} · {formatMinutes(session.seconds)}</span>)}</div>}
    {otherBook && <p className="ps-muted">Já existe um cronômetro ativo em {otherBook}. Pause-o para iniciar outro livro.</p>}
  </section>;
}

function decemberChapters(reading: string) { const matches = reading.match(/\d+/g) || ["1"]; const first = Number(matches[0]); const last = Number(matches[1] || matches[0]); return Array.from({ length: Math.max(1, last - first + 1) }, (_, index) => first + index); }

const decemberPlan = [
  ["2026-12-10", "Lucas 1", "O anúncio dos nascimentos"],
  ["2026-12-11", "Lucas 2", "O nascimento de Jesus"],
  ["2026-12-12", "Lucas 3–4", "Preparação e início do ministério"],
  ["2026-12-13", "Lucas 5", "Chamado e autoridade de Jesus"],
  ["2026-12-14", "Lucas 6–7", "Ensino, compaixão e fé"],
  ["2026-12-15", "Lucas 8", "Parábolas e sinais"],
  ["2026-12-16", "Lucas 9–10", "Missão e discipulado"],
  ["2026-12-17", "Lucas 11", "Oração e ensinamentos"],
  ["2026-12-18", "Lucas 12–13", "Vigilância e arrependimento"],
  ["2026-12-19", "Lucas 14", "O custo do discipulado"],
  ["2026-12-20", "Lucas 15–16", "Misericórdia e responsabilidade"],
  ["2026-12-21", "Lucas 17", "Fé, gratidão e Reino"],
  ["2026-12-22", "Lucas 18–19", "O caminho para Jerusalém"],
  ["2026-12-23", "Lucas 20", "Perguntas e debates em Jerusalém"],
  ["2026-12-24", "Lucas 21–22", "O discurso e a última ceia"],
  ["2026-12-25", "Lucas 23–24", "Paixão, crucificação e ressurreição"]
] as const;

const chosenSeasons = [
  { season: 1, episodes: ["I Have Called You By Name", "Shabbat", "Jesus Loves the Little Children", "The Rock on Which It Is Built", "The Wedding Gift", "Indescribable Compassion", "Invitations", "I Am He"] },
  { season: 2, episodes: ["Thunder", "I Saw You", "Matthew 4:24", "The Perfect Opportunity", "Spirit", "Unlawful", "Reckoning", "Beyond Mountains"] },
  { season: 3, episodes: ["Homecoming", "Two by Two", "Physician, Heal Yourself", "Clean (1)", "Clean (2)", "Intensity in Tent City", "Ears to Hear", "Sustenance"] },
  { season: 4, episodes: ["Promises", "Confessions", "Moon to Blood", "Calm Before", "Sitting, Serving, Scheming", "Dedication", "The Last Sign", "Humble"] },
  { season: 5, episodes: ["Entry", "House of Cards", "Woes", "The Same Coin", "Because of Me", "Reunions", "The Upper Room (1)", "The Upper Room (2)"] },
  { season: 6, episodes: ["Dawning", "2:30am – 4:00am", "4:00am – 5:00am", "5:00am – 6:00am", "6:00am – 7:00am", "7:00am – 8:30am"] }
];
const christmasSpecials = ["The Shepherd", "The Messengers", "Christmas with The Chosen: Holy Night"];
type EpisodeReview = { watched?: boolean; date?: string; rating?: string; opinion?: string; scene?: string; learning?: string; references?: string };
type IslamEntry = { id: string; date: string; title: string; topic: string; sources: string; learning: string; reflection: string; questions: string };
type PersonalData = { episodeReviews: Record<string, EpisodeReview>; islamEntries: IslamEntry[]; decemberDone: Record<string, boolean> };
const emptyPersonal: PersonalData = { episodeReviews: {}, islamEntries: [], decemberDone: {} };

export function PersonalStudiesPage({ events = [], onBibleSessionSaved }: { events?: StudyEvent[]; onBibleSessionSaved?: (session: BibleTimerSession) => void }) {
  const [tab, setTab] = useState<"bible" | "chosen" | "islam">("bible");
  const [selectedBook, setSelectedBook] = useState("luke");
  const [query, setQuery] = useState("");
  const [personal, setPersonal] = useState<PersonalData>(() => readLocal(PERSONAL_KEY, emptyPersonal));
  const [season, setSeason] = useState(1);
  const [islamDraft, setIslamDraft] = useState<Omit<IslamEntry, "id">>({ date: dayKey(), title: "", topic: "", sources: "", learning: "", reflection: "", questions: "" });
  const [editingIslam, setEditingIslam] = useState<string | null>(null);
  useEffect(() => writeLocal(PERSONAL_KEY, personal), [personal]);
  const chosenBook = bibleBooks.find((book) => book[1] === selectedBook) || bibleBooks[0];
  const completedForBook = useMemo(() => new Set(events.filter((event) => event.type === "bible_chapter_completed" && event.entityId.startsWith(selectedBook + ":")).map((event) => Number(event.entityId.split(":")[1]))), [events, selectedBook]);
  const visibleBooks = bibleBooks.filter((book) => book[0].toLowerCase().includes(query.toLowerCase()));
  const totalCompleted = new Set(events.filter((event) => event.type === "bible_chapter_completed").map((event) => event.entityId)).size;
  const completedDays = Object.values(personal.decemberDone).filter(Boolean).length;
  const currentSeason = chosenSeasons.find((item) => item.season === season) || chosenSeasons[0];
  const updateEpisode = (id: string, patch: Partial<EpisodeReview>) => setPersonal((current) => ({ ...current, episodeReviews: { ...current.episodeReviews, [id]: { ...(current.episodeReviews[id] || {}), ...patch } } }));
  const saveIslam = () => {
    if (!islamDraft.title.trim()) return;
    if (editingIslam) {
      setPersonal((current) => ({ ...current, islamEntries: current.islamEntries.map((item) => item.id === editingIslam ? { ...islamDraft, id: editingIslam } : item) }));
    } else {
      setPersonal((current) => ({ ...current, islamEntries: [{ ...islamDraft, id: makeId() }, ...current.islamEntries] }));
    }
    setEditingIslam(null);
    setIslamDraft({ date: dayKey(), title: "", topic: "", sources: "", learning: "", reflection: "", questions: "" });
  };
  const editIslam = (entry: IslamEntry) => {
    setEditingIslam(entry.id);
    setIslamDraft({ date: entry.date, title: entry.title, topic: entry.topic, sources: entry.sources, learning: entry.learning, reflection: entry.reflection, questions: entry.questions });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const removeIslam = (id: string) => setPersonal((current) => ({ ...current, islamEntries: current.islamEntries.filter((entry) => entry.id !== id) }));

  return <div className="stack-lg ps-page">
    <section className="ps-hero">
      <div className="ps-hero-copy">
        <div className="ps-kicker">RADARIAR · CADERNO PESSOAL</div>
        <h1>Estudar, refletir e <span>guardar.</span></h1>
        <p>Um espaço separado para acompanhar a leitura bíblica, registrar suas impressões de The Chosen e organizar seus estudos sobre o Islã.</p>
        <div className="ps-hero-pills"><span><BookOpen size={13}/> 66 livros bíblicos</span><span><Film size={13}/> 46 episódios lançados</span><span><Heart size={13}/> Diário pessoal</span></div>
      </div>
      <div className="ps-hero-art"><img className="ps-hero-photo" src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1100&q=85" alt="Biblioteca acolhedora com livros em estantes"/><div className="ps-hero-photo-shade"/><div className="ps-hero-art-label"><BookOpen size={17}/> LEITURA · MEMÓRIA · REFLEXÃO</div></div>
    </section>
    <div className="ps-tabs" role="tablist" aria-label="Diários de estudo">
      <button type="button" className={tab === "bible" ? "active" : ""} onClick={() => setTab("bible")}><BookOpen size={16}/> Bíblia</button>
      <button type="button" className={tab === "chosen" ? "active" : ""} onClick={() => setTab("chosen")}><Film size={16}/> The Chosen</button>
      <button type="button" className={tab === "islam" ? "active" : ""} onClick={() => setTab("islam")}><Heart size={16}/> Estudos sobre o Islã</button>
    </div>

    {tab === "bible" && <div className="stack-lg">
      <section className="ps-stat-row">
        <div className="ps-stat"><small>Capítulos concluídos</small><b>{totalCompleted}</b><span>de 1.189 no catálogo de 66 livros</span></div>
        <div className="ps-stat"><small>Desafio de dezembro</small><b>{completedDays}/16</b><span>dias registrados até o Natal</span></div>
        <div className="ps-stat"><small>Livro selecionado</small><b>{chosenBook[0]}</b><span>{completedForBook.size}/{chosenBook[2]} capítulos</span></div>
      </section>
      <section className="ps-december surface">
        <div className="ps-december-heading"><div><div className="ps-kicker"><CalendarDays size={14}/> ESPECIAL DE DEZEMBRO · 2026</div><h2>Caminho até o Natal em Lucas</h2><p>Os 24 capítulos de Lucas distribuídos de 10 a 25 de dezembro. Marca cada dia quando concluir a leitura.</p></div><div className="ps-december-progress"><b>{Math.round((completedDays / 16) * 100)}%</b><span>concluído</span></div></div>
        <div className="ps-progress-track"><i style={{ width: (completedDays / 16) * 100 + "%" }}/></div>
        <div className="ps-plan-grid">{decemberPlan.map(([date, reading, theme]) => <article key={date} className={personal.decemberDone[date] ? "ps-plan-day done" : "ps-plan-day"}>
          <label className="ps-plan-check"><input type="checkbox" checked={Boolean(personal.decemberDone[date])} onChange={(event) => setPersonal((current) => ({ ...current, decemberDone: { ...current.decemberDone, [date]: event.target.checked } }))}/><span className="ps-plan-date">{new Date(date + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}</span><b>{reading}</b><small>{theme}</small></label>
          <div className="ps-plan-open">{decemberChapters(reading).map((chapter) => <Link key={chapter} href={"/biblia/luke/" + chapter}>Cap. {chapter}</Link>)}</div>
        </article>)}</div>
        <p className="ps-december-note">No dia 25, Lucas 23–24 apresenta a crucificação e a ressurreição. O plano registra a leitura; não presume que a ressurreição ocorreu em 25 de dezembro. <Link href="/biblia/luke/23" className="text-link">Abrir Lucas 23 <BookOpen size={12}/></Link></p>
      </section>
      <section className="surface ps-bible-browser">
        <div className="ps-section-heading"><div><div className="ps-kicker">CATÁLOGO BÍBLICO</div><h2>Escolha um livro e abra seus capítulos</h2></div><span className="ps-count">66 livros · 1.189 capítulos</span></div>
        <div className="ps-book-tools">
          <label className="ps-search"><Search size={15}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar um livro da Bíblia"/></label>
          <select value={selectedBook} onChange={(event) => setSelectedBook(event.target.value)} aria-label="Selecionar livro bíblico">{visibleBooks.map((book) => <option value={book[1]} key={book[1]}>{book[0]}</option>)}</select>
        </div>
        <div className="ps-book-choice">{visibleBooks.slice(0, 12).map((book) => <button type="button" key={book[1]} className={book[1] === selectedBook ? "selected" : ""} onClick={() => setSelectedBook(book[1])}>{book[0]}<small>{book[2]} cap.</small></button>)}</div>
        <div className="ps-chapter-heading"><div><b>{chosenBook[0]}</b><span>{completedForBook.size} de {chosenBook[2]} capítulos estudados</span></div><Link href={"/biblia/" + chosenBook[1]} className="text-link">Abrir leitor bíblico <BookOpen size={13}/></Link></div>
        <div className="ps-chapter-grid">{Array.from({ length: chosenBook[2] }, (_, index) => index + 1).map((chapter) => <Link key={chapter} href={"/biblia/" + chosenBook[1] + "/" + chapter} className={completedForBook.has(chapter) ? "ps-chapter done" : "ps-chapter"}><span>{chapter}</span>{completedForBook.has(chapter) && <Check size={12}/>}</Link>)}</div>
        <p className="ps-muted">Ao abrir um capítulo, use o botão “Registrar capítulo estudado” para atualizar seu progresso. As anotações e fotos ficam junto da leitura.</p>
      </section>
      <BibleBookTimer bookId={chosenBook[1]} bookName={chosenBook[0]} onSessionSaved={onBibleSessionSaved}/>
    </div>}

    {tab === "chosen" && <div className="stack-lg">
      <section className="ps-chosen-intro ps-chosen-visual">
        <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1100&q=85" alt="Paisagem de deserto ao entardecer" loading="lazy"/><div className="ps-chosen-shade"/>
        <div className="ps-chosen-copy"><div className="ps-kicker">DIÁRIO DA SÉRIE · THE CHOSEN</div><h2>Uma história. Muitas reflexões.</h2><p>Marque o que já assistiu e guarde sua opinião, cena favorita, aprendizados e referências bíblicas.</p></div>
        <div className="ps-chosen-number"><b>{Object.values(personal.episodeReviews).filter((item) => item.watched).length}</b><span>assistidos</span></div>
      </section>
      <div className="ps-season-selector">{chosenSeasons.map((item) => <button type="button" key={item.season} className={season === item.season ? "active" : ""} onClick={() => setSeason(item.season)}>Temporada {item.season}<small>{item.episodes.filter((_, index) => personal.episodeReviews["s" + item.season + "e" + (index + 1)]?.watched).length}/{item.season === 6 ? item.episodes.length : 8}</small></button>)}</div>
      {season === 6 && <p className="ps-muted">Os seis episódios da temporada 6 foram lançados no Prime Video no Brasil entre 15 de novembro e 6 de dezembro de 2026. No streaming oficial da série, a temporada aparece com chegada prevista para março de 2027. O filme que conclui a história está previsto para março de 2027. <a href="https://thechosen.tv/en-us/explore/where-to-watch-season-6" target="_blank" rel="noreferrer">Calendário oficial de disponibilidade</a>.</p>}
      <div className="ps-episodes">{currentSeason.episodes.map((title, index) => {
        const episodeId = "s" + season + "e" + (index + 1);
        const review = personal.episodeReviews[episodeId] || {};
        return <article className="ps-episode surface" key={episodeId}>
          <div className="ps-episode-top">
            <label className="ps-watched"><input type="checkbox" checked={Boolean(review.watched)} onChange={(event) => updateEpisode(episodeId, { watched: event.target.checked, date: review.date || dayKey() })}/><span className="ps-episode-number">T{season} · E{index + 1}</span></label>
            <div className="ps-episode-title"><b>{title}</b><small>{review.watched ? "Assistido" : "Ainda não assistido"}</small></div>
            <span className="ps-episode-rating">{review.rating ? review.rating + "/10" : "—"}</span>
          </div>
          <div className="ps-episode-fields">
            <label>Data em que assisti<input type="date" value={review.date || ""} onChange={(event) => updateEpisode(episodeId, { date: event.target.value })}/></label>
            <label>Minha nota (0 a 10)<input type="number" min="0" max="10" value={review.rating || ""} onChange={(event) => updateEpisode(episodeId, { rating: event.target.value })}/></label>
            <label className="wide">O que achei do episódio?<textarea value={review.opinion || ""} onChange={(event) => updateEpisode(episodeId, { opinion: event.target.value })} placeholder="Minha opinião, sentimentos e impressões..."/></label>
            <label>Cena favorita<textarea value={review.scene || ""} onChange={(event) => updateEpisode(episodeId, { scene: event.target.value })} placeholder="Qual cena ficou comigo?"/></label>
            <label>O que aprendi?<textarea value={review.learning || ""} onChange={(event) => updateEpisode(episodeId, { learning: event.target.value })} placeholder="Ensinamentos e reflexões..."/></label>
            <label className="wide">Referências bíblicas relacionadas<input value={review.references || ""} onChange={(event) => updateEpisode(episodeId, { references: event.target.value })} placeholder="Ex.: Lucas 5:1–11; Mateus 4:18–22"/></label>
          </div>
          <BiblePhotoAttachments entryKey={"chosen:" + episodeId} label="Fotos e anotações deste episódio"/>
        </article>;
      })}</div>
      <section className="surface ps-specials"><div className="ps-kicker">FORA DA NUMERAÇÃO DAS TEMPORADAS</div><h3>Especiais de Natal</h3><p>Os especiais aparecem separados dos episódios regulares para não misturar a contagem das temporadas.</p><div>{christmasSpecials.map((name, index) => <div className="ps-special-row" key={name}><span>Especial {index + 1}</span><b>{name}</b><BiblePhotoAttachments entryKey={"chosen:special:" + (index + 1)} label="Guardar fotos e anotações"/></div>)}</div></section>
      <p className="ps-source-note">Títulos e divisão de episódios: <a href="https://thetvdb.com/series/the-chosen/allseasons/official" target="_blank" rel="noreferrer">guia de episódios TheTVDB</a>. Disponibilidade da temporada 6: <a href="https://thechosen.tv/en-us/explore/where-to-watch-season-6" target="_blank" rel="noreferrer">calendário oficial de The Chosen</a>. Os três especiais estão listados separadamente conforme a <a href="https://watch.thechosen.tv/" target="_blank" rel="noreferrer">coleção oficial de Natal</a>.</p>
    </div>}

    {tab === "islam" && <div className="stack-lg">
      <section className="ps-islam-hero ps-islam-visual"><img src="https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=85" alt="Arquitetura de uma mesquita" loading="lazy"/><div className="ps-islam-shade"/><div className="ps-islam-copy"><div className="ps-kicker">CADERNO DE PESQUISA · RELIGIÕES</div><h2>Conhecer com respeito. Refletir com profundidade.</h2><p>Registra o que estudaste, as fontes consultadas, tuas próprias reflexões e as perguntas que ainda queres investigar. O diário separa descrição das fontes e opinião pessoal.</p></div></section>
      <section className="surface ps-islam-form">
        <div className="ps-section-heading"><div><div className="ps-kicker">{editingIslam ? "EDITAR REGISTRO" : "NOVO REGISTRO"}</div><h3>{editingIslam ? "Atualizar estudo" : "Adicionar um estudo"}</h3></div></div>
        <div className="ps-form-grid">
          <label>Título do estudo<input value={islamDraft.title} onChange={(event) => setIslamDraft({ ...islamDraft, title: event.target.value })} placeholder="Ex.: Os cinco pilares do Islã"/></label>
          <label>Data<input type="date" value={islamDraft.date} onChange={(event) => setIslamDraft({ ...islamDraft, date: event.target.value })}/></label>
          <label className="wide">Assunto / tema<input value={islamDraft.topic} onChange={(event) => setIslamDraft({ ...islamDraft, topic: event.target.value })} placeholder="Ex.: oração, Alcorão, história, práticas"/></label>
          <label className="wide">Fontes e referências (Alcorão, livros, sites, aulas)<textarea value={islamDraft.sources} onChange={(event) => setIslamDraft({ ...islamDraft, sources: event.target.value })} placeholder="Registra suratas, versículos, autores e links consultados..."/></label>
          <label className="wide">O que aprendi?<textarea value={islamDraft.learning} onChange={(event) => setIslamDraft({ ...islamDraft, learning: event.target.value })} placeholder="Resumo do conteúdo estudado..."/></label>
          <label className="wide">Minha opinião e reflexão pessoal<textarea value={islamDraft.reflection} onChange={(event) => setIslamDraft({ ...islamDraft, reflection: event.target.value })} placeholder="O que pensei sobre o assunto? Com o que concordo, discordo ou quero entender melhor?"/></label>
          <label className="wide">Dúvidas para pesquisar depois<textarea value={islamDraft.questions} onChange={(event) => setIslamDraft({ ...islamDraft, questions: event.target.value })} placeholder="Perguntas que ficaram em aberto..."/></label>
        </div>
        <div className="ps-form-actions"><button type="button" className="primary-btn" onClick={saveIslam} disabled={!islamDraft.title.trim()}><Save size={15}/>{editingIslam ? "Salvar alterações" : "Guardar estudo"}</button>{editingIslam && <button type="button" className="secondary-btn" onClick={() => { setEditingIslam(null); setIslamDraft({ date: dayKey(), title: "", topic: "", sources: "", learning: "", reflection: "", questions: "" }); }}>Cancelar</button>}</div>
      </section>
      <div className="ps-islam-list">{personal.islamEntries.map((entry) => <article className="surface ps-islam-entry" key={entry.id}>
        <div className="ps-entry-heading"><div><small>{new Date(entry.date + "T12:00:00").toLocaleDateString("pt-BR")}{entry.topic ? " · " + entry.topic : ""}</small><h3>{entry.title}</h3></div><div><button type="button" onClick={() => editIslam(entry)} aria-label="Editar estudo"><Save size={14}/></button><button type="button" onClick={() => removeIslam(entry.id)} aria-label="Excluir estudo"><Trash2 size={14}/></button></div></div>
        {entry.sources && <div><b>Fontes e referências</b><p>{entry.sources}</p></div>}
        {entry.learning && <div><b>O que aprendi</b><p>{entry.learning}</p></div>}
        {entry.reflection && <div><b>Minha reflexão</b><p>{entry.reflection}</p></div>}
        {entry.questions && <div><b>Dúvidas</b><p>{entry.questions}</p></div>}
        <BiblePhotoAttachments entryKey={"islam:" + entry.id} label="Fotos deste estudo"/>
      </article>)}
      {!personal.islamEntries.length && <div className="ps-empty"><BookOpen size={26}/><b>Nenhum estudo registrado ainda.</b><span>O primeiro registro aparecerá aqui com data, fontes, reflexões e fotos.</span></div>}</div>
    </div>}
    <p className="ps-storage-note">Os diários desta atualização são guardados localmente neste navegador. As anotações bíblicas continuam usando o diário já existente do Radariar; sincronização entre dispositivos não é ativada por esta atualização.</p>
  </div>;
}

/** Лаба match-adv v34 (высота сайдбара дня — сразу «выросшая») · v33 (сайдбар дня в правой колонке, как на матче) · v32: копия ToursPage v10 из продукта — сайдбар дня на общем SidePanel (дирижёр 30.11: «одинаковая логика — один компонент сайдбара и там, и там»). */
/** Список турниров движка v10 (26.11, лаба tours-cal-26 v18; созвон 26.11, блоки 2–13, задачи 124-3 … 132-11; дирижёр 26.11: «можно переносить в продукт»). Было v9 — шапка календаря с брендами, «Идут сейчас».
 *  · заголовок «Турниры» — отдельной строкой; под ним фильтр TourFilter: «Календарь / Прошедшие» · бренды · «Месяц / Год», выбрал бренд — плашка турнира со стрелками (125-4, 126-5);
 *    своего переключателя игры нет — игра в шапке сайта;
 *  · «Идут сейчас» нет — сегодняшний день и так виден в календаре (127-6);
 *  · календарь — Calendar v12 (124-3, 128-7, 129-8, 131-10);
 *  · клик по дню — сайдбар дня, как «Разбор» матча (лаба w-sidebar v37): выезжает справа на месте колонки, на высоту экрана, прокрутка внутри; шапка «День: 14 августа»;
 *    турниры дня с матчами (как «Последние матчи» команды), в будущем — без счёта; наведение на турнир — весь блок светлее, клик — страница турнира (130-9);
 *    другой день — дата и турниры скелетоном 0,5 с; тот же день ещё раз — ничего; закрыть — × или Esc; на телефоне — лист снизу;
 *  · «Прошедшие» — таблицей, второй колонкой — игра (132-11).
 *  ‼️ Турниры LoL и CS2 — пример (в базе только Dota 2): названия и даты условные, логотипов нет — кубок. К турнирам dltv добавлены Tier 1–2 из снимка cyberscore и прошедшие-примеры (pastExample). */
import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { Breadcrumbs } from '@/atoms/Breadcrumbs'
import { Segment } from '@/atoms/Segment'
import { TierTag } from '@/atoms/TierTag'
import { Icon } from '@/atoms/Icon'
import { EmptyState } from '@/atoms/EmptyState'
import { Skeleton } from '@/atoms/Skeleton'
import { TeamLogo } from '@/atoms/TeamLogo'
import { DB } from '@/data/db'
import { TableWidget } from '@/common/DataTable/v4/TableWidget'
import type { Column } from '@/common/DataTable/v4/DataTable'
import { CellTagsProvider } from '@/common/Table/Cell'
import { EntityHrefProvider, type EntityHref } from '@/atoms/EntityTag'
import type { Viewer } from '@/match/state'
import { Transfers } from '@/engine/common/Transfers'
import { TourFilter, type TourFilterBrand } from '@/engine/common/TourFilter'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { GAMES, type GameId } from '@/engine/schedule/data'
import { fitLogo, loadRealMatches, loadRealRows, tourRows, dm, usd, type RealMatch, type TourRow } from '@/engine/tournaments/data'
import { pastExample } from '@/engine/tournaments/pastExample'
import { Calendar, Mark, MON, tourColors, spanDays, type PlayDays, type Tour } from '@/engine/tournaments/Calendar/v12/Calendar'
import '@/engine/team/TeamMatches/v1/TeamMatches.css'
import '@/engine/tournaments/ToursTable/v2/ToursTable.css'
import '@/engine/pages/Tournaments/ToursPage.css'
import '@/engine/pages/Tournaments/v9/ToursPage.css'
import '@/engine/pages/Tournaments/v10/ToursPage.css'
import { SidePanel } from './SidePanel'   // лаба match-adv v32: сайдбар дня — тот же SidePanel, что «Разбор» на матче
import './razbor.css'
import { t } from '@/i18n'

/** ‼️ пример: турниры других игр (в базе их нет) — [игра, название, короткое, начало, конец, тир] */
const EX: [GameId, string, string, string, string, 1 | 2 | 3 | 4][] = [
  ['lol', 'LoL Worlds 2026', 'Worlds', '2026-09-24', '2026-11-08', 1], ['lol', 'LEC Summer 2026 Finals', 'LEC Finals', '2026-08-29', '2026-09-07', 1],
  ['lol', 'LCK Summer 2026', 'LCK', '2026-08-12', '2026-08-31', 2], ['lol', 'LPL Summer 2026', 'LPL', '2026-08-15', '2026-09-06', 2], ['lol', 'NACL Summer 2026', 'NACL', '2026-08-18', '2026-09-20', 3],
  ['cs2', 'CS2 Major Autumn 2026', 'CS2 Major', '2026-11-20', '2026-12-13', 1], ['cs2', 'CS2 Pro League S24', 'Pro League', '2026-09-01', '2026-09-27', 2],
  ['cs2', 'CS2 Challenger Cup 7', 'Challenger 7', '2026-08-20', '2026-08-30', 3], ['cs2', 'CS2 Open Qualifier 12', 'Open Q 12', '2026-08-24', '2026-08-26', 4]]
const exRows = (now: string): Tour[] => EX.map(([game, name, short, from, to, tier]) => ({ id: 'ex-' + short.toLowerCase().replace(/\W+/g, '-'), name, short, game, tier, from, to, ex: true,
  state: to < now ? 'done' : from > now ? 'soon' : 'live', where: null, prize: 0, stage: null, stages: [], teams: [], rosters: null, page: false, stub: true }))
const GEN = t('pages:tours.months', { returnObjects: true }) as string[]
const gameName = (g: GameId) => GAMES.find((x) => x.id === g)!.name
/** Бренд — по названию: первое слово (European Pro League = EPL, The International — целиком) */
const brandOf = (t: Tour) => { const n = t.name.replace(/^European Pro League/i, 'EPL'); return /^the international/i.test(n) ? 'The International' : n.split(/[\s:]+/)[0] }

export type ToursPageProps = {
  viewer?: Viewer
  /** Куда ведут теги */
  entityHref?: EntityHref
  /** Страница турнира (есть у TI) — клик по турниру в сайдбаре дня */
  tourHref?: (t: TourRow) => string | undefined
  /** Страница матча — пока не используется (матчи в сайдбаре без перехода) */
  matchHref?: (m: RealMatch) => string | undefined
}

export function ToursPage({ viewer = 'in', entityHref, tourHref }: ToursPageProps) {
  const [base, setBase] = useState<TourRow[] | null>(null)
  const [mt, setMt] = useState<Record<string, RealMatch[]>>({})
  const key = (n: string) => n.replace(/\bIV\b/g, '4').replace(/\bIII\b/g, '3').replace(/\bII\b/g, '2').toLowerCase().replace(/season|series|s(?=\d)/g, '').replace(/[^a-z0-9]/g, '')
  useEffect(() => { loadRealRows().then((r) => setBase([...r, ...tourRows().filter((x) => x.stub && x.tier <= 2 && !r.some((y) => key(y.name) === key(x.name))).map((x) => ({ ...x, logo: fitLogo(x.logo) }))])); loadRealMatches().then(setMt) }, [])
  const now = new Date(DB().now()!).toISOString().slice(0, 10)
  const rows = useMemo<Tour[] | null>(() => base && [...base.map((t) => ({ ...t, game: 'dota2' as GameId })), ...exRows(now)], [base, now])
  const [view, setView] = useState<'cal' | 'table'>('cal')
  const [mode, setMode] = useState<'month' | 'year'>('month')
  const [brand, setBrand] = useState<string | null>(null), [pinId, setPinId] = useState<string | null>(null)

  // сайдбар дня: клик — выезжает; другой день — скелетон 0,5 с; тот же — ничего; × / Esc — уезжает
  const [dayOn, setDayOn] = useState<string | null>(null), [out, setOut] = useState(false), [ld, setLd] = useState(false)
  // 158-37 (дирижёр 27.11): пролистали календарь (или «Прошедшие») — крошки и заголовок уезжают, фильтр остаётся; наверху — возвращаются
  const [sc, setSc] = useState(false), rootEl = useRef<HTMLDivElement>(null)
  useEffect(() => { const el = rootEl.current; if (!el) return
    const f = (e: Event) => { const el2 = e.target as HTMLElement; if (!(el2 instanceof HTMLElement) || el2.closest('.tp10-aside')) return; setSc(el2.scrollTop > 24) }
    el.addEventListener('scroll', f, true); return () => el.removeEventListener('scroll', f, true) }, [])
  const tm = useRef<ReturnType<typeof setTimeout>>(undefined), ldt = useRef<ReturnType<typeof setTimeout>>(undefined)
  const close = () => { setOut(true); clearTimeout(tm.current); tm.current = setTimeout(() => { setDayOn(null); setOut(false) }, 260) }
  const load = () => { setLd(true); clearTimeout(ldt.current); ldt.current = setTimeout(() => setLd(false), 500) }
  const pick = (d: string) => { clearTimeout(tm.current); setOut(false); if (dayOn === d) return; if (dayOn) load(); setDayOn(d) }
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape' && dayOn) close() }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) })

  // дни игр: TI — по стадиям базы; прошедшие с расписанием — по дням матчей; остальные — весь период
  const play = useMemo<PlayDays>(() => {
    const P: PlayDays = {}
    for (const t of rows ?? []) {
      if (t.stages.length) { const s = new Set<string>(); for (const st of t.stages) for (const d of spanDays(st.from, st.to)) s.add(d); P[t.id] = s }
      else if (t.state === 'done' && mt[t.id]?.length) P[t.id] = new Set(mt[t.id].map((m) => m.day))
    }
    return P
  }, [rows, mt])
  // матчи дня: расписание dltv + у TI матчи базы
  const dayMatches = useMemo(() => {
    const out: Record<string, RealMatch[]> = { ...mt }
    const ti = (rows ?? []).find((t) => t.page)
    if (ti) {
      const D = DB(), bm = (D.data as unknown as { matches: { tour: string; a: string; b: string; start?: string; score?: [number, number] | null; state?: string }[] }).matches.filter((m) => m.tour === 'ti-2026' && m.start)
      const msk = (s: string) => new Date(Date.parse(s) + 3 * 36e5).toISOString()
      const fb: RealMatch[] = bm.map((m) => ({ day: msk(m.start!).slice(0, 10), time: msk(m.start!).slice(11, 16), a: D.team(m.a)?.name ?? m.a, b: D.team(m.b)?.name ?? m.b, score: m.state === 'done' && m.score ? m.score : null }))
      const seen = new Set((mt[ti.id] ?? []).map((m) => m.day + m.a + m.b))
      out[ti.id] = [...(mt[ti.id] ?? []), ...fb.filter((m) => !seen.has(m.day + m.a + m.b))].sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time))
    }
    return out
  }, [rows, mt])
  const perDay = useMemo(() => { const M: Record<string, number> = {}; for (const id in dayMatches) for (const m of dayMatches[id]) M[m.day] = (M[m.day] ?? 0) + 1; return M }, [dayMatches])
  const color = useMemo(() => tourColors(rows ?? []), [rows])
  const brands = useMemo(() => { const M = new Map<string, Tour[]>(); for (const t of [...(rows ?? [])].filter((t) => t.to >= now).sort((a, b) => a.tier - b.tier || a.from.localeCompare(b.from))) { const k = brandOf(t); M.set(k, [...(M.get(k) ?? []), t]) }
    return [...M.entries()].map(([k, T0]) => { const T = [...T0].sort((a, b) => a.from.localeCompare(b.from)); return { k, T, face: T.find((t) => t.logo) ?? T[0] } }) }, [rows, now])
  const tfBrands = useMemo<TourFilterBrand[]>(() => brands.map((b) => ({ k: b.k, title: b.T.length > 1 ? t('pages:common.brandTours', { k: b.k, count: b.T.length }) : b.T[0].name, face: <Mark t={b.face} size={20} />,
    items: b.T.map((t) => ({ id: t.id, name: t.name, from: t.from, to: t.to, mark: <Mark t={t} size={20} />, color: color[t.id] })) })), [brands, color])
  const focus = useMemo(() => (pinId ? new Set([pinId]) : null), [pinId])
  const days = (t: Tour) => play[t.id] ?? spanDays(t.from, t.to)

  /** Матчи турнира в день — как «Последние матчи» команды: название и лого · счёт, время под ним · лого и название; в будущем — «vs» */
  const ML = (L: RealMatch[]) => <ul className="tm-ml tp10-ml">{L.map((m, k) => { const sc = m.day <= now ? m.score : null
    return <li key={k}><span className="tm-m-c"><span className="tm-m-c__m"><span className="tm-m-c__t"><span>{m.a}</span><TeamLogo team={m.a} size={20} /></span>
      <span className="tm-m-c__s">{sc ? <b className="tm-m-sc">{sc[0]}<i>:</i>{sc[1]}</b> : <b className="tm-m-sc tp10-ml__vs">vs</b>}<small className="num">{m.time}</small></span>
      <span className="tm-m-c__t is-r"><TeamLogo team={m.b} size={20} /><span>{m.b}</span></span></span></span></li> })}</ul>
  const skel = <div className="tp10-sk">{[0, 1].map((i) => <div key={i} className="tp10-sk__b"><Skeleton width="55%" height={14} />{[0, 1, 2].map((k) => <Skeleton key={k} width="100%" height={20} />)}</div>)}</div>

  const DayPanel = (d: string) => {
    const x = new Date(d + 'T00:00:00Z'), T = (rows ?? []).filter((t) => days(t).has(d)).sort((a, b) => a.tier - b.tier || a.from.localeCompare(b.from))
    // лаба match-adv v32: оболочка — общий SidePanel (шапка, ×, Esc, прокрутка внутри, фон как у шапки страницы), содержимое — как ToursPage v10
    return (
      <SidePanel className={'tp10-sd rz--bg-head' + (out ? ' is-out' : '')} label={`${x.getUTCDate()} ${MON[x.getUTCMonth()]}`} onClose={close}
        title={ld ? <Skeleton className="tp10-sk-d" width={96} height={18} /> : <span className="tp10-fade">{t('pages:tours.dayMonth', { d: x.getUTCDate(), month: GEN[x.getUTCMonth()] })}{d === now ? t('pages:tours.today') : ''}</span>}
        sub={ld ? undefined : T.length ? `Турниров: ${T.length}` : 'Турниров нет'}>
          {ld ? skel : <div className="tp10-fade tp10-list">{T.length ? T.map((tr) => { const L = (dayMatches[tr.id] ?? []).filter((m) => m.day === d), h = tourHref?.(tr)
            return <section key={tr.id} className={'tp10-t' + (tr.to < now ? ' is-done' : '') + (h ? ' is-link' : '')} title={h ? undefined : t('pages:tours.noPage')} onClick={h ? () => { location.href = h } : undefined}>
              <div className="tp10-t__h"><Mark t={tr} size={24} /><span className="tp10-t__n"><b>{tr.name}</b><small><GameIcon game={tr.game} size={12} />{gameName(tr.game)} · {dm(tr.from)} – {dm(tr.to)}{tr.to < now ? ' · ' + t('pages:tours.finished') : ''}{tr.ex ? ' · ' + t('pages:tours.example') : ''}</small></span><TierTag tier={tr.tier} size="sm" />{h && <Icon name="chevron-right" size={16} />}</div>
              {L.length ? ML(L) : <p>{(dayMatches[tr.id] ?? []).length ? t('pages:tours.noMatchesDay') : t('pages:tours.noSchedule')}</p>}
            </section> }) : <p className="tp10-0">{t('pages:tours.noToursDay')}</p>}</div>}
      </SidePanel>
    )
  }

  const COLS: Column<Tour>[] = [
    { key: 'date', label: t('pages:tours.col.dates'), width: 64, pin: true, sort: (r) => r.from, cell: (r) => ({ main: { t: 'text', text: <span className="num">{dm(r.from)}</span>, sub: <span className="num">{dm(r.to)}</span> }, align: 'center' }) },
    { key: 'game', label: t('pages:tours.col.game'), width: 56, sort: (r) => r.game, cell: (r) => ({ main: { t: 'text', text: <span className="tp10-gcell" title={gameName(r.game)}><GameIcon game={r.game} size={16} /></span> }, align: 'center' }) },
    { key: 'name', label: t('pages:tours.col.tour'), width: 300, pin: true, sort: (r) => r.name.toLowerCase(), cell: (r) => ({ main: { t: 'text', text: <span className="tp10-tn"><Mark t={r} size={20} /><TierTag tier={r.tier} size="sm" /><span className="tp10-tn__n">{r.name}</span></span> } }) },
    { key: 'teams', label: t('pages:tours.col.teams'), width: 196, cell: (r) => ({ main: r.teams.length ? { t: 'logos', teams: r.teams, max: 5 } : { t: 'empty' }, align: 'left' }) },
    { key: 'where', label: t('pages:tours.col.where'), width: 140, sort: (r) => r.where?.[0] ?? '~', cell: (r) => (r.where ? { main: { t: 'text', text: r.where[0], sub: r.where[1] } } : { main: { t: 'empty' } }) },
    { key: 'prize', label: t('pages:tours.col.prize'), width: 112, sort: (r) => r.prize, cell: (r) => ({ main: r.prize ? { t: 'num', value: usd(r.prize) } : { t: 'empty' } }) },
  ]
  const past = useMemo(() => { if (!rows) return []; const d = rows.filter((t) => t.state === 'done'); return [...d, ...pastExample(d.reduce((a, t) => (t.from < a ? t.from : a), now)).map((t) => ({ ...t, game: 'dota2' as GameId }))] }, [rows, now])

  const seg = <Segment<'cal' | 'table'> size="sm" value={view} onChange={setView} options={[{ value: 'cal', label: t('pages:tours.calendar') }, { value: 'table', label: t('pages:tours.past') }]} />
  return (
    <EntityHrefProvider value={entityHref ?? (() => undefined)}><CellTagsProvider>
    <div ref={rootEl} className={'etours tmon tp10' + (sc ? ' is-sc' : '')}>
      <SiteHeader active="tournaments" viewer={viewer} />
      <main className="etours__main etours__main--aside"><div className="etours__col">
        <Breadcrumbs className="etours__crumbs" items={[{ label: t('pages:common.home') }, { label: t('pages:tours.title') }]} />
        <h1 className="tp10-h1">{t('pages:tours.title')}</h1>
        <TourFilter brands={tfBrands} brand={brand} tour={pinId} onChange={(b, t) => { setBrand(b); setPinId(t) }} pin={view === 'cal' && mode === 'month'}
          lead={seg} trail={view === 'cal' ? <Segment<'month' | 'year'> size="sm" value={mode} onChange={setMode} options={[{ value: 'month', label: t('pages:tours.month') }, { value: 'year', label: t('pages:tours.year') }]} /> : undefined} />
        {!rows ? <EmptyState title={t('pages:tours.loading')} />
          : view === 'cal' ? <Calendar rows={rows} play={play} now={now} color={color} perDay={perDay} mode={mode} focus={focus} dayOn={out ? null : dayOn} onDayClick={pick} onMonth={() => setMode('month')} />
          : <div className="cal tmon-past tp10-past"><TableWidget className="ettbl" title={t('pages:tours.pastTitle')} rows={past} rowKey={(r) => r.id} columns={COLS} def={{ key: 'date', dir: -1 }} /></div>}
      </div>
        <aside className={'etours__aside tp10-aside' + (dayOn ? ' is-on' : '')}><Transfers />{dayOn && rows ? DayPanel(dayOn) : null}</aside>
      </main>
      {dayOn && rows && <div className={'tp10-sheet-bg' + (out ? ' is-out' : '')} onClick={close} />}
    </div>
    </CellTagsProvider></EntityHrefProvider>
  )
}

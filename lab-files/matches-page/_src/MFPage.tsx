/** Лаба matches-page (страница «Матчи», 187-20, 188-21, 190-23) — основа: лаба matches-filter v8. ?p=1 — правки страницы:
 *  · 187-20, 188-21: заголовок и крошки убраны — на их месте «Топ-матчи» (TopMatches.tsx); фильтр и правая колонка — сразу под ним;
 *  · 190-23: выбор игры в шапке сайта на этой странице спрятан — он дублировал выбор игры в фильтре.
 *  v10 (дирижёр 30.11 по v6): как v6, но только матчи, где обе команды известны («проигравший полуфинала» не пишем); точки — снизу, «Идёт» / «Напомнить» — справа сверху.
 *  Ниже — история лабы matches-filter.
 *  Лаба matches-filter v1 — фильтр страницы «Матчи» (созвон 30.11, задачи 189-22, 191-24, 192-25). Основа — продукт Schedule v7.
 *  · 189-22 «тугл из логотипов игр, а не выпадашка; включена — подсвечена, подписи не надо»: игры — логотипами, можно включить несколько (хотя бы одна остаётся);
 *  · 192-25 «в календаре — все турниры, здесь — только те, что идут сейчас; у турниров выпадашка — какие хочу смотреть; много — проскролливается»:
 *    в ленте — только идущие турниры выбранных игр; «Турниры ▾» — галочки по играм, снятые пропадают из ленты и из матчей; не влезают — лента листается вбок;
 *  · 191-24 «ленту сжать, плотненько; тир маленькой T1 / T2 / T3»: кнопка турнира — лого 20 + метка тира, без растяжки на всю ширину.
 *  v2–v4 (пачка дирижёра 30.11 №1): #1 «должны быть просто все, переключаться по играм; цветные иконки» — по умолчанию включены все игры, значки цветом игры;
 *    #2 «одна вещь на всю широкую строку — плохо; показывать побольше или ужимать строку; несколько версий» — ?rib=hug (лента по содержимому) · max (до 480, дальше листается) · name (лого + название + тир);
 *    #3 «правая колонка» — колонка 360: «Идут сейчас» и «Трансферы»; #4 «куцо, вряд ли в августе один турнир» — турниров-примеров больше (всех трёх игр).
 *  v5 (дирижёр 30.11 по v2–v4): лента — с названиями (v4); тир — квадратиком в конце кнопки; игра — сегмент «Все · Dota 2 · CS2 · LoL» с переезжающей подложкой (одна игра),
 *    цветной — только выбранный значок; «Турниры ▾» — высотой как сегменты (34); правая колонка — пустой виджет-заглушка.
 *  v6 (дирижёр 30.11 по v5): «Турниры ▾» → шестерёнка, как у таблиц (TableSettings: турниры ячейками по играм, «Сбросить всё»); лента — как у Google: нажатый турнир
 *    прокручивается к центру, если есть куда; Live · Скоро · Итоги — подпись и число по центру; значки CS2 и LoL — двумя цветами бренда.
 *  v7 (дирижёр 30.11 по v6): Live · Скоро · Итоги — ширина постоянная, под трёхзначное число, содержимое по центру — при переключении не прыгает;
 *    тир — «T1» текстом, T1 — тусклым фиолетовым, остальные — серым.
 *  v8 (дирижёр 30.11 по v7): настройки — не один в один как у таблиц, а своя всплывашка по шестерёнке: «Тир» — T1…T4 переключателями,
 *    «Турниры» — список с галочками (лого, название, тир) по играм, «Сбросить»; снятые тиры и турниры пропадают из ленты и матчей.
 *  Live · Скоро · Итоги, карточки матчей, состояния — как в продукте. ‼️ Турниры CS2 и LoL — пример (в базе их нет), матчи — только Dota 2. */
import { useEffect, useMemo, useRef, useState } from 'react'
import { Popover } from '@/atoms/Popover'
import { Icon } from '@/atoms/Icon'
import { Button } from '@/atoms/Button'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { Breadcrumbs } from '@/atoms/Breadcrumbs'
import { Segment } from '@/atoms/Segment'
import { EmptyState } from '@/atoms/EmptyState'
import { EntityHrefProvider } from '@/atoms/EntityTag'
import { CellTagsProvider } from '@/common/Table/Cell'
import { SiteFooter } from '@/engine/common/SiteFooter'
import { Widget } from '@/atoms/Widget'
import { DB } from '@/data/db'
import { MatchCard } from '@/engine/schedule/MatchCard/v2/MatchCard'
import { TAB_LABELS } from '@/engine/schedule/ScheduleBar/v2/ScheduleBar'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { allMatches, allTours, listOf, countOf, kfmt, gameOf, GAMES, type Tab, type GameId } from '@/engine/schedule/data'
import { Mark, type Tour } from '@/engine/tournaments/Calendar/v12/Calendar'
import { fitLogo, loadRealRows, tourRows, type TourRow } from '@/engine/tournaments/data'
import '@/engine/common/SiteHeader/v3/SiteHeader.css'
import '@/engine/schedule/ScheduleBar/v2/ScheduleBar.css'
import '@/engine/pages/Schedule/SchedulePage.css'
import '@/engine/pages/Schedule/v7/SchedulePage.css'
import './mf.css'
import { TopMatches, TopSlider, type TopView, type SlideMode } from './TopMatches'
import { News } from '@/common/News'

const G = GAMES.filter((g) => g.id === 'dota2' || g.id === 'cs2' || g.id === 'lol')
const key = (n: string) => n.replace(/\bIV\b/g, '4').replace(/\bIII\b/g, '3').replace(/\bII\b/g, '2').toLowerCase().replace(/season|series|s(?=\d)/g, '').replace(/[^a-z0-9]/g, '')
/** ‼️ пример: турниры CS2 и LoL (в базе их нет) — как в списке турниров v10, плюс пара идущих на «сегодня» базы (21.08) */
const EX: [GameId, string, string, string, 1 | 2 | 3 | 4][] = [
  ['dota2', 'Esports World Cup 2026', '2026-08-14', '2026-08-24', 1], ['dota2', 'FISSURE Universe Episode 7', '2026-08-18', '2026-08-30', 2], ['dota2', 'CCT Dota 2 Series 6', '2026-08-19', '2026-08-28', 3],
  ['dota2', 'EPL World Series: SEA S20', '2026-08-10', '2026-08-29', 3], ['dota2', 'Ultras Dota Pro League', '2026-08-05', '2026-09-02', 4], ['dota2', 'Destiny League 9', '2026-08-16', '2026-08-31', 4],
  ['cs2', 'IEM Cologne 2026', '2026-08-12', '2026-08-25', 1], ['cs2', 'CCT Season 3 Europe', '2026-08-17', '2026-08-29', 3], ['lol', 'LCS Summer 2026', '2026-08-09', '2026-08-30', 2],
  ['cs2', 'CS2 Major Autumn 2026', '2026-08-18', '2026-09-06', 1], ['cs2', 'CS2 Pro League S24', '2026-08-14', '2026-09-27', 2], ['cs2', 'CS2 Challenger Cup 7', '2026-08-20', '2026-08-30', 3], ['cs2', 'CS2 Open Qualifier 12', '2026-08-19', '2026-08-26', 4],
  ['lol', 'LEC Summer 2026 Finals', '2026-08-20', '2026-09-07', 1], ['lol', 'LCK Summer 2026', '2026-08-12', '2026-08-31', 2], ['lol', 'LPL Summer 2026', '2026-08-15', '2026-09-06', 2], ['lol', 'NACL Summer 2026', '2026-08-18', '2026-09-20', 3]]
const exRows = (): Tour[] => EX.map(([game, name, from, to, tier]) => ({ id: 'ex-' + key(name), name, short: name, game, tier, from, to, ex: true, state: 'live', where: null, prize: 0, stage: null, stages: [], teams: [], rosters: null, page: false, stub: true }))

export function MatchesFilterPage() {
  const [tab, setTab] = useState<Tab>('soon')
  const [game, setGame] = useState<GameId | 'all'>('all')   // v5: одна игра или «Все» — сегментом
  const games = useMemo(() => new Set<GameId>(game === 'all' ? G.map((g) => g.id) : [game]), [game])
  const rib = new URLSearchParams(location.search).get('rib') || 'name'
  const P1 = new URLSearchParams(location.search).get('p') === '1'
  const SL = new URLSearchParams(location.search).get('sl') as SlideMode | null   // v6–v9: слайдер в левой колонке, справа — «Новости»
  const [pick, setPick] = useState<string | null>(null)        // турнир в ленте
  const [tOff, setTOff] = useState<Set<number>>(new Set())     // v8: снятые тиры
  const [off, setOff] = useState<Set<string>>(new Set())        // снятые галочкой в «Турниры ▾»
  const [star, setStar] = useState<Set<string>>(new Set())
  const ALL = useMemo(() => allMatches(), [])
  const T = useMemo(() => allTours(), [])
  const [rows, setRows] = useState<TourRow[]>([])
  useEffect(() => { loadRealRows().then((r) => setRows([...r, ...tourRows().filter((x) => x.stub && x.tier <= 2 && !r.some((y) => key(y.name) === key(x.name))).map((x) => ({ ...x, logo: fitLogo(x.logo) }))])) }, [])
  const now = new Date(DB().now()!).toISOString().slice(0, 10)
  /** идущие сейчас — всех трёх игр; по тиру, потом по началу */
  const live = useMemo<Tour[]>(() => [...rows.map((t) => ({ ...t, game: 'dota2' as GameId })), ...exRows().filter((x) => !rows.some((y) => key(y.name) === key(x.name)))]
    .filter((t) => t.from <= now && t.to >= now).sort((a, b) => a.tier - b.tier || a.from.localeCompare(b.from)), [rows, now])
  const mine = live.filter((t) => games.has(t.game) && !tOff.has(t.tier))
  const shownT = mine.filter((t) => !off.has(t.id))
  useEffect(() => { if (pick && !shownT.some((t) => t.id === pick)) setPick(null) }, [pick, shownT])

  const tourOf = (id: string) => T.find((t) => t.id === id)?.name ?? ''
  const okTour = (m: { tour: string }) => { const n = key(tourOf(m.tour)); const r = live.find((t) => key(t.name) === n); return !r || (!off.has(r.id) && !tOff.has(r.tier)) }
  const M = ALL.filter((m) => games.has(gameOf(m))).filter(okTour).filter((m) => !pick || key(tourOf(m.tour)) === key(live.find((t) => t.id === pick)!.name))
  const counts = { live: countOf(M, 'live', 'ok'), soon: countOf(M, 'soon', 'ok'), done: countOf(M, 'done', 'ok') }
  const L = listOf(M, tab, 'ok'), list = tab === 'done' ? L.slice(0, 40) : L
  const remind = (id: string) => setStar((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n })
  const flip = <T,>(s: Set<T>, x: T) => { const n = new Set(s); if (n.has(x)) n.delete(x); else n.add(x); return n }

  const gameBar = <Segment<GameId | 'all'> size="sm" className="mf-games" value={game} onChange={setGame}
    options={[{ value: 'all', label: 'Все' }, ...G.map((g) => ({ value: g.id, label: <span className={'mf-gi mf-g--' + g.id} title={g.name} aria-label={g.name}><GameIcon game={g.id} size={18} /></span> }))]} />

  // v6: нажатый турнир — к центру ленты (как вкладки Google), если есть куда прокрутить
  const ribRef = useRef<HTMLDivElement>(null)
  const choose = (id: string | null, el: HTMLElement) => { setPick(id); const c = ribRef.current; if (c) c.scrollTo({ left: el.offsetLeft - (c.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' }) }
  const ribbon = <div ref={ribRef} className={'segment segment--sm mf-rib mf-rib--' + rib} role="tablist" aria-label="Идущие турниры">
    <button type="button" role="tab" aria-selected={!pick} className={'segment__btn' + (!pick ? ' is-on' : '')} onClick={(e) => choose(null, e.currentTarget)}>Все</button>
    {shownT.map((t) => { const on = t.id === pick
      return <button key={t.id} type="button" role="tab" aria-selected={on} title={`${t.name} · Tier ${t.tier}`} aria-label={t.name} className={'segment__btn' + (on ? ' is-on' : '')} onClick={(e) => choose(on ? null : t.id, e.currentTarget)}>
        <span className="mf-rib__lg"><Mark t={t} size={20} /></span>{rib === 'name' && <span className="mf-rib__n">{t.short || t.name}</span>}<span className={'mf-tier mf-tier--' + t.tier} title={'Tier ' + t.tier}>T{t.tier}</span></button> })}
  </div>

  const nOn = mine.length - mine.filter((t) => off.has(t.id)).length
  // v8: настройки — своя всплывашка: тир переключателями, турниры галочками, «Сбросить»
  const dirty = off.size > 0 || tOff.size > 0
  const tourPick = <Popover label="Настройки ленты" align="end" className="mf-pop"
    trigger={<span className="mf-set"><Button variant="tonal" size="sm" icon="settings" className="mf-set__b" aria-label="Настройки ленты" title="Настройки" />{dirty && <i className="mf-set__dot" />}</span>}>
    <div className="mf-st">
      <div className="mf-st__cap">Тир</div>
      <div className="mf-st__tiers">{([1, 2, 3, 4] as const).map((n) => { const on = !tOff.has(n)
        return <button key={n} type="button" aria-pressed={on} className={'mf-st__tier' + (on ? ' is-on' : '')} onClick={() => setTOff((s) => flip(s, n))}>{on && <Icon name="check" size={14} />}T{n}</button> })}</div>
      <div className="mf-st__cap">Турниры<small className="num">{nOn} из {mine.length}</small></div>
      {G.filter((g) => games.has(g.id)).map((g) => { const L = mine.filter((t) => t.game === g.id); if (!L.length) return null
        return <div key={g.id} className="mf-st__g"><div className="mf-st__gh"><GameIcon game={g.id} size={14} />{g.name}</div>
          {L.map((t) => { const on = !off.has(t.id)
            return <button key={t.id} type="button" role="menuitemcheckbox" aria-checked={on} className="mf-st__i" onClick={() => setOff((s) => flip(s, t.id))}>
              <span className={'mf-ck' + (on ? ' is-on' : '')}>{on && <Icon name="check" size={14} />}</span><Mark t={t} size={20} /><span className="mf-st__n">{t.name}</span><span className={'mf-tier mf-tier--' + t.tier}>T{t.tier}</span></button> })}</div> })}
      {!mine.length && <p className="mf-st__e">Нет турниров с такими настройками</p>}
      <div className="mf-st__ft"><button type="button" className="mf-st__reset" disabled={!dirty} onClick={() => { setOff(new Set()); setTOff(new Set()) }}>Сбросить</button></div>
    </div>
  </Popover>

  const tabs = <Segment<Tab> size="sm" className="sp6-tabs" value={tab} onChange={setTab}
    options={(['live', 'soon', 'done'] as Tab[]).map((x) => ({ value: x, label: <span className="sbar2__t">{x === 'live' && counts.live > 0 && <i className="sbar2__dot" />}{TAB_LABELS[x]}<small>{kfmt(counts[x])}</small></span> }))} />
  const onlyOther = !games.has('dota2')

  return (
    <EntityHrefProvider value={() => undefined}><CellTagsProvider>
    <div className={'spage sp6 mf' + (P1 ? ' mp1' : '')}>
      <SiteHeader active="matches" viewer="in" />
      {P1 && !SL ? <div className="mp-top"><TopMatches matches={ALL} now={new Date(DB().now()!).toISOString()} view={(new URLSearchParams(location.search).get('top') as TopView) || 'cards'} /></div>
        : SL ? null : <><Breadcrumbs className="spage__crumbs" items={[{ label: 'Главная' }, { label: 'Матчи' }]} />
      <h1 className="sp6-h1">Матчи</h1></>}
      <div className={'mf-cols' + (SL ? ' is-sl' : '')}><div className="mf-col">
      {SL && <TopSlider matches={ALL} now={new Date(DB().now()!).toISOString()} mode={SL} known={new URLSearchParams(location.search).get('known') === '1'} />}
      <div className="sp6-fl"><div className="mf-row">{gameBar}{ribbon}{tourPick}{tabs}</div></div>
      <main className="spage__main">
        {!L.length ? <div className="spage__empty"><EmptyState title={onlyOther ? 'Матчей CS2 и LoL пока нет' : tab === 'live' ? 'Сейчас ничего не идёт' : 'Матчей нет'} hint={onlyOther ? 'В базе пока только Dota 2' : undefined} /></div>
          : <>{list.map((m) => <MatchCard key={m.id} m={m} reminded={star.has(m.id)} onRemind={remind} onOpen={() => {}} />)}
            {L.length > list.length && <p className="spage__more">Показаны {list.length} из {L.length}</p>}</>}
      </main>
      </div>
      {/* #3: правая колонка — 360, вровень с фильтром */}
      <aside className="mf-aside">
        {SL ? <News tour="ti-2026" width={360} freshAfter={null} /> : <Widget fluid className="mf-stub" />}   {/* v5 (дирижёр 30.11): пока пустой виджет — что в колонке, решим отдельно */}
      </aside>
      </div>
      <SiteFooter />
    </div>
    </CellTagsProvider></EntityHrefProvider>
  )
}

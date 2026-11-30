import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { DB, img } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import { HeroIcon } from '@/atoms/HeroIcon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { useEntityHref, type EntityKind } from '@/atoms/EntityTag'
import type { MatchState } from '@/match/state'
import { mapOf } from '@/match/data/gold'
import { useMapNow } from '@/match/data/clock'
import { FORM, LANE_TAG, NET_WORTH, kdaAt, scoreAt, teamGoldAt } from '@/match/data/teams'
import { kAbs as k, mmss } from '@/data/format'
import { CHECK_TITLE, LANE_NAME, POS_CHECK, laneColor, respawnOf, ultIdx, type Check, type Side } from './MapTeams'
import { SidePanel } from './SidePanel'
import './razbor.css'

/** Лаба match-adv v29–v31 (дирижёр 30.11 по v28: «„Не подтверждён“ в две строки — мелочи; позицию — одной строкой по центру, „Позиция подтверждена“;
 *  линию с ультимейтом — вместе; несколько версий, чтобы везде всё помещалось и по важности ранжировалось»). Метки — всё в одну строку, по важности:
 *  игрок — позиция (со статусом) → линия → ультимейт → возрождение; команда — сторона → форма → состав. Три вида (?rzln=):
 *  top (v29) — позиция на всю ширину одной строкой, ниже линия и ультимейт пополам · rows (v30) — список строк «название — значение» одной плашкой
 *  · pills (v31) — короткие ярлыки в ряд, без подписей (подпись — при наведении). Остальное — как v28.
 *  v28 (дирижёр 30.11 по v27: «почему поджался по высоте — сломал; не везде английский: Not confirmed, Side — по-русски; базово на русском, а Kills — понятно»):
 *  сайдбар снова на всю высоту колонки; язык: игровые термины — по-английски (Kills · Deaths · Assists, Net Worth, GPM, Gold Adv, Pos, Carry … Hard Support,
 *  Easy · Mid · Hard, Radiant · Dire, Ultimate), слова интерфейса — по-русски с большой буквы (Позиция, Линия, Сторона, Состав, Форма, Игроки,
 *  Этот матч, Итог, Подтверждена, Готова, На перезарядке, Через 53 с). Остальное — как v27.
 *  v27 (дирижёр 30.11 по v26: «криво — правила для блоков общие и адекватные; всё с большой буквы; где можно — английские заголовки: Kills, Deaths, Assists, GPM, Pos, Ultimate; сторону Dire — по-другому»):
 *  подписи по-английски, как в игре, с большой буквы; значения меток переносятся на вторую строку, не обрезаются; сторона — плашкой цветом стороны.
 *  ‼️ Английские подписи — термины игры; при переносе — ключи i18n (в EN / ES те же). Остальное — как v26.
 *  v26 (дирижёр 30.11 по v25): ульта — понятными словами («Главная способность · ульта»: готова / на перезарядке);
 *  метки — сеткой ровно пополам (ширина не зависит от текста), широкая метка — на всю строку; отступы в сайдбаре — один шаг 8. Остальное — как v25.
 *  v25 (дирижёр 30.11 по v23: «v23 нравится — готовимся так переносить»): вид меток — ярлыки (v23); оболочка сайдбара — общий SidePanel
 *  (один на матч и турниры); у команды обложка — лого слева, название и сторона справа (в v17–v24 лого наезжало на текст). Остальное — как v23.
 *  v22–v24 (дирижёр 30.11 по v18–v21: «главное должно считываться — решение: форма крупно и какая; „точки под именем — последние 5 серий…“ — лишний текст;
 *  не „что значат метки“, а просто показываем, как у игроков: позиция, светофор, линия; Hard 52% — не „сложная линия“, а направление (Easy · Mid · Hard)»).
 *  Метки — значением, без пояснений (пояснение — подсказкой при наведении), без заголовка «Что значат метки». Три вида (?rzln=):
 *  big (v22) — строки: название слева, значение крупно справа · chips (v23) — ярлыки в ряд: название над значением · tiles (v24) — плитки по две, значение крупно
 *  Фон — как v18 (шапка матча). Остальное — как v18.
 *  v19–v21 (дирижёр 30.11: «v18 очень хорошо — это примерно то, что нужно; не нравится расположение меток — сделай по-разному компоновку,
 *  ближе к iOS или macOS»). Фон — как v18 (шапка матча). Метки «что — значение — пояснение» — тремя видами (?rzln=):
 *  ios (v19) — сгруппированный список как в «Настройках» iOS: плашка-группа, строка «название слева — значение справа», пояснение под ней, разделители с отступом
 *  mac (v20) — инспектор macOS: подписи справа выровнены серым, значения слева, пояснение мелко под значением, без линий
 *  tiles (v21) — плитки по две: значение крупно, название и пояснение под ним (как виджеты iOS)
 *  Остальное — как v18.
 *  v17–v18, задача 180-13 — сайдбар «Разбор» (дирижёр 30.11 по v16): объясняем только этот матч и то, что видно под героем —
 *  убийства, смерти, помощь словами (не «У / С / П»), состояние и золото в минуту; позиция, линия, ульта, возрождение — одинаковыми строками
 *  «что — значение — пояснение»; «Чаще всего играет на TI» убрано; команда и герой — в том же виде (обложка · плашки цифр · строки).
 *  Фон: v17 — как главный блок (#0F0F0F) · v18 (?rzbg=head) — как шапка матча со счётом и «О турнире» (серый, как прилипшая шапка).
 *  Шапка сайдбара — картинка, имя, подпись; крестик и Esc — закрыть; «назад» — при переходе вглубь; внизу — кнопка на страницу.
 *  ‼️ Тексты без i18n — ключи при переносе в ui/. Светофор, ульта, возрождение — пример (как в блоке команд). */
const BG = new URLSearchParams(location.search).get('rzbg') === 'head' ? 'head' : 'main'
const LN = (new URLSearchParams(location.search).get('rzln') || 'top') as 'top' | 'rows' | 'pills'

export type Pick = { kind: 'team' | 'player' | 'hero'; id: string | number }
type Ctx = { stack: Pick[]; open: (p: Pick, deeper?: boolean) => void; back: () => void; close: () => void; state: MatchState; map: number | null }
const RazborCtx = createContext<Ctx | null>(null)
export const useRazbor = () => useContext(RazborCtx)

export function RazborProvider({ state, map, children }: { state: MatchState; map: number | null; children: ReactNode }) {
  const [stack, setStack] = useState<Pick[]>([])
  useEffect(() => setStack([]), [state, map])
  const v: Ctx = { stack, state, map, open: (p, deeper) => setStack((s) => (deeper ? [...s, p] : [p])), back: () => setStack((s) => s.slice(0, -1)), close: () => setStack([]) }
  return <RazborCtx.Provider value={v}>{children}</RazborCtx.Provider>
}

type DbP = { id: string; nick: string; photo?: string; avatar?: string }
type DbH = { id: string; od: number; name: string; img: string }
const X = () => DB() as unknown as { player: (x: string | number) => DbP | null; hero: (x: string | number) => DbH | null }
const ROLE: Record<number, string> = { 1: 'Carry', 2: 'Mid', 3: 'Offlane', 4: 'Soft Support', 5: 'Hard Support' }
const CHECK_WORD: Record<Check, string> = { ok: 'Подтверждена', warn: 'Расхождение', bad: 'По остатку' }
const Go = () => <Icon name="chevron-right" size={14} className="rz-go" />

/* ── общие куски одного вида: обложка · плашка цифр · строки «что — значение — пояснение» */
const Cover = ({ src, kicker, name, onClick, logo }: { src?: string; kicker: string; name: ReactNode; onClick?: () => void; logo?: ReactNode }) => {
  const inner = <>{src && <img src={src} alt="" />}{logo && <span className="rz-cover__logo">{logo}</span>}<span className="rz-cover__tx"><small>{kicker}</small><b>{name}</b></span>{onClick && <Go />}</>
  return onClick ? <button className="rz-cover" onClick={onClick}>{inner}</button> : <div className={'rz-cover' + (logo ? ' rz-cover--logo' : '')}>{inner}</div>
}
const Plate = ({ items }: { items: [ReactNode, string, string?][] }) => (
  <div className="rz-plate" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
    {items.map(([v, label, cls], i) => <div key={i}><b className={'num ' + (cls ?? '')}>{v}</b><small>{label}</small></div>)}
  </div>
)
/** v29–v31: метка — всё в одну строку. what — подпись, val — значение, st — короткий статус цветом, wide — на всю строку (вид top), pill — вид ярлыком (pills) */
type Line = { what: string; val: ReactNode; st?: ReactNode; bar?: [number, string]; tip?: string; wide?: boolean; pill?: ReactNode }
const Lines = ({ items }: { items: Line[] }) => {
  if (LN === 'pills') return <div className="rz-pills">{items.map((l, i) => <span key={i} className="rz-pill" title={l.tip ?? l.what}>{l.pill ?? l.val}</span>)}</div>
  if (LN === 'rows') return <div className="rz-rows">{items.map((l, i) => (
    <div key={i} className="rz-row" title={l.tip}><span className="rz-row__what">{l.what}</span>
      {l.bar && <span className="rz-row__bar"><i style={{ width: l.bar[0] + '%', background: l.bar[1] }} /></span>}
      <span className="rz-row__val">{l.val}{l.st && <span className="rz-row__st">{l.st}</span>}</span></div>))}</div>
  return <div className="rz-top">{items.map((l, i) => (
    <div key={i} className={'rz-tile' + (l.wide ? ' is-wide' : '')} title={l.tip}>
      <span className="rz-tile__what">{l.what}</span>
      <span className="rz-tile__val">{l.val}{l.st && <span className="rz-tile__st">{l.st}</span>}</span>
      {l.bar && <span className="rz-tile__bar"><i style={{ width: l.bar[0] + '%', background: l.bar[1] }} /></span>}
    </div>))}</div>
}
const Dot = ({ c }: { c: Check }) => <i className={'rz-dot is-' + c} />

export function Razbor() {
  const c = useRazbor()!
  const href = useEntityHref()
  const sel = mapOf(c.state, c.map), m = sel.map
  const clock = useMapNow(c.state, null)
  const live = !sel.done && (c.state === 'live' || c.state === 'live12')
  const t = sel.done ? m.duration : live && c.map == null ? clock : sel.t
  const min = t / 60, when = sel.done ? `Map ${sel.n} · Итог` : `Map ${sel.n} · ${mmss(t)}`
  const cur = c.stack[c.stack.length - 1]
  const go = (p: Pick) => c.open(p, true)
  const kdaOf = (steam: number) => kdaAt(m, steam, t, !!sel.done)
  const nwOf = (steam: number) => { const n = NET_WORTH[m.id]?.[steam]?.nw ?? []; const j = Math.min(Math.floor(t / 60), n.length - 1); return j < 0 ? 0 : n[j] }
  const sideOf = (steam: number): Side => (m.players.find((p) => p.steam === steam)?.radiant ? 'radiant' : 'dire')
  /** ульта и возрождение игрока к секунде t — как в блоке команд */
  const statusOf = (steam: number) => {
    const r = m.players.find((p) => p.steam === steam)!, side = sideOf(steam), five = m.players.filter((p) => p.radiant === r.radiant).sort((a, b) => a.pos - b.pos)
    const d = sel.done ? undefined : [...m.deaths].reverse().find((x) => x.hero === r.hero && x.t <= t), resp = d ? Math.ceil(respawnOf(d.t) - (t - d.t)) : 0
    return { resp: resp > 0 ? resp : 0, ult: live && c.map == null && resp <= 0 && five.findIndex((p) => p.steam === steam) === ultIdx(t, side) }
  }
  /** убийства · смерти · помощь словами + состояние и золото в минуту — то, что видно под героем */
  const playerNums = (steam: number) => { const a = kdaOf(steam), nw = nwOf(steam)
    return <>
      <Plate items={[[a.k ?? 0, 'Kills', 'is-up'], [a.d ?? 0, 'Deaths', 'is-dn'], [a.a ?? '—', 'Assists']]} />
      <Plate items={[[k(nw), 'Net Worth'], [Math.round(nw / Math.max(1, min)), 'GPM']]} />
    </> }

  let kind = '', title = '', sub: ReactNode = null, pic: ReactNode = null, body: ReactNode = null, page: [EntityKind, string | number] | null = null, cta = 'Открыть страницу'

  if (cur.kind === 'player') {
    const steam = Number(cur.id), pl = X().player(steam), r = m.players.find((p) => p.steam === steam)!, side = sideOf(steam)
    const team = DB().team(r.radiant ? m.radiant : m.dire), hk = X().hero(r.hero), lane = LANE_TAG[side][r.pos], chk = POS_CHECK[side][r.pos], st = statusOf(steam)
    kind = 'Игрок'; title = pl?.nick ?? '—'; page = ['player', pl?.id ?? steam]; cta = 'Страница игрока'
    pic = pl?.photo || pl?.avatar ? <img className="rz-ph" src={img(pl.photo || pl.avatar)} alt="" /> : <span className="rz-ph" />
    sub = <>{team?.name} · {r.radiant ? 'Radiant' : 'Dire'}</>
    const CW: Record<Check, string> = { ok: 'is-up', warn: 'is-warn', bad: 'is-dn' }
    const laneV = <span className="num" style={{ color: laneColor(lane.pct) }}>{LANE_NAME[lane.line]} {lane.pct}%</span>
    const ultV = st.ult ? <><span className="rz-u">U</span>Готова</> : <span className="rz-dim">На перезарядке</span>
    const lines: Line[] = [
      { what: 'Позиция', wide: true, val: <>{r.pos} · {ROLE[r.pos]}</>, st: <span className={CW[chk]}><Dot c={chk} />{chk === 'ok' ? 'Подтверждена' : CHECK_WORD[chk]}</span>, tip: CHECK_TITLE[chk],
        pill: <><Dot c={chk} />Pos {r.pos} · {ROLE[r.pos]}</> },
      { what: 'Линия', val: laneV, bar: [lane.pct, laneColor(lane.pct)], tip: `Линия ${LANE_NAME[lane.line]} — итог первых 12 минут: ${lane.pct}%`, pill: laneV },
      { what: 'Ultimate', val: ultV, tip: st.ult ? 'Ульта готова — на иконке героя значок «U»' : 'Ульта сейчас недоступна — ждёт перезарядки', pill: st.ult ? <><span className="rz-u">U</span>Ultimate готова</> : <span className="rz-dim">Ultimate на перезарядке</span> },
      ...(st.resp ? [{ what: 'Возрождение', wide: true, val: <span className="num is-dn">Через {st.resp} с</span>, pill: <span className="num is-dn">Возрождение через {st.resp} с</span> }] : []),
    ]
    body = <>
      {hk && <Cover src={img(hk.img)} kicker={`Этот матч · Pos ${r.pos}`} name={hk.name} onClick={() => go({ kind: 'hero', id: hk.id })} />}
      <div className="rz-sec"><h4 className="rz-h">Этот матч · {when}</h4>{playerNums(steam)}</div>
      <Lines items={lines} />
    </>
  } else if (cur.kind === 'team') {
    const od = Number(cur.id), team = DB().team(od), rad = m.radiant === od, side: Side = rad ? 'radiant' : 'dire'
    const roster = m.players.filter((p) => p.radiant === rad).sort((a, b) => a.pos - b.pos), ok = Object.values(POS_CHECK[side]).every((x) => x === 'ok')
    const g = teamGoldAt(m, t), adv = rad ? g.radiant - g.dire : g.dire - g.radiant, sc = scoreAt(m, t), f = FORM[od] ?? '', wins = [...f].filter((x) => x === 'w').length
    kind = 'Команда'; title = team?.name ?? ''; page = ['team', od]; cta = 'Страница команды'
    pic = <TeamLogo team={od} size={40} />
    sub = <>{rad ? 'Radiant' : 'Dire'} · Map {sel.n}</>
    body = <>
      <Cover kicker={`Этот матч · ${rad ? 'Radiant' : 'Dire'}`} name={team?.name} logo={<TeamLogo team={od} size={44} />} />
      <div className="rz-sec"><h4 className="rz-h">Этот матч · {when}</h4>
        <Plate items={[[`${rad ? sc.radiant : sc.dire} : ${rad ? sc.dire : sc.radiant}`, 'Kills'], [(adv >= 0 ? '+' : '−') + k(Math.abs(adv)), 'Gold Adv', adv >= 0 ? 'is-gold' : 'is-dn'], [k(rad ? g.radiant : g.dire), 'Net Worth']]} /></div>
      <Lines items={[
        { what: 'Сторона', val: <span className={'rz-side is-' + side}>{rad ? 'Radiant' : 'Dire'}</span>, tip: rad ? 'Radiant — светлая сторона, база слева внизу' : 'Dire — тёмная сторона, база справа вверху', pill: <span className={'rz-side is-' + side}>{rad ? 'Radiant' : 'Dire'}</span> },
        ...(f ? [{ what: 'Форма', val: <><span className="num">{wins}–{f.length - wins}</span><span className="rz-form">{[...f].map((x, i) => <i key={i} className={x === 'w' ? 'is-w' : 'is-l'} />)}</span></>, tip: `Последние ${f.length} серий`,
          pill: <>Форма <span className="num">{wins}–{f.length - wins}</span><span className="rz-form">{[...f].map((x, i) => <i key={i} className={x === 'w' ? 'is-w' : 'is-l'} />)}</span></> }] : []),
        { what: 'Состав', wide: true, val: <><Dot c={ok ? 'ok' : 'warn'} />{ok ? 'Подтверждён' : 'Не подтверждён'}</>, tip: ok ? 'Все пять позиций совпали: база и лобби' : 'У части игроков расхождение — смотри цвет позиции',
          pill: <><Dot c={ok ? 'ok' : 'warn'} />{ok ? 'Состав подтверждён' : 'Состав не подтверждён'}</> },
      ]} />
      <div className="rz-sec"><h4 className="rz-h">Игроки</h4>
        <div className="rz-list">{roster.map((p) => { const pl = X().player(p.steam), a = kdaOf(p.steam)
          return <button key={p.steam} className="rz-li" onClick={() => go({ kind: 'player', id: p.steam })}><HeroIcon hero={p.hero} look="portrait" w={44} h={25} className="rz-hi" /><span><b>{pl?.nick ?? '—'}</b><small><Dot c={POS_CHECK[side][p.pos]} />Pos {p.pos} · {X().hero(p.hero)?.name}</small></span><em className="num"><i className="is-up">{a.k ?? 0}</i> / <i className="is-dn">{a.d ?? 0}</i> / {a.a ?? '—'}</em><Go /></button> })}</div></div>
    </>
  } else {
    const hk = X().hero(cur.id), on = hk ? m.players.find((p) => p.hero === hk.od) : undefined, pl = on ? X().player(on.steam) : null
    kind = 'Герой'; title = hk?.name ?? ''; page = ['hero', hk?.id ?? cur.id]; cta = 'Страница героя'
    pic = <HeroIcon hero={hk?.id} look="portrait" w={56} h={32} className="rz-hi" />
    sub = on ? <>Этот матч — {pl?.nick}</> : <>Не взят в этом матче</>
    body = <>
      <Cover src={img(hk?.img)} kicker={on ? `Этот матч · Pos ${on.pos}` : 'Не взят в этом матче'} name={hk?.name} />
      {on && <div className="rz-sec"><h4 className="rz-h">{pl?.nick} · {when}</h4>{playerNums(on.steam)}
        <button className="rz-li" onClick={() => go({ kind: 'player', id: on.steam })}><span><b>{pl?.nick}</b><small>Игрок · Pos {on.pos} · {ROLE[on.pos]}</small></span><Go /></button></div>}
    </>
  }
  const to = page ? href(page[0], page[1]) : undefined
  return (
    <SidePanel className={'rz--std rz--ln-' + LN + ' rz--bg-' + BG} label={`${kind}: ${title}`} title={title} sub={sub} pic={pic}
      onBack={c.stack.length > 1 ? c.back : undefined} onClose={c.close} cta={{ href: to, label: cta }} bodyKey={c.stack.length + ':' + String(cur.id)}>
      {body}
    </SidePanel>
  )
}

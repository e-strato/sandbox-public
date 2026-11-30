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
import './razbor.css'

/** Лаба match-adv v19–v21 (дирижёр 30.11: «v18 очень хорошо — это примерно то, что нужно; не нравится расположение меток — сделай по-разному компоновку,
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
const LN = (new URLSearchParams(location.search).get('rzln') || 'ios') as 'ios' | 'mac' | 'tiles'

export type Pick = { kind: 'team' | 'player' | 'hero'; id: string | number }
type Ctx = { stack: Pick[]; open: (p: Pick, deeper?: boolean) => void; back: () => void; close: () => void; state: MatchState; map: number | null }
const RazborCtx = createContext<Ctx | null>(null)
export const useRazbor = () => useContext(RazborCtx)

export function RazborProvider({ state, map, children }: { state: MatchState; map: number | null; children: ReactNode }) {
  const [stack, setStack] = useState<Pick[]>([])
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === 'Escape') setStack([]) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  useEffect(() => setStack([]), [state, map])
  const v: Ctx = { stack, state, map, open: (p, deeper) => setStack((s) => (deeper ? [...s, p] : [p])), back: () => setStack((s) => s.slice(0, -1)), close: () => setStack([]) }
  return <RazborCtx.Provider value={v}>{children}</RazborCtx.Provider>
}

type DbP = { id: string; nick: string; photo?: string; avatar?: string }
type DbH = { id: string; od: number; name: string; img: string }
const X = () => DB() as unknown as { player: (x: string | number) => DbP | null; hero: (x: string | number) => DbH | null }
const ROLE: Record<number, string> = { 1: 'керри', 2: 'мид', 3: 'офлейн', 4: 'поддержка', 5: 'полная поддержка' }
const CHECK_WORD: Record<Check, string> = { ok: 'подтверждена', warn: 'расхождение', bad: 'по остатку' }
const laneWord = (p: number) => (p >= 55 ? 'выиграл линию' : p <= 45 ? 'проиграл линию' : 'линия ровно')
const LANE_FULL = { easy: 'лёгкая', mid: 'центр', hard: 'сложная' } as const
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
type Line = { what: string; val: ReactNode; note?: ReactNode; bar?: [number, string] }
const Lines = ({ items }: { items: Line[] }) => (
  <div className={'rz-lines rz-lines--' + LN}>{items.map((l, i) => (
    <div key={i} className="rz-ln"><span className="rz-ln__what">{l.what}</span><span className="rz-ln__val">{l.val}</span>
      {l.bar && <span className="rz-ln__bar"><i style={{ width: l.bar[0] + '%', background: l.bar[1] }} /></span>}
      {l.note && <small className="rz-ln__note">{l.note}</small>}</div>))}</div>
)
const Dot = ({ c }: { c: Check }) => <i className={'rz-dot is-' + c} />

export function Razbor() {
  const c = useRazbor()!
  const href = useEntityHref()
  const sel = mapOf(c.state, c.map), m = sel.map
  const clock = useMapNow(c.state, null)
  const live = !sel.done && (c.state === 'live' || c.state === 'live12')
  const t = sel.done ? m.duration : live && c.map == null ? clock : sel.t
  const min = t / 60, when = sel.done ? `итог Map ${sel.n}` : `Map ${sel.n} · ${mmss(t)}`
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
      <Plate items={[[a.k ?? 0, 'Убийства', 'is-up'], [a.d ?? 0, 'Смерти', 'is-dn'], [a.a ?? '—', 'Помощь']]} />
      <Plate items={[[k(nw), 'Состояние'], [Math.round(nw / Math.max(1, min)), 'Золото в минуту']]} />
    </> }

  let kind = '', title = '', sub: ReactNode = null, pic: ReactNode = null, body: ReactNode = null, page: [EntityKind, string | number] | null = null, cta = 'Открыть страницу'

  if (cur.kind === 'player') {
    const steam = Number(cur.id), pl = X().player(steam), r = m.players.find((p) => p.steam === steam)!, side = sideOf(steam)
    const team = DB().team(r.radiant ? m.radiant : m.dire), hk = X().hero(r.hero), lane = LANE_TAG[side][r.pos], chk = POS_CHECK[side][r.pos], st = statusOf(steam)
    kind = 'Игрок'; title = pl?.nick ?? '—'; page = ['player', pl?.id ?? steam]; cta = 'Страница игрока'
    pic = pl?.photo || pl?.avatar ? <img className="rz-ph" src={img(pl.photo || pl.avatar)} alt="" /> : <span className="rz-ph" />
    sub = <>{team?.name} · {r.radiant ? 'Radiant' : 'Dire'}</>
    const lines: Line[] = [
      { what: 'Позиция', val: <><Dot c={chk} />{r.pos} · {ROLE[r.pos]}</>, note: <>{CHECK_WORD[chk]} — {CHECK_TITLE[chk].toLowerCase()}</> },
      { what: 'Линия', val: <span className="num" style={{ color: laneColor(lane.pct) }}>{LANE_NAME[lane.line]} {lane.pct}%</span>, bar: [lane.pct, laneColor(lane.pct)], note: <>{LANE_FULL[lane.line]} · {laneWord(lane.pct)} за первые 12 минут</> },
      { what: 'Ультимейт', val: st.ult ? <span className="rz-u">U</span> : '—', note: st.ult ? 'готов — значок «U» в углу иконки' : 'не готов' },
    ]
    if (st.resp) lines.push({ what: 'Погиб', val: <span className="num is-dn">{st.resp} с</span>, note: 'до возрождения — секунды в углу иконки, поверх череп' })
    body = <>
      {hk && <Cover src={img(hk.img)} kicker={`В этом матче · позиция ${r.pos}`} name={hk.name} onClick={() => go({ kind: 'hero', id: hk.id })} />}
      <div className="rz-sec"><h4 className="rz-h">В этом матче · {when}</h4>{playerNums(steam)}</div>
      <div className="rz-sec"><h4 className="rz-h">Что значат метки</h4><Lines items={lines} /></div>
    </>
  } else if (cur.kind === 'team') {
    const od = Number(cur.id), team = DB().team(od), rad = m.radiant === od, side: Side = rad ? 'radiant' : 'dire'
    const roster = m.players.filter((p) => p.radiant === rad).sort((a, b) => a.pos - b.pos), ok = Object.values(POS_CHECK[side]).every((x) => x === 'ok')
    const g = teamGoldAt(m, t), adv = rad ? g.radiant - g.dire : g.dire - g.radiant, sc = scoreAt(m, t), f = FORM[od] ?? '', wins = [...f].filter((x) => x === 'w').length
    kind = 'Команда'; title = team?.name ?? ''; page = ['team', od]; cta = 'Страница команды'
    pic = <TeamLogo team={od} size={40} />
    sub = <>{rad ? 'Radiant' : 'Dire'} · Map {sel.n}</>
    body = <>
      <Cover kicker={`В этом матче · ${rad ? 'Radiant' : 'Dire'}`} name={team?.name} logo={<TeamLogo team={od} size={56} />} />
      <div className="rz-sec"><h4 className="rz-h">В этом матче · {when}</h4>
        <Plate items={[[`${rad ? sc.radiant : sc.dire} : ${rad ? sc.dire : sc.radiant}`, 'Убийства'], [(adv >= 0 ? '+' : '−') + k(Math.abs(adv)), 'Перевес золота', adv >= 0 ? 'is-gold' : 'is-dn'], [k(rad ? g.radiant : g.dire), 'Состояние']]} /></div>
      <div className="rz-sec"><h4 className="rz-h">Что значат метки</h4><Lines items={[
        { what: 'Сторона', val: <span className={rad ? 'is-up' : 'is-dn'}>{rad ? 'Radiant' : 'Dire'}</span>, note: rad ? 'светлая сторона, база слева внизу' : 'тёмная сторона, база справа вверху' },
        { what: 'Состав', val: <><Dot c={ok ? 'ok' : 'warn'} />{ok ? 'подтверждён' : 'не подтверждён'}</>, note: ok ? 'знак ✓ у имени — все пять позиций совпали: база и лобби' : 'знак ? у имени — у части игроков расхождение, смотри цвет позиции' },
        ...(f ? [{ what: 'Форма', val: <span className="rz-form">{[...f].map((x, i) => <i key={i} className={x === 'w' ? 'is-w' : 'is-l'} />)}</span>, note: `точки под именем — последние 5 серий: ${wins} побед, ${5 - wins} поражений` }] : []),
      ]} /></div>
      <div className="rz-sec"><h4 className="rz-h">Игроки</h4>
        <div className="rz-list">{roster.map((p) => { const pl = X().player(p.steam), a = kdaOf(p.steam)
          return <button key={p.steam} className="rz-li" onClick={() => go({ kind: 'player', id: p.steam })}><HeroIcon hero={p.hero} look="portrait" w={44} h={25} className="rz-hi" /><span><b>{pl?.nick ?? '—'}</b><small><Dot c={POS_CHECK[side][p.pos]} />позиция {p.pos} · {X().hero(p.hero)?.name}</small></span><em className="num"><i className="is-up">{a.k ?? 0}</i> / <i className="is-dn">{a.d ?? 0}</i> / {a.a ?? '—'}</em><Go /></button> })}</div></div>
    </>
  } else {
    const hk = X().hero(cur.id), on = hk ? m.players.find((p) => p.hero === hk.od) : undefined, pl = on ? X().player(on.steam) : null
    kind = 'Герой'; title = hk?.name ?? ''; page = ['hero', hk?.id ?? cur.id]; cta = 'Страница героя'
    pic = <HeroIcon hero={hk?.id} look="portrait" w={56} h={32} className="rz-hi" />
    sub = on ? <>в этом матче — {pl?.nick}</> : <>в этом матче не взят</>
    body = <>
      <Cover src={img(hk?.img)} kicker={on ? `В этом матче · позиция ${on.pos}` : 'В этом матче не взят'} name={hk?.name} />
      {on && <div className="rz-sec"><h4 className="rz-h">{pl?.nick} на нём · {when}</h4>{playerNums(on.steam)}
        <button className="rz-li" onClick={() => go({ kind: 'player', id: on.steam })}><span><b>{pl?.nick}</b><small>игрок · позиция {on.pos} · {ROLE[on.pos]}</small></span><Go /></button></div>}
    </>
  }
  const to = page ? href(page[0], page[1]) : undefined
  return (
    <div className={'rz rz--std rz--ln-' + LN + ' rz--bg-' + BG} role="dialog" aria-label={`${kind}: ${title}`}>
      <div className="rz-hd">
        {c.stack.length > 1 && <button className="rz-sq" title="Назад" onClick={c.back}><Icon name="chevron-left" size={16} /></button>}
        {pic}
        <span className="rz-tt"><b>{title}</b><small>{sub}</small></span>
        <button className="rz-sq" title="Закрыть (Esc)" onClick={c.close}><Icon name="close" size={16} /></button>
      </div>
      <div className="rz-bd" key={c.stack.length + ':' + String(cur.id)}>{body}</div>
      <div className="rz-ft">{to ? <a className="rz-open" href={to}>{cta}<Icon name="arrow-right" size={14} /></a> : <span className="rz-open is-off">{cta} — пока нет</span>}</div>
    </div>
  )
}

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { DB, img } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import { HeroIcon } from '@/atoms/HeroIcon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { Position } from '@/atoms/Position'
import { useEntityHref, type EntityKind } from '@/atoms/EntityTag'
import type { MatchState } from '@/match/state'
import { mapOf } from '@/match/data/gold'
import { useMapNow } from '@/match/data/clock'
import { FORM, LANE_TAG, NET_WORTH, kdaAt, scoreAt, teamGoldAt } from '@/match/data/teams'
import { kAbs as k, mmss } from '@/data/format'
import { CHECK_TITLE, LANE_NAME, POS_CHECK, laneColor, respawnOf, ultIdx, type Side } from './MapTeams'
import './razbor.css'

/** Лаба match-adv v16 (дирижёр 30.11: «больше всех зашёл v14 — подумать, как покрасивее; сайдбар не чисто чёрный, а цветом главного блока»):
 *  вид v14 (?rz=short) — красивее: герой этого матча обложкой (арт на всю ширину, имя и позиция поверх), три цифры одной плашкой с разделителями,
 *  линия — ярлык цветом + полоска процента + фраза, его герои — карточками (арт, имя, карт · винрейт). Фон сайдбара — как у главного блока (#0F0F0F).
 *  v13–v15, задача 180-13 — сайдбар «Разбор» проще (дирижёр 30.11 по v12: «не нравится — сделать проще; по сути объясняем, что значат
 *  эти штуки — Easy и всё такое; героев поправить; внизу всегда кнопка перехода — страница игрока у нас есть; покажи несколько вариантов»).
 *  ?rz= explain (v13) — «Что под героем»: каждая метка из блока команд, как она выглядит, и что значит
 *       short (v14)   — коротко: три цифры матча одной строкой, линия словами, его герои иконками
 *       usual (v15)   — против обычного: убийства, смерти, состояние — полоской «сейчас / обычно к этой минуте»
 *  Общее: шапка — фото (лого, портрет), имя, подпись; крестик и Esc — закрыть; внутри — переход дальше и «назад»; внизу — кнопка на страницу.
 *  ‼️ Тексты без i18n — ключи при переносе в ui/. Светофор, ульта, возрождение — пример (как в блоке команд). */
const RZ = (new URLSearchParams(location.search).get('rz') || 'explain') as 'explain' | 'short' | 'usual'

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

/* ── данные базы (window.DB лабы) */
type PS = { player: string; team: string; maps: number; wins: number; k: number; d: number; a: number; heroes: { hero: string; maps: number; wins: number }[] }
type HS = { list: { hero: string; picks: number; pickWins: number; bans: number; pickBan: number }[] }
type DbP = { id: string; nick: string; team?: string; role?: number; photo?: string; avatar?: string; steam?: number }
type DbH = { id: string; od: number; name: string; img: string }
const TOUR = 'ti-2026', AVG = 38
const X = () => DB() as unknown as { playerStats: (t: string) => PS[]; heroStats: (t: string) => HS | null; player: (x: string | number) => DbP | null; hero: (x: string | number) => DbH | null; name: (x: string) => string }
const ps = (id: string) => X().playerStats(TOUR).find((x) => x.player === id)
const fmt = (x: number) => (Math.round(x * 10) / 10).toLocaleString('ru-RU')
const ROLE: Record<number, string> = { 1: 'керри', 2: 'мид', 3: 'офлейн', 4: 'поддержка', 5: 'полная поддержка' }
/** Картинка героя — прямоугольником, как в игре (не сжатой в квадрат) */
const Hero = ({ h, w = 44 }: { h: string | number | null | undefined; w?: number }) => <HeroIcon hero={h} look="portrait" w={w} h={Math.round((w * 9) / 16)} className="rz-hi" />
const Go = () => <Icon name="chevron-right" size={14} className="rz-go" />
const laneWord = (p: number) => (p >= 55 ? 'выиграл линию' : p <= 45 ? 'проиграл линию' : 'линия ровно')

export function Razbor() {
  const c = useRazbor()!
  const href = useEntityHref()
  const sel = mapOf(c.state, c.map), m = sel.map
  const clock = useMapNow(c.state, null)
  const live = !sel.done && (c.state === 'live' || c.state === 'live12')
  const t = sel.done ? m.duration : live && c.map == null ? clock : sel.t
  const min = t / 60
  const cur = c.stack[c.stack.length - 1]
  const go = (p: Pick) => c.open(p, true)
  const kdaOf = (steam: number) => kdaAt(m, steam, t, !!sel.done)
  const nwOf = (steam: number) => { const n = NET_WORTH[m.id]?.[steam]?.nw ?? []; const j = Math.min(Math.floor(t / 60), n.length - 1); return j < 0 ? 0 : n[j] }

  let kind = '', title = '', sub: ReactNode = null, pic: ReactNode = null, body: ReactNode = null, page: [EntityKind, string | number] | null = null, cta = 'Открыть страницу'

  if (cur.kind === 'player') {
    const steam = Number(cur.id), pl = X().player(steam), r = m.players.find((p) => p.steam === steam)
    const side: Side = r?.radiant ? 'radiant' : 'dire', team = r ? DB().team(r.radiant ? m.radiant : m.dire) : null
    const s = ps(pl?.id ?? ''), maps = Math.max(1, s?.maps ?? 1), a = kdaOf(steam), nw = nwOf(steam)
    const hk = r ? X().hero(r.hero) : null, lane = r ? LANE_TAG[side][r.pos] : null, chk = r ? POS_CHECK[side][r.pos] : null
    const five = m.players.filter((p) => p.radiant === r?.radiant).sort((x, y) => x.pos - y.pos), ult = live && c.map == null && five.findIndex((p) => p.steam === steam) === ultIdx(t, side)
    const death = r && !sel.done ? [...m.deaths].reverse().find((d) => d.hero === r.hero && d.t <= t) : undefined, resp = death ? Math.ceil(respawnOf(death.t) - (t - death.t)) : 0
    kind = 'Игрок'; title = pl?.nick ?? '—'; page = ['player', pl?.id ?? steam]; cta = 'Страница игрока'
    pic = pl?.photo || pl?.avatar ? <img className="rz-ph" src={img(pl.photo || pl.avatar)} alt="" /> : <span className="rz-ph" />
    sub = <>{team?.name} · позиция {r?.pos ?? '—'} · {r ? ROLE[r.pos] : ''}</>
    const heroRow = hk && <button className="rz-focus" onClick={() => go({ kind: 'hero', id: hk.id })}><Hero h={hk.id} w={56} /><span><small>В этом матче</small><b>{hk.name}</b></span><Go /></button>
    if (RZ === 'explain') {
      // v13: «Что под героем» — каждая метка, как в блоке команд, и одной строкой, что значит
      const marks: [ReactNode, ReactNode][] = []
      if (chk && r) marks.push([<span className={'rz-mk rz-pos is-' + chk}><Position pos={r.pos} /></span>, <><b>Позиция {r.pos}</b> — {CHECK_TITLE[chk].toLowerCase()}. Цвет цифры: зелёный — подтверждена, жёлтый — расхождение, красный — по остатку</>])
      marks.push([<span className="rz-mk num"><i className="is-up">{a.k ?? 0}</i>/<i className="is-dn">{a.d ?? 0}</i>/{a.a ?? '—'}</span>, <><b>Убийства / смерти / помощь</b> — {sel.done ? 'итог карты' : `к ${mmss(t)} карты`}</>])
      if (lane) marks.push([<span className="rz-mk num" style={{ color: laneColor(lane.pct) }}>{LANE_NAME[lane.line]} {lane.pct}%</span>, <><b>Линия</b> — {lane.line === 'easy' ? 'лёгкая (Easy)' : lane.line === 'mid' ? 'центральная (Mid)' : 'сложная (Hard)'}; {lane.pct}% — итог первых 12 минут: {laneWord(lane.pct)}. Чем зеленее, тем лучше</>])
      marks.push([<span className="rz-mk rz-u">U</span>, <><b>Ультимейт готов</b> — {ult ? 'сейчас готов' : 'сейчас не готов'}. Знак горит в углу иконки, когда ульта есть</>])
      if (resp > 0) marks.push([<span className="rz-mk rz-sk num">{resp}</span>, <><b>Погиб</b> — возродится через {resp} с. Иконка блёклая, поверх череп, в углу — секунды</>])
      body = <>{heroRow}
        <div className="rz-sec"><h4 className="rz-h">Что под героем</h4>
          <div className="rz-marks">{marks.map(([v, d], i) => <div key={i} className="rz-mrow"><span className="rz-mv">{v}</span><p>{d}</p></div>)}</div></div>
        <div className="rz-line"><span>Состояние</span><b className="num">{k(nw)}</b><span>Золото в минуту</span><b className="num">{Math.round(nw / Math.max(1, min))}</b></div>
      </>
    } else if (RZ === 'short') {
      // v16 (был v14 «коротко»): обложка героя · три цифры одной плашкой · линия ярлыком с полоской · его герои карточками
      body = <>
        {hk && <button className="rz-cover" onClick={() => go({ kind: 'hero', id: hk.id })} title={`${hk.name} — разбор героя`}>
          <img src={img(hk.img)} alt="" />
          <span className="rz-cover__tx"><small>В этом матче</small><b>{hk.name}</b></span>
          {r && <span className={'rz-cover__pos num is-' + (chk ?? 'ok')} title={chk ? CHECK_TITLE[chk] : undefined}>{r.pos}</span>}
          <Go />
        </button>}
        <div className="rz-stat3">
          <div><b className="num"><i className="is-up">{a.k ?? 0}</i><span>/</span><i className="is-dn">{a.d ?? 0}</i><span>/</span>{a.a ?? '—'}</b><small>У / С / П</small></div>
          <div><b className="num">{k(nw)}</b><small>Состояние</small></div>
          <div><b className="num">{Math.round(nw / Math.max(1, min))}</b><small>Золото в мин</small></div>
        </div>
        {lane && <div className="rz-lane">
          <div className="rz-lane__hd"><span className="rz-lane__tag num" style={{ color: laneColor(lane.pct), background: `color-mix(in srgb, ${laneColor(lane.pct)} 14%, transparent)` }}>{LANE_NAME[lane.line]} {lane.pct}%</span><span>{laneWord(lane.pct)}</span></div>
          <span className="rz-lane__bar"><i style={{ width: lane.pct + '%', background: laneColor(lane.pct) }} /></span>
          <small>Линия за первые 12 минут</small>
        </div>}
        {chk && chk !== 'ok' && <p className="rz-say"><b className={'rz-pos-t is-' + chk}>Позиция {r?.pos}</b> — {CHECK_TITLE[chk].toLowerCase()}</p>}
        {!!s?.heroes?.length && <div className="rz-sec"><h4 className="rz-h">Чаще всего играет на TI 2026</h4>
          <div className="rz-hcards">{s.heroes.slice(0, 4).map((h) => { const hh = X().hero(h.hero)
            return <button key={h.hero} className="rz-hcard" title={hh?.name} onClick={() => go({ kind: 'hero', id: h.hero })}>
              <img src={img(hh?.img)} alt="" /><b>{hh?.name}</b><small className="num">{h.maps} карт · {Math.round((h.wins / Math.max(1, h.maps)) * 100)}%</small></button> })}</div></div>}
      </>
    } else {
      // v15: против обычного — сейчас и обычно к этой минуте (среднее на TI 2026 за карту × минута / 38), полоской
      const u = { k: ((s?.k ?? 0) / maps) * (min / AVG), d: ((s?.d ?? 0) / maps) * (min / AVG) }
      const bar = (name: string, now: number, usual: number, lowGood?: boolean, show = (v: number) => String(v)) => {
        const mx = Math.max(now, usual, 1), d = now - usual, good = lowGood ? d < -0.6 : d > 0.6, bad = lowGood ? d > 0.6 : d < -0.6
        return <div className="rz-cmpr"><div className="rz-cmph"><span>{name}</span><b className="num">{show(now)}</b><small className="num">обычно {fmt(usual)}</small></div>
          <div className="rz-bar"><i className={good ? 'is-good' : bad ? 'is-bad' : ''} style={{ width: `${(now / mx) * 100}%` }} /><em style={{ left: `${(usual / mx) * 100}%` }} /></div></div>
      }
      body = <>{heroRow}
        <div className="rz-sec"><h4 className="rz-h">К {Math.floor(min)}-й минуте против обычного</h4>
          {bar('Убийства', a.k ?? 0, u.k)}{bar('Смерти', a.d ?? 0, u.d, true)}
        </div>
        <p className="rz-note">Обычно — его среднее за карту на TI 2026, пересчитано на эту минуту. Черта — обычно, полоса — сейчас.</p>
      </>
    }
  } else if (cur.kind === 'team') {
    const od = Number(cur.id), team = DB().team(od), rad = m.radiant === od, side: Side = rad ? 'radiant' : 'dire'
    const roster = m.players.filter((p) => p.radiant === rad).sort((a, b) => a.pos - b.pos), ok = Object.values(POS_CHECK[side]).every((x) => x === 'ok')
    const g = teamGoldAt(m, t), adv = rad ? g.radiant - g.dire : g.dire - g.radiant, sc = scoreAt(m, t), f = FORM[od] ?? ''
    kind = 'Команда'; title = team?.name ?? ''; page = ['team', od]; cta = 'Страница команды'
    pic = <TeamLogo team={od} size={40} />
    sub = <>{rad ? 'Radiant' : 'Dire'} · убийства <b className="num">{rad ? sc.radiant : sc.dire} : {rad ? sc.dire : sc.radiant}</b> · <span className={'num ' + (adv >= 0 ? 'is-up' : 'is-dn')}>{adv >= 0 ? '+' : '−'}{k(Math.abs(adv))}</span></>
    body = <>
      <div className="rz-sec"><h4 className="rz-h">Метки у команды</h4>
        <div className="rz-marks">
          <div className="rz-mrow"><span className="rz-mv"><span className={'rz-mk ' + (rad ? 'is-up' : 'is-dn')}>{rad ? 'Radiant' : 'Dire'}</span></span><p><b>Сторона карты</b> — {rad ? 'светлая, база слева внизу' : 'тёмная, база справа вверху'}</p></div>
          <div className="rz-mrow"><span className="rz-mv"><span className={'rz-mk rz-roster ' + (ok ? 'is-ok' : 'is-no')}>{ok ? <Icon name="check" size={12} /> : '?'}</span></span><p><b>{ok ? 'Состав подтверждён' : 'Состав не подтверждён'}</b> — {ok ? 'все пять позиций совпали: база и лобби' : 'у части игроков расхождение — смотри цвет цифры позиции'}</p></div>
          {f && <div className="rz-mrow"><span className="rz-mv"><span className="rz-form">{[...f].map((x, i) => <i key={i} className={x === 'w' ? 'is-w' : 'is-l'} />)}</span></span><p><b>Форма</b> — последние 5 серий: зелёная точка — победа, красная — поражение</p></div>}
        </div></div>
      <div className="rz-sec"><h4 className="rz-h">Состав</h4>
        <div className="rz-list">{roster.map((p) => { const pl = X().player(p.steam), a = kdaOf(p.steam)
          return <button key={p.steam} className="rz-li" onClick={() => go({ kind: 'player', id: p.steam })}><Hero h={p.hero} /><span><b>{pl?.nick ?? '—'}</b><small>позиция {p.pos} · {X().hero(p.hero)?.name}</small></span><em className="num">{a.k ?? 0}/{a.d ?? 0}/{a.a ?? '—'}</em><Go /></button> })}</div></div>
    </>
  } else {
    const hk = X().hero(cur.id), x = X().heroStats(TOUR)?.list.find((y) => y.hero === hk?.id)
    const on = hk ? m.players.find((p) => p.hero === hk.od) : undefined, a = on ? kdaOf(on.steam) : null
    kind = 'Герой'; title = hk?.name ?? ''; page = ['hero', hk?.id ?? cur.id]; cta = 'Страница героя'
    pic = <Hero h={hk?.id} w={72} />
    sub = on ? <>в этом матче — {X().player(on.steam)?.nick} · <span className="num">{a?.k ?? 0}/{a?.d ?? 0}/{a?.a ?? '—'}</span></> : <>в этом матче не взят</>
    body = <div className="rz-three rz-three--4">
      <div><b className="num">{x?.picks ?? 0}</b><small>пиков</small></div>
      <div><b className="num">{x?.picks ? Math.round((x.pickWins / x.picks) * 100) : 0}%</b><small>побед</small></div>
      <div><b className="num">{x?.bans ?? 0}</b><small>банов</small></div>
      <div><b className="num">{x?.pickBan ?? 0}%</b><small>пик или бан</small></div>
    </div>
  }
  const to = page ? href(page[0], page[1]) : undefined
  return (
    <div className={'rz rz--' + RZ} role="dialog" aria-label={`${kind}: ${title}`}>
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

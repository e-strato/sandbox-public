import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { DB, img } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import { HeroIcon } from '@/atoms/HeroIcon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { useEntityHref, type EntityKind } from '@/atoms/EntityTag'
import type { MatchState } from '@/match/state'
import { mapOf } from '@/match/data/gold'
import { useMapNow } from '@/match/data/clock'
import { NET_WORTH, kdaAt, scoreAt, teamGoldAt } from '@/match/data/teams'
import { kAbs as k, mmss } from '@/data/format'
import './razbor.css'

/** Лаба match-adv v12, задача 180-13 (дирижёр 30.11: «сайдбар надо вернуть в карту — в какой-то версии от него отказались случайно»).
 *  Сайдбар «Разбор» со старой страницы матча (лаба w-sidebar v37 → gs-match-2 v65; DECISIONS 04.11) — на React, для страницы движка:
 *  клик по команде или игроку в блоке команд под графиком — на месте правой колонки открывается сайдбар с одной сущностью
 *  (команда · игрок · герой); внутри — переход дальше (команда → игрок → герой), «назад»; крестик или Esc — колонка возвращается.
 *  Цифры — к текущей секунде карты; «обычно к этой минуте» — оценка: среднее на TI 2026 за карту × (минута / 38), как в старом сайдбаре.
 *  Внизу — «Открыть страницу» (страница команды / игрока / героя движка). ‼️ Тексты без i18n — ключи при переносе в ui/. */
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
type TS = { series?: number[]; maps?: number[]; form?: { vs: string; win: boolean; score: number[] }[] }
type DbP = { id: string; nick: string; team?: string; role?: number; photo?: string; avatar?: string; steam?: number }
type DbH = { id: string; od: number; name: string; img: string }
const TOUR = 'ti-2026', AVG = 38
const X = () => DB() as unknown as { playerStats: (t: string, o?: { team?: string }) => PS[]; heroStats: (t: string) => HS | null; teamStats: (t: string, id: string) => TS | null; players: (o: { team: string }) => DbP[]; player: (x: string | number) => DbP | null; hero: (x: string | number) => DbH | null; name: (x: string) => string }
const ps = (id: string) => X().playerStats(TOUR).find((x) => x.player === id)
const fmt = (x: number) => (Math.round(x * 10) / 10).toLocaleString('ru-RU')
const ROLE: Record<number, string> = { 1: 'керри', 2: 'мид', 3: 'офлейн', 4: 'поддержка', 5: 'полная поддержка' }
const POS_OF = (pos?: number | null) => (pos ? `позиция ${pos} · ${ROLE[pos]}` : 'позиция —')

/** «к этой минуте»: сейчас против обычного — больше / меньше / как обычно */
function Cmp({ now, usual, lowGood }: { now: number; usual: number; lowGood?: boolean }) {
  const d = now - usual, bad = lowGood ? d > 0.6 : d < -0.6, good = lowGood ? d < -0.6 : d > 0.6
  return <span className={'rz-cmp' + (bad ? ' is-bad' : good ? ' is-good' : '')}>{bad || good ? (d > 0 ? 'больше обычного' : 'меньше обычного') : 'как обычно'}</span>
}
const Blk = ({ t, src, children }: { t: string; src?: string; children: ReactNode }) => (
  <section className="rz-b"><div className="rz-bh"><b>{t}</b>{src && <small className="num">{src}</small>}</div>{children}</section>
)
const Row = ({ k: key, children }: { k: string; children: ReactNode }) => <div className="rz-tr"><span>{key}</span><b className="num">{children}</b></div>
const Go = () => <Icon name="chevron-right" size={14} className="rz-go" />

export function Razbor() {
  const c = useRazbor()!
  const href = useEntityHref()
  const sel = mapOf(c.state, c.map), m = sel.map
  const clock = useMapNow(c.state, null)
  const live = !sel.done && (c.state === 'live' || c.state === 'live12')
  const t = sel.done ? m.duration : live && c.map == null ? clock : sel.t
  const min = t / 60, when = `Map ${sel.n} · ${sel.done ? 'итог' : mmss(t)}`
  const cur = c.stack[c.stack.length - 1]
  const go = (p: Pick) => c.open(p, true)
  const row = (steam: number) => m.players.find((p) => p.steam === steam)
  const kdaOf = (steam: number) => kdaAt(m, steam, t, !!sel.done)
  const nwOf = (steam: number) => { const n = NET_WORTH[m.id]?.[steam]?.nw ?? []; const j = Math.min(Math.floor(t / 60), n.length - 1); return j < 0 ? 0 : n[j] }

  let kind = '', title = '', body: ReactNode = null, page: [EntityKind, string | number] | null = null
  if (cur.kind === 'team') {
    const od = Number(cur.id), team = DB().team(od), id = team?.id ?? ''
    const s = X().teamStats(TOUR, id) || {}, rad = m.radiant === od
    const roster = m.players.filter((p) => p.radiant === rad).sort((a, b) => a.pos - b.pos)
    const g = teamGoldAt(m, t), adv = rad ? g.radiant - g.dire : g.dire - g.radiant, sc = scoreAt(m, t)
    const mine = rad ? sc.radiant : sc.dire, their = rad ? sc.dire : sc.radiant
    const per = roster.reduce((n, p) => { const x = ps(X().player(p.steam)?.id ?? ''); return n + (x ? x.k / Math.max(1, x.maps) : 0) }, 0)
    const heroes: Record<string, [number, number]> = {}
    roster.forEach((p) => (ps(X().player(p.steam)?.id ?? '')?.heroes ?? []).forEach((h) => { const q = (heroes[h.hero] ??= [0, 0]); q[0] += h.maps; q[1] += h.wins }))
    const top = Object.entries(heroes).sort((a, b) => b[1][0] - a[1][0]).slice(0, 3)
    kind = 'Команда'; title = team?.name ?? ''; page = ['team', od]
    body = <>
      <div className="rz-id"><TeamLogo team={od} size={40} /><div><b>{team?.name}</b><small className="num">TI 2026 · серии {s.series?.join('–') || '—'} · карты {s.maps?.join('–') || '—'}</small></div></div>
      {!!s.form?.length && <div className="rz-form">{s.form.map((f, i) => <i key={i} className={f.win ? 'is-w' : 'is-l'} title={`${X().name(f.vs)} ${f.score.join(':')}`}>{f.win ? 'В' : 'П'}</i>)}<small>форма · 5 серий</small></div>}
      <Blk t="Сейчас" src={when}>
        <Row k="Убийства">{mine} : {their}</Row>
        <Row k="Перевес по золоту"><i className={adv >= 0 ? 'is-up' : 'is-dn'}>{adv >= 0 ? '+' : '−'}{k(Math.abs(adv))}</i></Row>
      </Blk>
      <Blk t={`К ${Math.floor(min)}-й минуте`}>
        <div className="rz-kv"><span>Убийства</span><b className="num">{mine}</b><small className="num">обычно {fmt((per * min) / AVG)}</small><Cmp now={mine} usual={(per * min) / AVG} /></div>
      </Blk>
      <h4 className="rz-h">Состав</h4>
      <div className="rz-list">{roster.map((p) => { const pl = X().player(p.steam), a = kdaOf(p.steam)
        return <button key={p.steam} className="rz-li" onClick={() => go({ kind: 'player', id: p.steam })}>
          <HeroIcon hero={p.hero} size={28} /><span><b>{pl?.nick ?? '—'}</b><small>{POS_OF(p.pos)} · {X().hero(p.hero)?.name}</small></span><em className="num">{a.k ?? 0}/{a.d ?? 0}</em><Go /></button> })}</div>
      {!!top.length && <><h4 className="rz-h">Герои команды на турнире</h4>
        <div className="rz-grid">{top.map(([h, [n, w]]) => <button key={h} className="rz-hc" onClick={() => go({ kind: 'hero', id: h })}><HeroIcon hero={h} size={32} /><b>{X().hero(h)?.name}</b><small className="num">{n} карт · {Math.round((w / n) * 100)}%</small></button>)}</div></>}
    </>
  } else if (cur.kind === 'player') {
    const steam = Number(cur.id), pl = X().player(steam), r = row(steam), team = r ? DB().team(r.radiant ? m.radiant : m.dire) : null
    const s = ps(pl?.id ?? ''), maps = Math.max(1, s?.maps ?? 1), a = kdaOf(steam), nw = nwOf(steam)
    const u = { k: ((s?.k ?? 0) / maps) * (min / AVG), d: ((s?.d ?? 0) / maps) * (min / AVG) }
    const hk = r ? X().hero(r.hero) : null
    kind = 'Игрок'; title = pl?.nick ?? '—'; page = ['player', pl?.id ?? steam]
    body = <>
      <div className="rz-id">{pl?.photo || pl?.avatar ? <img className="rz-ph" src={img(pl.photo || pl.avatar)} alt="" /> : <span className="rz-ph" />}<div><b>{pl?.nick}</b><small>{team?.name} · {POS_OF(r?.pos)}</small></div></div>
      {hk && <button className="rz-focus" onClick={() => go({ kind: 'hero', id: hk.id })}><HeroIcon hero={hk.od} size={36} /><span><small>В этом матче</small><b>{hk.name}</b></span><em className="num">{a.k ?? 0} / {a.d ?? 0}{a.a != null ? ' / ' + a.a : ''}</em><Go /></button>}
      <Blk t="Сейчас" src={when}>
        <Row k="У / С / П"><i className="is-up">{a.k ?? 0}</i> / <i className="is-dn">{a.d ?? 0}</i> / {a.a ?? '—'}</Row>
        <Row k="Состояние">{k(nw)}</Row>
        <Row k="Золото в минуту">{Math.round(nw / Math.max(1, min))}</Row>
      </Blk>
      <Blk t={`К ${Math.floor(min)}-й минуте`}>
        <div className="rz-kv"><span>Убийства</span><b className="num">{a.k ?? 0}</b><small className="num">обычно {fmt(u.k)}</small><Cmp now={a.k ?? 0} usual={u.k} /></div>
        <div className="rz-kv"><span>Смерти</span><b className="num">{a.d ?? 0}</b><small className="num">обычно {fmt(u.d)}</small><Cmp now={a.d ?? 0} usual={u.d} lowGood /></div>
      </Blk>
      {!!s?.heroes?.length && <><h4 className="rz-h">Его герои на турнире</h4>
        <div className="rz-list">{s.heroes.slice(0, 3).map((h) => <button key={h.hero} className="rz-li" onClick={() => go({ kind: 'hero', id: h.hero })}><HeroIcon hero={h.hero} size={28} /><span><b>{X().hero(h.hero)?.name}</b><small className="num">{h.maps} карт · {h.wins}–{h.maps - h.wins}</small></span><Go /></button>)}</div></>}
    </>
  } else {
    const hk = X().hero(cur.id), x = X().heroStats(TOUR)?.list.find((y) => y.hero === hk?.id)
    const who = X().playerStats(TOUR).map((p) => [p, p.heroes.find((h) => h.hero === hk?.id)] as const).filter((q) => q[1]).sort((a, b) => b[1]!.maps - a[1]!.maps).slice(0, 3)
    const on = hk ? m.players.find((p) => p.hero === hk.od) : undefined, a = on ? kdaOf(on.steam) : null
    kind = 'Герой'; title = hk?.name ?? ''; page = ['hero', hk?.id ?? cur.id]
    body = <>
      <div className="rz-id"><HeroIcon hero={hk?.od} look="portrait" size={40} /><div><b>{hk?.name}</b><small>TI 2026</small></div></div>
      <div className="rz-stats">
        <div><b className="num">{x?.picks ?? 0}</b><small>пиков</small></div>
        <div><b className="num">{x?.picks ? Math.round((x.pickWins / x.picks) * 100) : 0}%</b><small>побед</small></div>
        <div><b className="num">{x?.bans ?? 0}</b><small>банов</small></div>
        <div><b className="num">{x?.pickBan ?? 0}%</b><small>пик или бан</small></div>
      </div>
      {on && a && <Blk t={`${X().player(on.steam)?.nick ?? 'Игрок'} на нём сейчас`} src={when}>
        <Row k="У / С / П"><i className="is-up">{a.k ?? 0}</i> / <i className="is-dn">{a.d ?? 0}</i> / {a.a ?? '—'}</Row>
        <Row k="Состояние">{k(nwOf(on.steam))}</Row>
      </Blk>}
      {!!who.length && <><h4 className="rz-h">Кто играет на турнире</h4>
        <div className="rz-list">{who.map(([p, h]) => { const pl = X().player(p.player)
          return <button key={p.player} className="rz-li" onClick={() => go({ kind: 'player', id: pl?.steam ?? p.player })}>{pl?.photo || pl?.avatar ? <img className="rz-av" src={img(pl.photo || pl.avatar)} alt="" /> : <span className="rz-av" />}<span><b>{pl?.nick ?? p.player}</b><small>{X().name(p.team)}</small></span><em className="num">{h!.wins}–{h!.maps - h!.wins}</em><Go /></button> })}</div></>}
    </>
  }
  const to = page ? href(page[0], page[1]) : undefined
  return (
    <div className="rz" role="dialog" aria-label={`Разбор: ${title}`}>
      <div className="rz-hd">
        {c.stack.length > 1 && <button className="rz-sq" title="Назад" onClick={c.back}><Icon name="chevron-left" size={16} /></button>}
        <span className="rz-tt"><small>{kind}</small><b>{title}</b></span>
        <button className="rz-sq" title="Закрыть (Esc)" onClick={c.close}><Icon name="close" size={16} /></button>
      </div>
      <div className="rz-bd" key={c.stack.length + ':' + String(cur.id)}>{body}</div>
      <div className="rz-ft">{to ? <a className="rz-open" href={to}>Открыть страницу<Icon name="arrow-right" size={14} /></a> : <span className="rz-open is-off">Страницы пока нет</span>}</div>
    </div>
  )
}

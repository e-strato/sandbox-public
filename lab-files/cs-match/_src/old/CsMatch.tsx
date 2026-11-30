/** Лаба cs-match (186-19; созвон 30.11, блок 32): страница матча под CS2 — каркас как у матча Dota, но вместо золота — раунды.
 *  Начальник: «центр — график по раундам, столбчатый, как раскладка по пикам в Доте; экономика — дополнительно; база — скорборд; лог событий снизу — охуенно; карта — если будут данные».
 *  Исследование — живой матч M80 — 100 Thieves на HLTV (27.11, figma-разбор/19-cs-раунды): табло с деньгами, HP и оружием, лента раундов иконками, «Раунд окончен — причина»,
 *  факты между раундами, шанс на карту полосой с овертаймом, карты с пиком и счётом половин. Цвета CS — CT #5D79AE, T #DE9B35 (DECISIONS 18.11).
 *  ?v=1 раунды столбцами · 2 экономика · 3 разница денег · 4 табло в центре. ‼️ Данные — пример (csData.ts). */
import { useState, type ReactNode } from 'react'
import { SiteHeader } from '@/engine/common/SiteHeader'
import { TeamLogo } from '@/atoms/TeamLogo'
import { Segment } from '@/atoms/Segment'
import { Widget } from '@/atoms/Widget'
import { TEAMS, MAPS, VETO, ROUNDS, NOW, MAP_CHANCE, OT_CHANCE, BOARD, LOG, REASON, BUY, k$, type Team, type Side, type Reason, type Round, type Pl } from './csData'
import './CsMatch.css'

const V = +(new URLSearchParams(location.search).get('v') ?? 1)
const SIDE: Record<Side, string> = { ct: 'CT', t: 'T' }
const sideCls = (s: Side) => 'cs-' + s

/** Значок причины раунда (как лента раундов HLTV): все убиты — череп, взрыв — бомба, обезврежена — кусачки, время — часы */
function ReasonIcon({ r, size = 12 }: { r: Reason; size?: number }) {
  const d = {
    elim: 'M12 2a8 8 0 0 0-8 8c0 2.6 1.3 4.9 3.2 6.4V20a1 1 0 0 0 1 1h1.3v-2h1.5v2h2v-2h1.5v2H16a1 1 0 0 0 1-1v-3.6A8 8 0 0 0 12 2Zm-3 11a2 2 0 1 1 0-4 2 2 0 0 1 0 4Zm6 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z',
    bomb: 'M13 3h-2v2.1A7 7 0 1 0 17.9 11H20V9h-2.6A7 7 0 0 0 13 5.1Zm-1 4a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm6-5-1.4 1.4 1.5 1.5 1.4-1.4Z',
    defuse: 'M7 3a4 4 0 0 0-1.6 7.7L9 14.3V20a1 1 0 0 0 2 0v-6.2a1 1 0 0 0-.3-.7L7.4 9.8A2 2 0 1 1 9 7.9l2 2 2-2a2 2 0 1 1 1.6 1.9l-3.3 3.3a1 1 0 0 0-.3.7V20a1 1 0 0 0 2 0v-5.7l3.6-3.6A4 4 0 1 0 12 6.8 4 4 0 0 0 7 3Z',
    time: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v5.4l3.6 2.1-1 1.7L11 13.5V7Z',
  }[r]
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-label={REASON[r]} role="img"><path d={d} /></svg>
}

/* ——— центр: график по раундам ——— */
const N = 24, W = 720, H = 260, MID = H / 2, SLOT = W / N
const x = (n: number) => (n - 1) * SLOT + SLOT / 2
function Axis({ children, h = H }: { children: ReactNode; h?: number }) {
  return (
    <svg className="cs-chart" viewBox={`0 0 ${W} ${h + 22}`} role="img" aria-label="Раунды карты">
      {/* смена сторон после 12-го */}
      <line x1={12 * SLOT} x2={12 * SLOT} y1={0} y2={h} className="cs-chart__half" />
      <text x={12 * SLOT + 6} y={12} className="cs-chart__note">Смена сторон</text>
      <line x1={0} x2={W} y1={h / 2} y2={h / 2} className="cs-chart__zero" />
      {/* текущий раунд */}
      <rect x={(NOW.round - 1) * SLOT + 2} y={0} width={SLOT - 4} height={h} rx={4} className="cs-chart__now" />
      {children}
      {Array.from({ length: N }, (_, i) => i + 1).map((n) => (n === 1 || n % 3 === 0 || n === 13 || n === NOW.round) &&
        <text key={n} x={x(n)} y={h + 16} className={'cs-chart__tick' + (n === NOW.round ? ' is-now' : '')} textAnchor="middle">{n}</text>)}
    </svg>)
}
/** v1 — раунды столбцами: вверх — раунд FaZe, вниз — The MongolZ; высота — сколько живых у победителя; цвет — сторона победителя; на конце — как выигран */
function RoundsBars() {
  const unit = (MID - 30) / 5
  return (
    <Axis>
      {ROUNDS.map((r) => { const up = r.win === 'a', h = 10 + r.alive * unit, s = r.side[r.win]
        return (
          <g key={r.n} className={sideCls(s)}>
            <title>{`Раунд ${r.n} · ${TEAMS[r.win].tag} (${SIDE[s]}) · ${REASON[r.reason]} · живых ${r.alive}`}</title>
            <rect x={x(r.n) - 10} y={up ? MID - h : MID} width={20} height={h} rx={4} className="cs-bar" />
            <foreignObject x={x(r.n) - 8} y={up ? MID - h - 20 : MID + h + 4} width={16} height={16}><span className="cs-ico"><ReasonIcon r={r.reason} /></span></foreignObject>
          </g>)
      })}
    </Axis>)
}
/** v2 — экономика: на раунд два столбца — снаряжение FaZe вверх, The MongolZ вниз; цвет — сторона; проигравший раунд — бледнее; под нулём — тип закупки */
function Economy() {
  const max = 30000, sc = (v: number) => (v / max) * (MID - 14)
  return (
    <Axis>
      {ROUNDS.map((r) => (['a', 'b'] as Team[]).map((t) => { const h = sc(r.equip[t]), up = t === 'a', won = r.win === t
        return (
          <g key={r.n + t} className={sideCls(r.side[t]) + (won ? '' : ' is-lost')}>
            <title>{`Раунд ${r.n} · ${TEAMS[t].tag} (${SIDE[r.side[t]]}) · снаряжение ${k$(r.equip[t])} · ${BUY[r.buy[t]]}${won ? ' · выиграли — ' + REASON[r.reason] : ''}`}</title>
            <rect x={x(r.n) - 10} y={up ? MID - h : MID} width={20} height={h} rx={3} className="cs-bar" />
            {won && <foreignObject x={x(r.n) - 8} y={up ? MID - h - 19 : MID + h + 3} width={16} height={16}><span className="cs-ico"><ReasonIcon r={r.reason} /></span></foreignObject>}
          </g>)
      }))}
      <text x={6} y={14} className="cs-chart__note">{TEAMS.a.tag} · снаряжение</text>
      <text x={6} y={H - 6} className="cs-chart__note">{TEAMS.b.tag} · снаряжение</text>
    </Axis>)
}
/** v3 — разница денег (как перевес золота в Доте): столбец — у кого снаряжение дороже и на сколько; ниже — лента раундов иконками, как у HLTV */
function MoneyDiff() {
  const max = 22000, sc = (v: number) => (Math.min(Math.abs(v), max) / max) * (MID - 12)
  return (
    <>
      <Axis h={180}>
        {ROUNDS.map((r) => { const d = r.equip.a - r.equip.b, rich: Team = d >= 0 ? 'a' : 'b', h = Math.max(3, sc(d) * 180 / H), mid = 90
          return (
            <g key={r.n} className={sideCls(r.side[rich])}>
              <title>{`Раунд ${r.n} · дороже у ${TEAMS[rich].tag} на ${k$(Math.abs(d))} · выиграли ${TEAMS[r.win].tag}`}</title>
              <rect x={x(r.n) - 10} y={d >= 0 ? mid - h : mid} width={20} height={h} rx={3} className="cs-bar" />
            </g>)
        })}
        <text x={6} y={14} className="cs-chart__note">Дороже у {TEAMS.a.tag}</text>
        <text x={6} y={174} className="cs-chart__note">Дороже у {TEAMS.b.tag}</text>
      </Axis>
      <RoundStrip />
    </>)
}
/** Лента раундов: две строки (FaZe, The MongolZ), иконка — в строке победителя, цветом его стороны */
function RoundStrip() {
  return (
    <div className="cs-strip" role="img" aria-label="Кто выиграл раунды">
      {(['a', 'b'] as Team[]).map((t) => (
        <div key={t} className="cs-strip__row">
          <span className="cs-strip__team"><TeamLogo team={TEAMS[t].id} size={16} />{TEAMS[t].tag}</span>
          {Array.from({ length: N }, (_, i) => { const r: Round | undefined = ROUNDS[i]
            return <span key={i} className={'cs-strip__c' + (i === 12 ? ' is-half' : '') + (i + 1 === NOW.round ? ' is-now' : '')}>
              {r && r.win === t && <span className={'cs-ico ' + sideCls(r.side[t])} title={`Раунд ${r.n} · ${REASON[r.reason]}`}><ReasonIcon r={r.reason} size={13} /></span>}</span> })}
        </div>))}
    </div>)
}

/* ——— табло ——— */
function Board({ big }: { big?: boolean }) {
  const team = (t: Team) => { const s = NOW.side[t], rows = BOARD.filter((p) => p.team === t)
    return (
      <div className={'cs-board__team ' + sideCls(s)}>
        <div className="cs-board__hd">
          <span className="cs-board__name"><TeamLogo team={TEAMS[t].id} size={18} />{TEAMS[t].name}<i className="cs-side">{SIDE[s]}</i></span>
          <span>HP</span><span>Оружие</span><span>$</span><span>K</span><span>A</span><span>D</span><span className="cs-col-adr">ADR</span><span className="cs-col-kast">KAST</span>
        </div>
        {rows.map((p: Pl) => (
          <div key={p.nick} className={'cs-board__row' + (p.hp === 0 ? ' is-dead' : '')}>
            <span className="cs-board__nick">{p.nick}</span>
            <span className="cs-hp"><i style={{ width: p.hp + '%' }} className={p.hp && p.hp < 30 ? 'is-low' : ''} /><b className="num">{p.hp || '—'}</b></span>
            <span className="cs-board__w">{p.hp ? p.weapon : '—'}{p.hp > 0 && p.armor && <small> + броня</small>}</span>
            <span className="num">${p.money.toLocaleString('ru-RU')}</span>
            <span className="num">{p.k}</span><span className="num">{p.a}</span><span className="num">{p.d}</span>
            <span className="num cs-col-adr">{p.adr}</span><span className="num cs-col-kast">{p.kast} %</span>
          </div>))}
      </div>)
  }
  return <div className={'cs-board' + (big ? ' cs-board--big' : '')}>{team(NOW.side.a === 'ct' ? 'a' : 'b')}{big && <RoundStrip />}{team(NOW.side.a === 'ct' ? 'b' : 'a')}</div>
}

/* ——— лог ——— */
function GameLog() {
  const nick = (n: string, t: Team) => <b className={sideCls(NOW.side[t])}>{n}</b>
  return (
    <div className="cs-log">
      {LOG.map((e, i) => e.kind === 'kill'
        ? <div key={i} className="cs-log__kill">{nick(e.killer, e.kt)}<span className="cs-log__w">{e.weapon}{e.hs && ' · в голову'}{e.smoke && ' · через дым'}</span>{nick(e.victim, e.vt)}</div>
        : e.kind === 'round'
          ? <div key={i} className={'cs-log__round ' + sideCls(e.n <= 12 ? (e.win === 'a' ? 'ct' : 't') : (e.win === 'a' ? 't' : 'ct'))}><ReasonIcon r={e.reason} size={14} />Раунд {e.n} — {TEAMS[e.win].tag} · {REASON[e.reason]}<b className="num">{e.score[0]}:{e.score[1]}</b></div>
          : e.kind === 'fact' ? <div key={i} className="cs-log__fact">{e.text}</div>
          : <div key={i} className="cs-log__start">Раунд {e.n} начался</div>)}
    </div>)
}

/* ——— правая колонка ——— */
function MapChance() {
  const a = MAP_CHANCE[MAP_CHANCE.length - 1], b = 100 - a - OT_CHANCE
  const pts = MAP_CHANCE.map((v, i) => `${(i / (MAP_CHANCE.length - 1)) * 300},${60 - (v / 100) * 60}`).join(' ')
  return (
    <Widget title="Шанс на карту" icon="wd-percent" tone="blue" fluid>
      <div className="cs-chance">
        <div className="cs-chance__nums"><span className={sideCls(NOW.side.a)}><TeamLogo team={TEAMS.a.id} size={18} /><b className="num">{a} %</b></span><span className="cs-chance__ot">Овертайм <b className="num">{OT_CHANCE} %</b></span><span className={sideCls(NOW.side.b)}><b className="num">{b} %</b><TeamLogo team={TEAMS.b.id} size={18} /></span></div>
        <div className="cs-chance__bar"><i className={sideCls(NOW.side.a)} style={{ width: a + '%' }} /><i className="cs-chance__otbar" style={{ width: OT_CHANCE + '%' }} /><i className={sideCls(NOW.side.b)} style={{ width: b + '%' }} /></div>
        <svg viewBox="0 0 300 60" className="cs-chance__line" aria-hidden="true"><line x1="0" x2="300" y1="30" y2="30" /><polyline points={pts} /></svg>
        <p className="cs-chance__why">Растёт у FaZe: The MongolZ проиграли 16-й и сейчас на эко</p>
      </div>
    </Widget>)
}
function MapsList() {
  const [veto, setVeto] = useState(false)
  return (
    <Widget title="Карты" icon="map" tone="sand" fluid>
      <div className="cs-maps">
        {MAPS.map((m) => (
          <div key={m.n} className={'cs-maps__m is-' + m.state}>
            <span className="cs-maps__name">{m.name}<small>{m.pick === 'decider' ? 'Решающая' : 'Пик ' + TEAMS[m.pick].tag}</small></span>
            {m.score ? <b className="num">{m.score[0]}:{m.score[1]}{m.halves && <small> ({m.halves.join('; ')})</small>}</b> : <small>Впереди</small>}
            {m.state === 'live' && <i className="cs-live">Идёт</i>}
          </div>))}
        <button type="button" className="cs-maps__veto" onClick={() => setVeto(!veto)}>{veto ? 'Скрыть вето' : 'Вето'}</button>
        {veto && <ol className="cs-maps__vlist">{VETO.map((v) => <li key={v}>{v}</li>)}</ol>}
      </div>
    </Widget>)
}

/* ——— страница ——— */
export function CsMatch() {
  const [tab, setTab] = useState(2)
  const live = MAPS[1]
  const center = V === 1 ? <RoundsBars /> : V === 2 ? <Economy /> : V === 3 ? <MoneyDiff /> : null
  return (
    <div className="cs-page">
      <SiteHeader active="matches" />
      <main className="cs-wrap">
        <div className="cs-main">
          <section className="cs-head">
            <span className="cs-head__t"><TeamLogo team={TEAMS.a.id} size={40} /><b>{TEAMS.a.name}</b></span>
            <span className="cs-head__mid"><b className="num">1 : 0</b><small><i className="cs-live">Идёт</i> Bo3 · {live.name}</small></span>
            <span className="cs-head__t is-b"><b>{TEAMS.b.name}</b><TeamLogo team={TEAMS.b.id} size={40} /></span>
          </section>
          <section className="cs-map">
            <div className="cs-map__top">
              <Segment value={tab} onChange={setTab} width={112} aria-label="Карты серии" options={[{ value: 0, label: 'О серии' }, ...MAPS.map((m) => ({ value: m.n, label: m.name, disabled: m.state === 'next', tip: m.state === 'next' ? 'Будет доступна, когда начнётся' : undefined }))]} />
            </div>
            {/* счёт карты: стороны сейчас (с 13-го FaZe за T), раунд, время */}
            <div className="cs-score">
              <span className={'cs-score__t ' + sideCls(NOW.side.a)}><i className="cs-side">{SIDE[NOW.side.a]}</i>{TEAMS.a.tag}<b className="num">{live.score![0]}</b></span>
              <span className="cs-score__mid"><b className="num">{NOW.clock}</b><small>Раунд {NOW.round} · {live.name}</small></span>
              <span className={'cs-score__t is-b ' + sideCls(NOW.side.b)}><b className="num">{live.score![1]}</b>{TEAMS.b.tag}<i className="cs-side">{SIDE[NOW.side.b]}</i></span>
            </div>
            {center
              ? <div className="cs-map__row"><div className="cs-map__chart">{center}{V === 1 && <Legend />}</div><aside className="cs-map__log"><h3>Лог</h3><GameLog /></aside></div>
              : <div className="cs-map__row"><div className="cs-map__chart"><Board big /></div><aside className="cs-map__log"><h3>Лог</h3><GameLog /></aside></div>}
            {center && <Board />}
          </section>
        </div>
        <aside className="cs-side-col"><MapChance /><MapsList /></aside>
      </main>
    </div>)
}
function Legend() {
  return <div className="cs-legend">{(['elim', 'bomb', 'defuse', 'time'] as Reason[]).map((r) => <span key={r}><ReasonIcon r={r} />{REASON[r]}</span>)}<span><i className="cs-dot cs-ct" />CT</span><span><i className="cs-dot cs-t" />T</span><span className="cs-legend__h">Высота — сколько живых у победителя</span></div>
}

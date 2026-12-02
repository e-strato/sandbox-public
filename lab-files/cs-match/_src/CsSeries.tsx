/** Лаба cs-series (дирижёр 02.12: «собирай лабу — что рассказываем о серии в CS»): вкладка «О серии» концепта «Матч Counter-Strike» вместо дотовской SeriesStats.
 *  Каркас и детали — как у Доты (sst: заголовки 22, карточки, середина StatCompare), содержание — CS: вето карт, счёт по картам и половинам, игроки (рейтинг, K–D, ADR, KAST),
 *  команды (форма, пул карт, пистолетки, стороны), личные встречи. Варианты — ?sv=a…d. ‼️ Все цифры — пример. */
import { useState, type ReactNode } from 'react'
import { SeriesStats as DotaSeries, type SeriesStatsProps } from '@/engine/match/SeriesStats/v2/SeriesStats'
import { V } from './CsGraph'
import { SeriesPreview } from '@/engine/match/SeriesPreview'
import { Segment } from '@/atoms/Segment'
import { TeamLogo } from '@/atoms/TeamLogo'
import { StatCompare, type CompareRow } from '@/engine/common/StatCompare'
import '@/engine/match/SeriesStats/v1/SeriesStats.css'
import '@/engine/match/SeriesStats/v2/SeriesStats.css'
import { PLAYERS, STATS, TEAMS, ROUNDS, ROUNDS_BY_MAP, type Team } from './csRound'
import { TEAM_OD, Photo } from './CsGraph'

const SV = new URLSearchParams(location.search).get('sv') ?? 'a'

/* ——— данные серии (пример) ——— */
type Veto = { map: string; act: 'ban' | 'pick' | 'left'; by?: Team }
const VETO: Veto[] = [
  { map: 'Nuke', act: 'ban', by: 'a' }, { map: 'Ancient', act: 'ban', by: 'b' }, { map: 'Mirage', act: 'pick', by: 'a' }, { map: 'Inferno', act: 'pick', by: 'b' },
  { map: 'Anubis', act: 'ban', by: 'a' }, { map: 'Train', act: 'ban', by: 'b' }, { map: 'Dust2', act: 'left' },
]
type MapRes = { n: number; map: string; pick?: Team; score: [number, number]; half1: [number, number]; half2: [number, number]; live?: boolean; side1: Team /* кто начал за CT */ }
const r2 = ROUNDS_BY_MAP[2], last2 = r2[r2.length - 1].score, h2 = r2[11].score
const live = ROUNDS[ROUNDS.length - 1].score, h3 = ROUNDS[11].score
const MAPS: MapRes[] = [
  { n: 1, map: 'Mirage', pick: 'a', score: [13, 9], half1: [8, 4], half2: [5, 5], side1: 'a' },
  { n: 2, map: 'Inferno', pick: 'b', score: last2, half1: h2, half2: [last2[0] - h2[0], last2[1] - h2[1]], side1: 'a' },
  { n: 3, map: 'Dust2', score: live, half1: h3, half2: [live[0] - h3[0], live[1] - h3[1]], live: true, side1: 'a' },
]
/** пул карт: сыграно за 3 месяца и % побед */
const POOL: Record<Team, Record<string, [number, number]>> = {
  a: { Mirage: [14, 71], Inferno: [11, 55], Dust2: [9, 67], Nuke: [3, 33], Ancient: [8, 50], Anubis: [6, 50], Train: [5, 60] },
  b: { Mirage: [12, 58], Inferno: [13, 69], Dust2: [10, 60], Nuke: [9, 56], Ancient: [2, 0], Anubis: [7, 57], Train: [4, 25] },
}
const FORM: Record<Team, boolean[]> = { a: [true, true, false, true, true], b: [true, false, true, true, false] }
const H2H: { date: string; ev: string; score: [number, number]; maps: string }[] = [
  { date: '14.10', ev: 'IEM Sydney', score: [2, 1], maps: 'Mirage 13:7 · Inferno 9:13 · Dust2 13:11' },
  { date: '22.09', ev: 'BLAST Fall', score: [0, 2], maps: 'Inferno 10:13 · Anubis 8:13' },
  { date: '30.08', ev: 'ESL Pro League', score: [2, 0], maps: 'Mirage 13:10 · Ancient 13:6' },
  { date: '11.07', ev: 'Esports World Cup', score: [1, 2], maps: 'Dust2 13:9 · Inferno 11:13 · Nuke 7:13' },
]
const TEAMSTAT: Record<Team, { pistol: number; ct: number; t: number; fk: number; clutch: number; eco: number; rating: number }> = {
  a: { pistol: 61, ct: 54, t: 49, fk: 53, clutch: 14, eco: 18, rating: 1.08 },
  b: { pistol: 52, ct: 56, t: 47, fk: 49, clutch: 11, eco: 22, rating: 1.03 },
}
const rating = (n: string) => { const s = STATS[n], R = 16, kpr = s.k / R, dpr = s.d / R, apr = s.a / R; return 0.0073 * s.kast + 0.3591 * kpr - 0.5329 * dpr + 0.2372 * (2.13 * kpr + 0.42 * apr - 0.41) + 0.0032 * s.adr + 0.1587 }
const byTeam = (x: Team) => PLAYERS.filter((p) => p.team === x).sort((a, b) => rating(b.nick) - rating(a.nick))
const pc = (v: number) => v + '%', f2 = (v: number) => v.toFixed(2)
const won = (m: MapRes): Team | null => (m.live ? null : m.score[0] > m.score[1] ? 'a' : 'b')
const seriesScore = MAPS.reduce<[number, number]>((s, m) => { const w = won(m); return w ? (w === 'a' ? [s[0] + 1, s[1]] : [s[0], s[1] + 1]) : s }, [0, 0])

/* ——— блоки ——— */
const H3 = ({ children, end }: { children: string; end?: ReactNode }) => <div className="sst__h3"><h3>{children}</h3>{end}</div>
const Logo = ({ x, s = 18 }: { x: Team; s?: number }) => <TeamLogo team={TEAM_OD[x]} size={s} />

/** Превью серии для CS — тот же блок, что у Доты (SeriesPreview: ✦, текст, плашки, лого в углу), факты — CS (v64: у Доты там «серии на TI» и чужие команды) */
function CsPreview() {
  const chips: [string, string][] = [['2:2', 'Личные встречи'], ['4/5', 'Серий на IEM · FaZe'], ['3/5', 'Серий на IEM · MongolZ'], [`${seriesScore[0]}:${seriesScore[1]}`, 'Сейчас в серии']]
  return (
    <section className="sprv">
      <div className="sprv__logos" aria-hidden><TeamLogo team={TEAM_OD.a} size={190} alt="" /><TeamLogo team={TEAM_OD.b} size={190} alt="" /></div>
      <div className="sprv__hd"><span className="sprv__ic" aria-hidden>✦</span><h3>Превью серии</h3></div>
      <p>FaZe Clan и The MongolZ встречались 4 раза за полгода — 2:2. На IEM Cologne FaZe Clan взяли 4 серии из 5, The MongolZ — 3 из 5. В этой серии каждый взял свой пик, решает Dust2.</p>
      <div className="sprv__chips">{chips.map(([v, l]) => <span key={l}><b className="num">{v}</b>{l}</span>)}</div>
    </section>)
}
function Preview() {
  return (
    <div className="css-prv">
      <p><b>FaZe</b> и <b>MongolZ</b> встречались 4 раза за полгода — 2:2. В этой серии FaZe взяли свой Mirage, MongolZ — свой Inferno, решает Dust2: FaZe ведут 9:7.</p>
      <span className="css-chips"><span>Серия <b className="num">{seriesScore[0]}:{seriesScore[1]}</b></span><span>Bo3 · полуфинал верхней сетки</span><span>Личные встречи <b className="num">2:2</b></span><span>Dust2: FaZe <b>67%</b> · MongolZ <b>60%</b></span></span>
    </div>)
}

function VetoStrip({ big }: { big?: boolean }) {
  return (
    <div className={'css-veto' + (big ? ' is-big' : '')}>
      {VETO.map((v, i) => { const m = MAPS.find((q) => q.map === v.map)
        return (
          <div key={v.map} className={'css-veto__c is-' + v.act + (m?.live ? ' is-live' : '')}>
            <small className="num">{i + 1}</small>
            <b>{v.map}</b>
            <span className="css-veto__who">{v.by ? <><Logo x={v.by} s={14} />{v.act === 'ban' ? 'бан' : 'пик'}</> : 'десайдер'}</span>
            {m && <em className="num">{m.live ? <><i className="css-dot" />{m.score[0]}:{m.score[1]}</> : `${m.score[0]}:${m.score[1]}`}</em>}
          </div>)
      })}
    </div>)
}

function MapsList() {
  return (
    <div className="css-maps">
      {MAPS.map((m) => { const w = won(m)
        return (
          <div key={m.n} className={'sst__card css-map' + (m.live ? ' is-live' : '')} >
            <div className="css-map__hd"><small>Map {m.n}</small><b>{m.map}</b><span className="css-map__pk">{m.pick ? <>пик <Logo x={m.pick} s={14} /></> : 'десайдер'}</span>{m.live && <span className="css-live"><i className="css-dot" />идёт</span>}</div>
            <div className="css-map__sc">
              <span className={w === 'b' ? 'is-lose' : ''}><Logo x="a" s={22} /><b className="num">{m.score[0]}</b></span>
              <i>:</i>
              <span className={w === 'a' ? 'is-lose' : ''}><b className="num">{m.score[1]}</b><Logo x="b" s={22} /></span>
            </div>
            <div className="css-map__halves num"><span>1-я половина <b>{m.half1[0]}:{m.half1[1]}</b></span><span>2-я <b>{m.half2[0]}:{m.half2[1]}</b></span></div>
          </div>)
      })}
    </div>)
}

function PlayersPair() {
  const [pos, setPos] = useState(0)
  const A = byTeam('a'), B = byTeam('b'), a = A[pos], b = B[pos], sa = STATS[a.nick], sb = STATS[b.nick]
  const rows: CompareRow[] = [
    { label: 'Рейтинг', a: +rating(a.nick).toFixed(2), b: +rating(b.nick).toFixed(2), format: f2 }, { label: 'Убийства', a: sa.k, b: sb.k }, { label: 'Смерти', a: sa.d, b: sb.d, low: true },
    { label: 'ADR', a: Math.round(sa.adr), b: Math.round(sb.adr) }, { label: 'KAST', a: Math.round(sa.kast), b: Math.round(sb.kast), format: pc },
    { label: 'В голову', a: Math.round(sa.hs / sa.k * 100), b: Math.round(sb.hs / sb.k * 100), format: pc }, { label: 'Мультикиллы', a: sa.multi, b: sb.multi }, { label: 'Клатчи', a: sa.clutch, b: sb.clutch },
  ]
  const col = (ps: typeof A, x: Team) => (
    <div className="sst__card">
      <div className="sst__hd"><span className="css-tm"><Logo x={x} /><b>{TEAMS[x].name}</b></span></div>
      {ps.map((p, i) => (
        <div key={p.nick} className={'sst__row css-prow' + (i === pos ? ' is-on' : '')} onClick={() => setPos(i)}>
          <span className="css-p"><Photo nick={p.nick} size={28} radius={8} /><b>{p.nick}</b></span>
          <span className="num css-kd">{STATS[p.nick].k}–{STATS[p.nick].d}</span>
          <span className={'num css-rt ' + (rating(p.nick) >= 1.1 ? 'is-up' : rating(p.nick) < 0.9 ? 'is-dn' : '')}>{rating(p.nick).toFixed(2)}</span>
        </div>))}
    </div>)
  return (
    <div className="sst__grid">
      {col(A, 'a')}
      <div className="sst__card sst__mid"><StatCompare rows={rows} head={<><span className="sst__vs"><b>{a.nick}</b><small>{TEAMS.a.name}</small></span><em>№{pos + 1} по рейтингу</em><span className="sst__vs is-b"><b>{b.nick}</b><small>{TEAMS.b.name}</small></span></>} /></div>
      {col(B, 'b')}
    </div>)
}

/** лучшие игроки команды за месяц (пример): карт, рейтинг, K/D — как «лучшие герои» у Доты */
const month = (nick: string) => { const s = STATS[nick], r = rating(nick); return { maps: 9 + (s.k % 6), rt: +(r * 0.97 + (s.a % 3) * 0.02).toFixed(2), kd: +(s.k / Math.max(1, s.d) * 0.95).toFixed(2) } }
function TeamsBlock({ pool = true, best = false }: { pool?: boolean; best?: boolean }) {
  const x = TEAMSTAT.a, y = TEAMSTAT.b
  const rows: CompareRow[] = [
    { label: 'Рейтинг команды', a: x.rating, b: y.rating, format: f2 }, { label: 'Пистолетные раунды', a: x.pistol, b: y.pistol, format: pc },
    { label: 'Раунды за CT', a: x.ct, b: y.ct, format: pc }, { label: 'Раунды за T', a: x.t, b: y.t, format: pc },
    { label: 'Первое убийство', a: x.fk, b: y.fk, format: pc }, { label: 'Клатчи', a: x.clutch, b: y.clutch, format: pc }, { label: 'Победы на эко', a: x.eco, b: y.eco, format: pc },
  ]
  const card = (t: Team) => (
    <div className="sst__card">
      <div className="sst__hd"><span className="css-tm"><Logo x={t} /><b>{TEAMS[t].name}</b></span><span className="c3__form sst__form">{FORM[t].map((w, i) => <i key={i} className={'c3__dot c3__dot--' + (w ? 'w' : 'l')} />)}</span></div>
      {best && <><div className="sst__cap css-best__cap"><small>Лучшие за месяц</small><small>Карт</small><small>K/D</small><small>Рейтинг</small></div>
        {[...byTeam(t)].sort((p, q) => month(q.nick).rt - month(p.nick).rt).map((p) => { const m = month(p.nick)
          return <div key={p.nick} className="sst__hero css-best"><span className="css-p"><Photo nick={p.nick} size={24} radius={7} /><b>{p.nick}</b></span><b className="num">{m.maps}</b><b className="num">{m.kd.toFixed(2)}</b><span className={'num css-rt ' + (m.rt >= 1.1 ? 'is-up' : m.rt < 0.9 ? 'is-dn' : '')}>{m.rt.toFixed(2)}</span></div> })}</>}
      {pool && <><div className="sst__cap"><small>Пул карт · 3 месяца</small><small>Карт</small><small>Побед</small></div>
        {Object.entries(POOL[t]).sort((p, q) => q[1][0] - p[1][0]).map(([m, [n, w]]) => { const v = VETO.find((q) => q.map === m)
          return <div key={m} className={'sst__hero css-pool' + (v?.act === 'ban' ? ' is-ban' : '')}><span>{m}{v && <small className={'css-tag is-' + v.act}>{v.act === 'ban' ? (v.by === t ? 'бан' : 'бан соп.') : v.act === 'pick' ? (v.by === t ? 'пик' : 'пик соп.') : 'десайдер'}</small>}</span><b className="num">{n}</b><b className={'num ' + (w >= 60 ? 'is-up' : w < 45 ? 'is-dn' : '')}>{w}%</b></div> })}</>}
    </div>)
  return <div className="sst__grid">{card('a')}<div className="sst__card sst__mid"><StatCompare rows={rows} /></div>{card('b')}</div>
}

function H2HList() {
  return (
    <div className="sst__card css-h2h">
      {H2H.map((h) => (
        <div key={h.date} className="css-h2h__r">
          <small className="num">{h.date}</small><span className="css-h2h__ev">{h.ev}</span>
          <span className="css-h2h__sc num"><Logo x="a" s={16} /><b className={h.score[0] > h.score[1] ? '' : 'is-lose'}>{h.score[0]}</b>:<b className={h.score[1] > h.score[0] ? '' : 'is-lose'}>{h.score[1]}</b><Logo x="b" s={16} /></span>
          <small className="css-h2h__m">{h.maps}</small>
        </div>))}
    </div>)
}

/** d — пул карт одной матрицей: строка — карта, у каждой команды полоса % побед, вето — плашкой */
function PoolMatrix() {
  return (
    <div className="sst__card css-mx">
      <div className="css-mx__hd"><span>Карта</span><span><Logo x="a" s={16} />{TEAMS.a.tag}</span><span>Вето</span><span><Logo x="b" s={16} />{TEAMS.b.tag}</span></div>
      {VETO.map((v) => { const pa = POOL.a[v.map], pb = POOL.b[v.map], m = MAPS.find((q) => q.map === v.map)
        return (
          <div key={v.map} className={'css-mx__r is-' + v.act}>
            <b>{v.map}</b>
            <span className="css-mx__bar is-a"><i style={{ width: pa[1] + '%' }} /><em className="num">{pa[1]}% · {pa[0]}</em></span>
            <span className={'css-tag is-' + v.act}>{v.by ? <><Logo x={v.by} s={12} />{v.act === 'ban' ? 'бан' : 'пик'}</> : 'десайдер'}{m && <b className="num"> · {m.score[0]}:{m.score[1]}</b>}</span>
            <span className="css-mx__bar is-b"><i style={{ width: pb[1] + '%' }} /><em className="num">{pb[1]}% · {pb[0]}</em></span>
          </div>)
      })}
    </div>)
}

/** до v63 — «О серии» Доты как была (концепт и старые сборки) */
export function SeriesStats(p: SeriesStatsProps) { return V >= 63 ? <CsSeries /> : <DotaSeries {...p} /> }

export function CsSeries() {
  const [per, setPer] = useState(2)
  const perSeg = <Segment size="sm" className="sst__per" value={per} onChange={setPer} options={['Серия', 'Турнир', '3 месяца'].map((l, i) => ({ value: i, label: l }))} aria-label="Период" />
  if (SV === 'b') return (
    <div className="sst css-s css-s--b">
      <H3>Вето</H3><VetoStrip big />
      <H3>Карты</H3><MapsList />
      <H3 end={perSeg}>Игроки</H3><PlayersPair />
      <H3>Личные встречи</H3><H2HList />
    </div>)
  if (SV === 'c') return (
    <div className="sst css-s css-s--c">
      <Preview />
      <div className="css-c2"><div><H3>Карты</H3><MapsList /></div><div><H3>Личные встречи</H3><H2HList /></div></div>
      <H3 end={perSeg}>Игроки</H3><PlayersPair />
      <H3>Команды</H3><TeamsBlock pool={false} />
    </div>)
  // v5 (дирижёр 02.12): превью серии — общий блок, как в v0 (SeriesPreview — один на все игры); дальше как v4: пул карт матрицей, игроки, команды — сравнением
  // v6 (дирижёр 02.12: «не можем делать лучших игроков за месяц в командах?») — в карточках команд «Лучшие за месяц»
  if (SV === 'f') return (
    <div className="sst css-s css-s--e">
      {V >= 64 ? <CsPreview /> : <SeriesPreview state="live" />}
      <H3>Пул карт и вето</H3><PoolMatrix />
      <H3 end={perSeg}>Игроки</H3><PlayersPair />
      <H3>Команды</H3><TeamsBlock pool={false} best />
    </div>)
  if (SV === 'e') return (
    <div className="sst css-s css-s--e">
      {V >= 64 ? <CsPreview /> : <SeriesPreview state="live" />}
      <H3>Пул карт и вето</H3><PoolMatrix />
      <H3 end={perSeg}>Игроки</H3><PlayersPair />
      <H3>Команды</H3><TeamsBlock pool={false} />
    </div>)
  if (SV === 'd') return (
    <div className="sst css-s css-s--d">
      <Preview />
      <H3>Пул карт и вето</H3><PoolMatrix />
      <H3 end={perSeg}>Игроки</H3><PlayersPair />
      <H3>Команды</H3><TeamsBlock pool={false} />
    </div>)
  return (
    <div className="sst css-s css-s--a">
      <Preview />
      <VetoStrip />
      <H3 end={perSeg}>Игроки</H3><PlayersPair />
      <H3>Команды</H3><TeamsBlock />
    </div>)
}

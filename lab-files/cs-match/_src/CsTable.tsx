/** Лаба cs-match v50 (дирижёр 01.12 по v49: «таблица — без событий, на всю ширину; события показываем только во время боя; таблица покрасивее; „Карта · Таблица“ — главный переключатель;
 *  не просто таблица, а таблица + график — как менялась расстановка сил, кто как выигрывал; серьёзно подумать»).
 *  «Таблица» = график «Расстановка сил» (шанс выиграть карту после каждого раунда + кто взял раунд и как + экипировка команд) и табло двух команд.
 *  ‼️ Шанс и экипировка — пример (считаем из счёта и серий); вживую — экипировка из GSI (team.equip_value), шанс — наша модель. */
import { useState, useLayoutEffect, useRef } from 'react'
import { Segment } from '@/atoms/Segment'
import { TableWidget, DataTable, type Column, type SortState } from '@/common/DataTable'
import type { Player } from './csRound'
import { TeamLogo } from '@/atoms/TeamLogo'
import { PLAYERS, STATS, ROUNDS, ROUNDS_BY_MAP, TEAMS, LIVE_ROUND, REASON, sideOf, mapNo, type Team, type RoundSum } from './csRound'
import { TEAM_OD, Ic, Photo, useRoundView, ScoreBar, RoundIc, V } from './CsGraph'
import { setCs } from './csStore'

const RICON = { elim: 'icon_skull_default', bomb: 'icon_bomb_explosion_default', defuse: 'icon_defuse_default', time: '' } as const
const N = 24, HALF = 12
const xp = (n: number) => ((n - 0.5) / N) * 100

/** шанс FaZe выиграть карту при счёте a:b (до 13) — чем меньше осталось взять, тем выше */
const chance = (a: number, b: number) => { const na = Math.max(0.5, 13 - a) ** 2.4, nb = Math.max(0.5, 13 - b) ** 2.4; return nb / (na + nb) }
/** шкала графика — 15…85 %, чтобы колебания было видно */
const LO = 0.15, HI = 0.85
/** экипировка команды в раунде (пример): пистолетный — 4к, после победы — полный закуп, после одного поражения — форс, после двух — эко */
function equip(n: number, x: Team, RS: RoundSum[] = ROUNDS) {
  const j = ((n * 37 + (x === 'a' ? 11 : 23)) % 9) * 400
  if (n === 1 || n === HALF + 1) return 3900 + j / 4
  const prev = RS[n - 2], prev2 = RS[n - 3]
  if (!prev) return 22000
  if (prev.win === x) return 22500 + j
  if (prev2 && prev2.win !== x && n - 2 !== HALF) return 6500 + j
  return 14500 + j
}

function PowerChart() {
  const { score } = useRoundView()
  const [hov, setHov] = useState<number | null>(null)
  const pts = [[0, 0.5], ...ROUNDS.map((r) => [r.n, chance(r.score[0], r.score[1])])] as [number, number][]
  const H = 120, y = (p: number) => (1 - (Math.min(HI, Math.max(LO, p)) - LO) / (HI - LO)) * H
  const line = pts.map(([n, p], i) => `${i ? 'L' : 'M'}${n === 0 ? 0 : xp(n) * 10},${y(p)}`).join(' ')
  const last = pts[pts.length - 1]
  const area = `${line} L${xp(last[0]) * 10},${H / 2} L0,${H / 2} Z`
  const maxEq = 30000
  const r = hov != null ? ROUNDS[hov - 1] : null
  return (
    <section className="cst-chart">
      <header className="cst-chart__hd">
        <b>Расстановка сил</b>
        <span className="cst-leg"><i className="is-a" />{TEAMS.a.tag}<i className="is-b" />{TEAMS.b.tag}</span>
        <span className="cst-chart__now num">{r ? <>Раунд {r.n} · {TEAMS[r.win].tag} — {REASON[r.reason]} · {r.score[0]}:{r.score[1]} · шанс {TEAMS.a.tag} {Math.round(chance(r.score[0], r.score[1]) * 100)}%</> : <>Шанс выиграть карту: {TEAMS.a.tag} <b>{Math.round(chance(score[0], score[1]) * 100)}%</b> · {TEAMS.b.tag} <b>{100 - Math.round(chance(score[0], score[1]) * 100)}%</b></>}</span>
      </header>
      <div className="cst-plot" onMouseLeave={() => setHov(null)}>
        {/* дорожка FaZe — взятые раунды сверху */}
        <div className="cst-lane cst-lane--a">{ROUNDS.filter((r) => r.win === 'a').map((r) => <span key={r.n} className={'cst-w cs-' + sideOf(r.n).a} style={{ left: xp(r.n) + '%' }}>{V >= 57 ? <RoundIc reason={r.reason} s={14} /> : r.reason === 'time' ? '⏱' : <Ic n={RICON[r.reason]} s={14} />}</span>)}</div>
        <div className="cst-area">
          <svg viewBox={`0 0 1000 ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <defs><clipPath id="cst-up"><rect x="0" y="0" width="1000" height={H / 2} /></clipPath><clipPath id="cst-dn"><rect x="0" y={H / 2} width="1000" height={H / 2} /></clipPath></defs>
            <path d={area} className="cst-fill cst-fill--a" clipPath="url(#cst-up)" />
            <path d={area} className="cst-fill cst-fill--b" clipPath="url(#cst-dn)" />
            <line x1="0" x2="1000" y1={H / 2} y2={H / 2} className="cst-mid" />
            <path d={line} className="cst-line" vectorEffect="non-scaling-stroke" />
            <path d={`M${xp(last[0]) * 10},${y(last[1])} L${xp(LIVE_ROUND) * 10},${y(last[1])}`} className="cst-line cst-line--live" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="cst-half" style={{ left: (HALF / N) * 100 + '%' }}><small>Смена сторон</small></span>
          <span className="cst-pc cst-pc--a"><TeamLogo team={TEAM_OD.a} size={16} /></span><span className="cst-pc cst-pc--m">50%</span><span className="cst-pc cst-pc--b"><TeamLogo team={TEAM_OD.b} size={16} /></span>
          <span className="cst-live" style={{ left: xp(LIVE_ROUND) + '%', top: y(last[1]) / H * 100 + '%' }} title={`Раунд ${LIVE_ROUND} · идёт`} />
        </div>
        {/* дорожка MongolZ — взятые раунды снизу */}
        <div className="cst-lane cst-lane--b">{ROUNDS.filter((r) => r.win === 'b').map((r) => <span key={r.n} className={'cst-w cs-' + sideOf(r.n).b} style={{ left: xp(r.n) + '%' }}>{V >= 57 ? <RoundIc reason={r.reason} s={14} /> : r.reason === 'time' ? '⏱' : <Ic n={RICON[r.reason]} s={14} />}</span>)}</div>
        {/* экипировка: две полоски на раунд */}
        <div className="cst-eq">{Array.from({ length: LIVE_ROUND }, (_, i) => i + 1).map((n) => (
          <span key={n} className="cst-eq__r" style={{ left: xp(n) + '%' }}>
            <i className="is-a" style={{ height: (equip(n, 'a') / maxEq) * 100 + '%' }} /><i className="is-b" style={{ height: (equip(n, 'b') / maxEq) * 100 + '%' }} />
          </span>))}
          <small className="cst-eq__lbl">Экипировка</small>
        </div>
        <div className="cst-ax">{Array.from({ length: N }, (_, i) => i + 1).map((n) => <span key={n} className={n === LIVE_ROUND ? 'is-live' : n > LIVE_ROUND ? 'is-next' : ''} style={{ left: xp(n) + '%' }}>{n}</span>)}</div>
        {/* наведение — колонка раунда; клик — раунд на карте */}
        <div className="cst-hit">{ROUNDS.map((r) => <button key={r.n} type="button" className={hov === r.n ? 'is-on' : ''} style={{ left: (r.n - 1) / N * 100 + '%', width: 100 / N + '%' }} onMouseEnter={() => setHov(r.n)} onClick={() => setCs({ view: 'map', round: r.n, live: false, hover: null })} aria-label={`Раунд ${r.n}`} />)}</div>
      </div>
    </section>)
}

const rating = (nick: string) => { const s = STATS[nick], R = 16, kpr = s.k / R, dpr = s.d / R, apr = s.a / R, imp = 2.13 * kpr + 0.42 * apr - 0.41
  return 0.0073 * s.kast + 0.3591 * kpr - 0.5329 * dpr + 0.2372 * imp + 0.0032 * s.adr + 0.1587 }

function TeamTable({ x }: { x: Team }) {
  const { score, side, hp, kills, s: st } = useRoundView()
  const ps = PLAYERS.filter((p) => p.team === x).sort((a, b) => rating(b.nick) - rating(a.nick))
  const col = { k: (n: string) => STATS[n].k + kills(n), d: (n: string) => STATS[n].d + (hp(n) ? 0 : 1), adr: (n: string) => STATS[n].adr, kast: (n: string) => STATS[n].kast, hs: (n: string) => STATS[n].hs / STATS[n].k * 100, rt: rating }
  const best = Object.fromEntries(Object.entries(col).map(([k, f]) => [k, Math.max(...ps.map((p) => (k === 'd' ? -1 : 1) * f(p.nick)))]))
  const b = (k: keyof typeof col, n: string) => ((k === 'd' ? -1 : 1) * col[k](n) === best[k] ? ' is-best' : '')
  return (
    <div className={'cst-team cs-' + side[x]}>
      <header className="cst-team__hd">
        <TeamLogo team={TEAM_OD[x]} size={28} /><b>{TEAMS[x].name}</b><i className="cs-side">{side[x].toUpperCase()}</i>
        <em className="num">{score[x === 'a' ? 0 : 1]}</em>
      </header>
      <table className="cst-tbl">
        <thead><tr><th>Игрок</th><th title="Убийства — смерти">K – D</th><th title="Разница убийств и смертей">±</th><th title="Помощь">A</th><th title="Средний урон за раунд">ADR</th><th title="% раундов с убийством, помощью, выживанием или разменом">KAST</th><th title="% убийств в голову">HS</th><th title="Рейтинг игрока на карте (по формуле HLTV 2.0, пример)">Рейтинг</th></tr></thead>
        <tbody>{ps.map((p) => { const n = p.nick, k = col.k(n), d = col.d(n), r = rating(n)
          return (
            <tr key={n} className={(hp(n) ? '' : 'is-dead') + (st.focus === n ? ' is-hot' : '')} onClick={() => setCs({ focus: st.focus === n ? null : n })}>
              <td><span className="cst-p"><Photo nick={n} size={26} radius={7} /><b>{n}</b></span></td>
              <td className="num"><span className={b('k', n)}>{k}</span> – <span className={b('d', n)}>{d}</span></td>
              <td className={'num cst-pm ' + (k - d > 0 ? 'is-up' : k - d < 0 ? 'is-dn' : '')}>{k - d > 0 ? '+' : ''}{k - d}</td>
              <td className="num">{STATS[n].a}</td>
              <td className={'num' + b('adr', n)}>{Math.round(STATS[n].adr)}</td>
              <td className={'num' + b('kast', n)}>{Math.round(STATS[n].kast)}%</td>
              <td className={'num' + b('hs', n)}>{Math.round(col.hs(n))}%</td>
              <td className="num"><span className={'cst-rt ' + (r >= 1.1 ? 'is-up' : r < 0.9 ? 'is-dn' : '')}>{r.toFixed(2)}</span></td>
            </tr>)
        })}</tbody>
      </table>
    </div>)
}

export function CsTable() {
  return <div className="cst"><PowerChart /><div className="cst-teams"><TeamTable x="a" /><TeamTable x="b" /></div></div>
}

/* ——————————————— v51 (дирижёр 01.12 по v50: «нужна преемственность; снизу гигантский отступ; таблицу шире, отступы нормальные; график покрасивее, посложнее») ———————————————
 * График — как наш «Перевес по золоту» из Доты (MapGraph): точечная сетка, линия зелёная, когда впереди левая команда (FaZe), красная — правая, заливка градиентом,
 * подписи шкал моно, плашка «сейчас» на шкале, подсказка тёмной панелью. Сверх Доты — половины карты фоном со сторонами, точка на каждом раунде цветом победителя,
 * значок «как взяли» под линией, серии 3+ раундов на шкале, экипировка зеркальными столбиками. Растягивается на свободную высоту — снизу пусто не бывает.
 * Табло — наш TableWidget (как все таблицы сайта): обе команды одной широкой таблицей, зоны по командам. */

/** данные открытой карты: идущая (Map 3) — раунды 1–16 и раунд 17 в эфире; сыгранная (Map 2) — все раунды, без эфира */
function useMapData() {
  const v = useRoundView(), n = mapNo(), done = ROUNDS_BY_MAP[n]
  if (!done) return { ...v, RS: ROUNDS, LV: LIVE_ROUND as number | null, fin: false }
  const last = done[done.length - 1]
  return { ...v, RS: done, LV: null as number | null, fin: true, score: last.score }
}
const buy = (v: number) => (v < 5000 ? 'Пистолеты' : v < 10000 ? 'Эко' : v < 20000 ? 'Форс' : 'Полный закуп')
const money = (v: number) => '$' + Math.round(v / 100) / 10 + 'к'

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null), [sz, setSz] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => { const el = ref.current; if (!el) return; const m = () => setSz({ w: el.clientWidth, h: el.clientHeight }); const ro = new ResizeObserver(m); ro.observe(el); m(); return () => ro.disconnect() }, [])
  return [ref, sz] as const
}

function PowerChart51({ eq = true, title = true, tip }: { eq?: boolean; title?: boolean; tip?: string } = {}) {
  const { score, RS, LV, fin } = useMapData(), END = LV ?? RS.length
  const [ref, { w: W0, h: H0 }] = useSize<HTMLDivElement>()
  const [hov, setHov] = useState<number | null>(null)
  // высота графика — вся свободная высота блока (снизу не остаётся пустоты)
  const W = Math.max(300, W0), PL = 58, PR = 44, PW = W - PL - PR
  const TOP = 26, EQ = eq ? 44 : 0, AX = 30, H = Math.max(90, H0 - (TOP + 30 + EQ + AX)), TOTAL = TOP + H + 30 + EQ + AX
  const X = (n: number) => PL + ((n - 0.5) / N) * PW
  const Y = (p: number) => TOP + (1 - (Math.min(HI, Math.max(LO, p)) - LO) / (HI - LO)) * H, MID = Y(0.5)
  const pts: [number, number][] = [[PL, MID], ...RS.map((r) => [X(r.n), Y(chance(r.score[0], r.score[1]))] as [number, number])]
  // плавная линия (Катмулл-Ром → безье), как у графика Доты
  const curve = pts.map(([x, y], i) => { if (!i) return `M${x},${y}`; const p0 = pts[i - 2] ?? pts[i - 1], p1 = pts[i - 1], p3 = pts[i + 1] ?? [x, y]
    return `C${p1[0] + (x - p0[0]) / 6},${p1[1] + (y - p0[1]) / 6} ${x - (p3[0] - p1[0]) / 6},${y - (p3[1] - p1[1]) / 6} ${x},${y}` }).join(' ')
  const lx = pts[pts.length - 1][0], ly = pts[pts.length - 1][1]
  const area = `${curve} L${lx},${MID} L${PL},${MID} Z`
  // серии 3+ раундов подряд
  const runs: { from: number; to: number; x: Team }[] = []
  RS.forEach((r) => { const l = runs[runs.length - 1]; if (l && l.x === r.win && l.to === r.n - 1) l.to = r.n; else runs.push({ from: r.n, to: r.n, x: r.win }) })
  const EQY = TOP + H + 30, EQM = EQY + EQ / 2, eqH = (v: number) => (v / 30000) * (EQ / 2 - 2)
  const r = hov != null ? RS[hov - 1] : null
  const pA = Math.round(chance(score[0], score[1]) * 100)
  const sideTxt = (h: 0 | 1) => { const n = h ? HALF + 1 : 1; return `${TEAMS.a.tag} ${sideOf(n).a.toUpperCase()} · ${TEAMS.b.tag} ${sideOf(n).b.toUpperCase()}` }
  return (
    <section className="cst51">
      {title && <header className="cst51__hd">
        <b>Расстановка сил</b>
        <span className="cst51__sub">шанс выиграть карту после каждого раунда</span>
        {fin ? <span className="cst51__now num"><small>Итог</small><TeamLogo team={TEAM_OD.a} size={16} /><b className={score[0] > score[1] ? 'is-up' : ''}>{score[0]}</b><i>:</i><b className={score[1] > score[0] ? 'is-dn' : ''}>{score[1]}</b><TeamLogo team={TEAM_OD.b} size={16} /></span>
          : <span className="cst51__now num"><TeamLogo team={TEAM_OD.a} size={16} /><b className="is-up">{pA}%</b><i>·</i><b className="is-dn">{100 - pA}%</b><TeamLogo team={TEAM_OD.b} size={16} /></span>}
      </header>}
      <div className="cst51__plot" ref={ref} onMouseLeave={() => setHov(null)}>
        {W0 > 0 && <svg width={W} height={TOTAL} viewBox={`0 0 ${W} ${TOTAL}`} className="map-graph cst51__svg">
          <defs>
            <linearGradient id="cst51-up" x1="0" x2="0" y1={TOP} y2={MID} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="var(--w-up)" stopOpacity=".38" /><stop offset="1" stopColor="var(--w-up)" stopOpacity=".02" /></linearGradient>
            <linearGradient id="cst51-dn" x1="0" x2="0" y1={MID} y2={TOP + H} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="var(--w-down)" stopOpacity=".02" /><stop offset="1" stopColor="var(--w-down)" stopOpacity=".38" /></linearGradient>
            <clipPath id="cst51-a"><rect x="0" y="0" width={W} height={MID} /></clipPath><clipPath id="cst51-b"><rect x="0" y={MID} width={W} height={TOTAL} /></clipPath>
          </defs>
          {/* половины карты — фоном, подпись сторон */}
          {[0, 1].map((h) => { const x0 = h ? X(HALF + 0.5) : PL, x1 = h ? PL + PW : X(HALF + 0.5)
            return <g key={h}><rect x={x0} y={TOP - 18} width={x1 - x0} height={H + 18} className={'cst51__half' + (h ? ' is-2' : '')} rx={8} /><text x={x0 + 8} y={TOP - 6} className="cst51__htx">{h ? '2-я половина' : '1-я половина'} · {sideTxt(h as 0 | 1)}</text></g> })}
          {/* сетка точками и шкала справа — как в Доте */}
          {[0.75, 0.5, 0.25].map((p) => <g key={p}><line x1={PL} x2={PL + PW} y1={Y(p)} y2={Y(p)} className={p === 0.5 ? 'map-graph__zero' : 'map-graph__grid'} /><text x={PL + PW + 8} y={Y(p) + 4}>{p === 0.5 ? '50%' : Math.round((p > 0.5 ? p : 1 - p) * 100) + '%'}</text></g>)}
          <path d={area} fill="url(#cst51-up)" clipPath="url(#cst51-a)" /><path d={area} fill="url(#cst51-dn)" clipPath="url(#cst51-b)" />
          <path d={curve} className="map-graph__ln" stroke="var(--w-up)" clipPath="url(#cst51-a)" /><path d={curve} className="map-graph__ln" stroke="var(--w-down)" clipPath="url(#cst51-b)" />
          {LV != null && <line x1={lx} x2={X(LV)} y1={ly} y2={ly} className="map-graph__fc" />}
          {/* точка на каждом раунде — цветом взявшей команды; под линией — как взяли */}
          {RS.map((q) => { const [x, y] = pts[q.n], on = hov === q.n
            return <g key={q.n}>{on && <line x1={x} x2={x} y1={TOP - 18} y2={TOP + H + 22} className="cst51__guide" />}
              <circle cx={x} cy={y} r={on ? 5.5 : 3.5} className={'cst51__pt ' + (q.win === 'a' ? 'is-up' : 'is-dn')} /></g> })}
          {LV != null && <circle cx={X(LV)} cy={ly} r={5} className="cst51__live" />}
          {/* экипировка — зеркальные столбики: FaZe вверх, MongolZ вниз */}
          {eq && <><text x={PL - 6} y={EQM - 6} textAnchor="end" className="cst51__eqtx">{TEAMS.a.tag}</text><text x={PL - 6} y={EQM + 12} textAnchor="end" className="cst51__eqtx">{TEAMS.b.tag}</text>
          <line x1={PL} x2={PL + PW} y1={EQM} y2={EQM} className="map-graph__zero" />
          {Array.from({ length: END }, (_, i) => i + 1).map((n) => { const a = equip(n, 'a', RS), b = equip(n, 'b', RS), bw = Math.min(14, PW / N * 0.42)
            return <g key={n} className={hov === n ? 'is-on' : ''}><rect x={X(n) - bw / 2} y={EQM - eqH(a)} width={bw} height={eqH(a)} rx={2} className="cst51__eq is-up" /><rect x={X(n) - bw / 2} y={EQM} width={bw} height={eqH(b)} rx={2} className="cst51__eq is-dn" /></g> })}</>}
          {/* шкала раундов; серии 3+ — полосой с «×N» */}
          {Array.from({ length: N }, (_, i) => i + 1).map((n) => <text key={n} x={X(n)} y={EQY + EQ + 16} textAnchor="middle" className={n === LV ? 'cst51__ax is-live' : n > END ? 'cst51__ax is-next' : 'cst51__ax'}>{n}</text>)}
          {runs.filter((q) => q.to - q.from >= 2).map((q) => <g key={q.from}><rect x={X(q.from) - 8} y={EQY + EQ + 22} width={X(q.to) - X(q.from) + 16} height={3} rx={1.5} className={q.x === 'a' ? 'cst51__run is-up' : 'cst51__run is-dn'} /><text x={(X(q.from) + X(q.to)) / 2} y={EQY + EQ + 22 - 0} dy={-2} textAnchor="middle" className="cst51__runtx" /></g>)}
        </svg>}
        {/* значки «как взяли» — HTML, чтобы иконки игры */}
        {W0 > 0 && RS.map((q) => <span key={q.n} className={'cst51__ic cs-' + sideOf(q.n)[q.win]} style={{ left: X(q.n), top: TOP + H + 6 }} title={REASON[q.reason]}>{V >= 57 ? <RoundIc reason={q.reason} s={13} /> : q.reason === 'time' ? '⏱' : <Ic n={RICON[q.reason]} s={13} />}</span>)}
        {W0 > 0 && LV != null && <span className="cst51__plq num" style={{ left: X(LV), top: EQY + EQ + 4 }}>Раунд {LV}</span>}
        {W0 > 0 && <span className="cst51__lg cst51__lg--a" style={{ top: TOP - 2 }}><TeamLogo team={TEAM_OD.a} size={18} /></span>}
        {W0 > 0 && <span className="cst51__lg cst51__lg--b" style={{ top: TOP + H - 18 }}><TeamLogo team={TEAM_OD.b} size={18} /></span>}
        {/* наведение по колонкам раундов; клик — раунд на карте */}
        {W0 > 0 && RS.map((q) => <button key={q.n} type="button" className="cst51__hit" style={{ left: X(q.n) - PW / N / 2, width: PW / N, height: TOTAL }} onMouseEnter={() => setHov(q.n)} onClick={() => setCs({ view: 'map', round: q.n, live: false, hover: null })} aria-label={`Раунд ${q.n}`} />)}
        {r && tip ? <Tip51 r={r} x={X(r.n)} y={pts[r.n][1]} W={W} top={TOP} kind={tip} RS={RS} /> : r && (() => { const x = X(r.n), left = x > W - 260 ? x - 252 : x + 14, pa = Math.round(chance(r.score[0], r.score[1]) * 100), ea = equip(r.n, 'a', RS), eb = equip(r.n, 'b', RS)
          return (
            <div className="cst51__tip" style={{ left, top: TOP }}>
              <div className="cst51__tip-hd"><b>Раунд {r.n}</b><small>{r.n <= HALF ? '1-я' : '2-я'} половина</small><em className="num">{r.score[0]}:{r.score[1]}</em></div>
              <div className="cst51__tip-w"><TeamLogo team={TEAM_OD[r.win]} size={18} /><b>{TEAMS[r.win].tag}</b><span className={'cs-' + sideOf(r.n)[r.win]}>{V >= 57 ? <RoundIc reason={r.reason} s={14} /> : r.reason === 'time' ? '⏱' : <Ic n={RICON[r.reason]} s={14} />}</span>{REASON[r.reason]}</div>
              <div className="cst51__tip-row"><span>Шанс выиграть карту</span><b className="num"><i className="is-up">{pa}%</i> · <i className="is-dn">{100 - pa}%</i></b></div>
              <div className="cst51__tip-row"><span>Экипировка {TEAMS.a.tag}</span><b className="num">{money(ea)} · {buy(ea)}</b></div>
              <div className="cst51__tip-row"><span>Экипировка {TEAMS.b.tag}</span><b className="num">{money(eb)} · {buy(eb)}</b></div>
              <small className="cst51__tip-ft">Нажмите — раунд на карте</small>
            </div>) })()}
      </div>
    </section>)
}

const DEF51: SortState = { key: 'rt', dir: -1 }
function useCols51() {
  const { side, hp: hp0, kills, s, fin } = useMapData(), hp = (n: string) => (fin ? 100 : hp0(n))
  const K = (n: string) => STATS[n].k + (fin ? 0 : kills(n)), D = (n: string) => STATS[n].d + (hp(n) ? 0 : 1)
  const ord = (p: Player) => (p.team === 'a' ? 0 : 1000) - rating(p.nick)
  const cols: Column<Player>[] = [
    { key: 'who', label: 'Игрок', pin: true, width: 150, sort: ord, cell: (p) => ({ start: { t: 'photo', player: 'cs-' + p.nick }, main: { t: 'text', text: p.nick, sub: hp(p.nick) ? undefined : 'убит' } }) },
    { key: 'k', label: 'K', width: 44, sort: (p) => K(p.nick), cell: (p) => ({ main: { t: 'num', value: K(p.nick), main: true } }) },
    { key: 'd', label: 'D', width: 44, sort: (p) => D(p.nick), cell: (p) => ({ main: { t: 'num', value: D(p.nick) } }) },
    { key: 'a', label: 'A', width: 44, sort: (p) => STATS[p.nick].a, cell: (p) => ({ main: { t: 'num', value: STATS[p.nick].a } }) },
    { key: 'pm', label: '±', width: 52, sort: (p) => K(p.nick) - D(p.nick), cell: (p) => ({ main: { t: 'delta', value: K(p.nick) - D(p.nick) } }) },
    { key: 'adr', label: 'ADR', width: 56, sort: (p) => STATS[p.nick].adr, cell: (p) => ({ main: { t: 'num', value: Math.round(STATS[p.nick].adr) } }) },
    { key: 'kast', label: 'KAST', width: 64, sort: (p) => STATS[p.nick].kast, cell: (p) => ({ main: { t: 'pct', value: Math.round(STATS[p.nick].kast) } }) },
    { key: 'rt', label: 'Рейтинг', width: 72, sort: (p) => rating(p.nick), cell: (p) => { const v = rating(p.nick); return { main: { t: 'badge', text: v.toFixed(2), tone: v >= 1.1 ? 'up' : v < 0.9 ? 'down' : 'muted' } } } },
  ]
  return { cols, s }
}
function Board51({ x, tools = true }: { x: Team; tools?: boolean }) {
  const { cols, s } = useCols51(), { side } = useMapData()
  return <TableWidget head={<span className="cst51__th"><TeamLogo team={TEAM_OD[x]} size={22} /><b>{TEAMS[x].name}</b><i className={'cs-side cs-' + side[x]}>{side[x].toUpperCase()}</i></span>} rows={PLAYERS.filter((p) => p.team === x)} rowKey={(p) => p.nick} columns={cols} def={DEF51} tools={tools}
    onRowClick={(p) => setCs({ focus: s.focus === p.nick ? null : p.nick })} />
}

export function CsTable51() {
  return <div className="cst cst--v51"><PowerChart51 /><div className="cst51__boards"><Board51 x="a" /><Board51 x="b" /></div></div>
}

/* ——————————————— v52–v55 (дирижёр 02.12 по v51: «две таблицы нормально; расстановка сил нужна, но всё пережато, мало места; зачем раскрывать таблицы, если они короткие; предложи ещё варианты») ———————————————
 * Общее: у табло нет шестерёнки и «На весь экран» (tools = false). Варианты — ?tv=a…d. */
const TV = new URLSearchParams(location.search).get('tv') ?? 'a'

/** v53: импульс раундов — как «Attack momentum» SofaScore: столбик на раунд вверх (FaZe) или вниз (MongolZ), высота — насколько уверенно взят (сколько живых осталось) */
function Momentum() {
  const { score, RS, LV, fin } = useMapData()
  const [hov, setHov] = useState<number | null>(null)
  const r = hov != null ? RS[hov - 1] : null
  const pA = Math.round(chance(score[0], score[1]) * 100)
  return (
    <section className="cst51 cst53">
      <header className="cst51__hd"><b>Расстановка сил</b><span className="cst51__sub">{r ? <>Раунд {r.n} · {TEAMS[r.win].tag} — {REASON[r.reason]} · живых {r.alive} из 5 · {r.score[0]}:{r.score[1]}</> : 'столбик — раунд: вверх взяла FaZe, вниз — MongolZ; выше — увереннее (больше живых)'}</span>
        {fin ? <span className="cst51__now num"><small>Итог</small><TeamLogo team={TEAM_OD.a} size={16} /><b>{score[0]}</b><i>:</i><b>{score[1]}</b><TeamLogo team={TEAM_OD.b} size={16} /></span>
          : <span className="cst51__now num"><TeamLogo team={TEAM_OD.a} size={16} /><b className="is-up">{pA}%</b><i>·</i><b className="is-dn">{100 - pA}%</b><TeamLogo team={TEAM_OD.b} size={16} /></span>}</header>
      <div className="cst53__plot" onMouseLeave={() => setHov(null)}>
        <span className="cst53__lg cst53__lg--a"><TeamLogo team={TEAM_OD.a} size={18} /></span><span className="cst53__lg cst53__lg--b"><TeamLogo team={TEAM_OD.b} size={18} /></span>
        <div className="cst53__cols">{Array.from({ length: N }, (_, i) => i + 1).map((n) => { const q = RS[n - 1], h = q ? 20 + q.alive * 16 : 0
          return (
            <button key={n} type="button" className={'cst53__c' + (n === HALF ? ' is-half' : '') + (hov === n ? ' is-on' : '') + (n === LV ? ' is-live' : '') + (n > (LV ?? RS.length) ? ' is-next' : '')} disabled={!q}
              onMouseEnter={() => q && setHov(n)} onClick={() => q && setCs({ view: 'map', round: n, live: false, hover: null })} aria-label={`Раунд ${n}`}>
              <span className="cst53__up">{q?.win === 'a' && <i style={{ height: h + '%' }}><em className={'cs-' + sideOf(n).a}>{V >= 57 ? <RoundIc reason={q.reason} s={12} /> : q.reason === 'time' ? '⏱' : <Ic n={RICON[q.reason]} s={12} />}</em></i>}</span>
              <span className="cst53__dn">{q?.win === 'b' && <i style={{ height: h + '%' }}><em className={'cs-' + sideOf(n).b}>{V >= 57 ? <RoundIc reason={q.reason} s={12} /> : q.reason === 'time' ? '⏱' : <Ic n={RICON[q.reason]} s={12} />}</em></i>}</span>
              <small className="num">{n === LV ? '●' : n}</small>
            </button>)
        })}</div>
      </div>
    </section>)
}

/** v55: главное по карте — три карточки под табло */
function Highlights() {
  const { RS } = useMapData()
  const best = [...PLAYERS].sort((a, b) => rating(b.nick) - rating(a.nick))[0]
  const runs: { n: number; x: Team; from: number }[] = []
  RS.forEach((r) => { const l = runs[runs.length - 1]; if (l && l.x === r.win) l.n++; else runs.push({ n: 1, x: r.win, from: r.n }) })
  const run = [...runs].sort((a, b) => b.n - a.n)[0]
  const eco = RS.filter((r) => r.n > 1 && r.n !== HALF + 1 && equip(r.n, r.win, RS) < 10000)
  return (
    <div className="cst55">
      <div className="cst55__c"><small>Лучший на карте</small><span className="cst55__v"><Photo nick={best.nick} size={28} radius={8} /><b>{best.nick}</b><em className="num">{rating(best.nick).toFixed(2)}</em></span><small className="num">{STATS[best.nick].k} убийств · ADR {Math.round(STATS[best.nick].adr)}</small></div>
      <div className="cst55__c"><small>Самая длинная серия</small><span className="cst55__v"><TeamLogo team={TEAM_OD[run.x]} size={24} /><b>{TEAMS[run.x].tag}</b><em className="num">{run.n} подряд</em></span><small className="num">раунды {run.from}–{run.from + run.n - 1}</small></div>
      <div className="cst55__c"><small>Взяли на эко или форсе</small><span className="cst55__v"><b className="num">{eco.length}</b><em>{eco.length ? 'раунд' + (eco.length === 1 ? '' : eco.length < 5 ? 'а' : 'ов') : 'раундов'}</em></span><small className="num">{eco.length ? eco.map((r) => `${r.n} — ${TEAMS[r.win].tag}`).join(' · ') : 'пока ни одного'}</small></div>
    </div>)
}

export function CsTable52() {
  const boards = <div className="cst51__boards"><Board51 x="a" tools={false} /><Board51 x="b" tools={false} /></div>
  if (TV === 'b') return <div className="cst cst--v51 cst--tv-b"><Momentum />{boards}</div>
  if (TV === 'c') return <div className="cst cst--v51 cst--tv-c"><div className="cst52__left"><Board51 x="a" tools={false} /><Board51 x="b" tools={false} /></div><PowerChart51 /></div>
  if (TV === 'd') return <div className="cst cst--v51 cst--tv-d"><div className="cst55__chart"><PowerChart51 eq={false} /></div>{boards}<Highlights /></div>
  return <div className="cst cst--v51 cst--tv-a"><PowerChart51 eq={false} />{boards}</div>
}

/* ——————————————— cs-table v7–v10 (дирижёр 02.12: «v3 — за основу; чёрную область убрать; счёт поставить над таблицами — общий компонент с полосой счёта карты, чтобы был один; подсказок — несколько вариантов») ———————————————
 * ?tt=a…d — вид подсказки при наведении на раунд. */
const TT = new URLSearchParams(location.search).get('tt') ?? 'a'
const buyShort = (v: number) => (v < 5000 ? 'пистолеты' : v < 10000 ? 'эко' : v < 20000 ? 'форс' : 'полный')

function Tip51({ r, x, y, W, top, kind, RS }: { r: RoundSum; x: number; y: number; W: number; top: number; kind: string; RS: RoundSum[] }) {
  const pa = Math.round(chance(r.score[0], r.score[1]) * 100), prev = r.n > 1 ? Math.round(chance(RS[r.n - 2].score[0], RS[r.n - 2].score[1]) * 100) : 50
  const ea = equip(r.n, 'a', RS), eb = equip(r.n, 'b', RS), w = r.win, l: Team = w === 'a' ? 'b' : 'a', ew = w === 'a' ? ea : eb, el = w === 'a' ? eb : ea
  const ic = <span className={'cs-' + sideOf(r.n)[w]}>{V >= 57 ? <RoundIc reason={r.reason} s={14} /> : r.reason === 'time' ? '⏱' : <Ic n={RICON[r.reason]} s={14} />}</span>
  const d = pa - prev
  if (kind === 'b') {
    // b — две колонки команд: строка на показатель, взявшая раунд подсвечена
    const left = x > W - 300 ? x - 292 : x + 14
    return (
      <div className="cst51__tip tt-b" style={{ left, top }}>
        <div className="cst51__tip-hd"><b>Раунд {r.n}</b><small>{REASON[r.reason]}</small>{ic}</div>
        <table><thead><tr><th /><th className={w === 'a' ? 'is-w' : ''}><TeamLogo team={TEAM_OD.a} size={16} />{TEAMS.a.tag}</th><th className={w === 'b' ? 'is-w' : ''}><TeamLogo team={TEAM_OD.b} size={16} />{TEAMS.b.tag}</th></tr></thead>
          <tbody>
            <tr><td>Счёт</td><td className="num">{r.score[0]}</td><td className="num">{r.score[1]}</td></tr>
            <tr><td>Шанс на карту</td><td className="num is-up">{pa}%</td><td className="num is-dn">{100 - pa}%</td></tr>
            <tr><td>Экипировка</td><td className="num">{money(ea)}</td><td className="num">{money(eb)}</td></tr>
            <tr><td>Закуп</td><td>{buyShort(ea)}</td><td>{buyShort(eb)}</td></tr>
            <tr><td>Живых в конце</td><td className="num">{w === 'a' ? r.alive : 0}</td><td className="num">{w === 'b' ? r.alive : 0}</td></tr>
          </tbody></table>
      </div>)
  }
  if (kind === 'c') {
    // c — одна строка-плашка над точкой
    return (
      <div className="tt-c" style={{ left: x, top: y - 14 }}>
        <b className="num">{r.n}</b><TeamLogo team={TEAM_OD[w]} size={14} />{ic}<span className="num">{r.score[0]}:{r.score[1]}</span><i className={'num ' + (d >= 0 ? 'is-up' : 'is-dn')}>{d >= 0 ? '+' : ''}{d}%</i>
      </div>)
  }
  if (kind === 'd') {
    // d — раунд одной фразой + сдвиг шанса
    const how = ew - el > 8000 ? 'с перевесом в закупе' : el - ew > 8000 ? `на ${buyShort(ew)}е против ${buyShort(el)}а` : 'при равном закупе'
    const left = x > W - 300 ? x - 292 : x + 14
    return (
      <div className="cst51__tip tt-d" style={{ left, top }}>
        <div className="cst51__tip-hd"><b>Раунд {r.n}</b><em className="num">{r.score[0]}:{r.score[1]}</em></div>
        <p className="tt-d__say"><TeamLogo team={TEAM_OD[w]} size={16} /><span><b>{TEAMS[w].tag}</b> {REASON[r.reason].toLowerCase()} {how}{r.alive === 1 ? ' — последним живым' : r.alive >= 4 ? ` — потеряв ${5 - r.alive}` : ''}</span></p>
        <div className="tt-d__shift"><span>Шанс {TEAMS.a.tag} на карту</span><b className="num">{prev}% → {pa}%</b><i className={'num ' + (d >= 0 ? 'is-up' : 'is-dn')}>{d >= 0 ? '▲' : '▼'} {Math.abs(d)}</i></div>
      </div>)
  }
  // a — компактная: шанс полосой, экипировка двумя полосками
  const left = x > W - 260 ? x - 252 : x + 14, mx = Math.max(ea, eb, 1)
  return (
    <div className="cst51__tip tt-a" style={{ left, top }}>
      <div className="cst51__tip-hd"><b>Раунд {r.n}</b><small>{r.n <= HALF ? '1-я' : '2-я'} половина</small><em className="num">{r.score[0]}:{r.score[1]}</em></div>
      <div className="cst51__tip-w"><TeamLogo team={TEAM_OD[w]} size={18} /><b>{TEAMS[w].tag}</b>{ic}{REASON[r.reason]}</div>
      <div className="tt-a__lbl"><span>Шанс на карту</span><span className="num"><i className="is-up">{pa}%</i> · <i className="is-dn">{100 - pa}%</i></span></div>
      <div className="tt-a__bar"><i style={{ width: pa + '%' }} /></div>
      <div className="tt-a__lbl"><span>Экипировка</span></div>
      {(['a', 'b'] as Team[]).map((t) => { const v = t === 'a' ? ea : eb
        return <div key={t} className="tt-a__eq"><TeamLogo team={TEAM_OD[t]} size={14} /><span className="tt-a__track"><i className={t === 'a' ? 'is-a' : 'is-b'} style={{ width: (v / mx) * 100 + '%' }} /></span><b className="num">{money(v)}</b><small>{buyShort(v)}</small></div> })}
    </div>)
}

export function CsTable7() {
  const { cols, s } = useCols51(), { score, RS, LV, fin, side: live } = useMapData()
  const side = fin ? sideOf(RS.length) : live
  const half = (x: Team) => <DataTable label={TEAMS[x].name} rows={PLAYERS.filter((p) => p.team === x)} rowKey={(p) => p.nick} columns={cols} sort={DEF51} onRowClick={(p) => setCs({ focus: s.focus === p.nick ? null : p.nick })} />
  return (
    <div className="cst cst--v51 cst--v7">
      <PowerChart51 eq={false} tip={TT} />
      <ScoreBar score={score} side={side} mid={fin ? <><small>Inferno</small><b className="csb-clk">Итог</b></> : <><small>Dust2</small><b className="csb-clk">Раунд {LV}</b></>} />
      <div className="cst51__boards">{half('a')}{half('b')}</div>
    </div>)
}

/* ——————————————— cs-table v12–v14 (дирижёр 02.12 по v11: «почему график серым — какая-то область серая, какая-то светлее; нелогично: шанс 50 на 50 — непонятно, кто выиграл;
 * почему шанс на карту — мы его заранее считаем? может, другой счётчик — количество убийств; подумать») ———————————————
 * Без серых половин — только черта «Смена сторон». Что откладываем по высоте — ?gm=: diff — разница в счёте, race — счёт двумя линиями до 13, kills — разница в убийствах.
 * Всё — из фактов матча (счёт, убийства), ничего не предсказываем. */
const GM = new URLSearchParams(location.search).get('gm') ?? 'diff'
/** убийства в раунде (пример): у взявшей — 5, если все убиты, иначе 2–4; у проигравшей — 5 минус живые у взявшей */
export const killsOf = (r: RoundSum): [number, number] => { const w = r.reason === 'elim' ? 5 : 2 + (r.n % 3), l = 5 - r.alive; return r.win === 'a' ? [w, l] : [l, w] }

function FactChart() {
  // v15 (дирижёр 02.12): переключатель «Разница в счёте · Убийства за раунд» в шапке графика
  // v16 (дирижёр 02.12: «разница в счёте — глупость; только убийства за раунд») — без переключателя
  const [gmS, setGm] = useState(V >= 60 ? 'rk' : V >= 59 ? 'diff' : GM), GMx = gmS
  const { score, RS, LV, fin } = useMapData()
  const [ref, { w: W0, h: H0 }] = useSize<HTMLDivElement>()
  const [hov, setHov] = useState<number | null>(null)
  const W = Math.max(300, W0), PL = 12, PR = 70, PW = W - PL - PR, TOP = 22, AX = 30, H = Math.max(110, H0 - TOP - 30 - AX)
  const X = (n: number) => PL + (n / N) * PW, Xc = (n: number) => PL + ((n - 0.5) / N) * PW
  // ряды
  const cum = RS.reduce<{ a: number; b: number; ka: number; kb: number }[]>((acc, r) => { const p = acc[acc.length - 1] ?? { a: 0, b: 0, ka: 0, kb: 0 }, [ka, kb] = killsOf(r)
    acc.push({ a: r.score[0], b: r.score[1], ka: p.ka + ka, kb: p.kb + kb }); return acc }, [])
  const rk = (i: number) => { const [a, c] = killsOf(RS[i]); return a - c }
  const val = (i: number) => (i < 0 ? 0 : GMx === 'rk' ? rk(i) : GMx === 'kills' ? cum[i].ka - cum[i].kb : cum[i].a - cum[i].b)
  const M = GMx === 'race' ? 13 : GMx === 'rk' ? (V >= 61 ? 6.2 : 5) : Math.max(GMx === 'kills' ? 8 : 3, ...RS.map((_, i) => Math.abs(val(i))))
  const Y = GMx === 'race' ? (v: number) => TOP + (1 - v / 13) * H : (v: number) => TOP + H / 2 - (v / M) * (H / 2)
  const MID = Y(0)
  // ступенька: после раунда n значение меняется
  const step = (get: (i: number) => number) => { let d = `M${X(0)},${Y(get(-1))}`; RS.forEach((r, i) => { d += ` H${X(r.n - 0.5)} V${Y(get(i))}` }); return d + ` H${X(RS.length)}` }
  const last = RS.length - 1, lead = GMx === 'race' ? score[0] - score[1] : val(last)
  const r = hov != null ? RS[hov - 1] : null
  const unit = GMx === 'kills' ? 'убийств' : 'раундов'
  const sub = GMx === 'rk' ? (V >= 62 ? 'вверх — больше убила FaZe, вниз — MongolZ' : 'в каждом раунде: столбик вверх — больше убила FaZe, вниз — MongolZ') : GMx === 'race' ? 'счёт по раундам — кто первым дойдёт до 13' : GMx === 'kills' ? 'разница в убийствах: выше — больше убила FaZe, ниже — MongolZ' : 'разница в счёте: выше — впереди FaZe, ниже — MongolZ'
  const ticks = GMx === 'race' ? [13, 6, 0] : GMx === 'rk' ? [5, 0, -5] : [M, 0, -M]
  const lbl = (v: number) => GMx === 'race' ? (v === 13 ? '13 ★' : String(v)) : v === 0 ? 'поровну' : `+${Math.abs(v)}`
  return (
    <section className="cst51 cst12">
      <header className="cst51__hd">{V >= 60 ? <b>Убийства за раунд</b> : V >= 59 ? <Segment options={[{ value: 'diff', label: 'Разница в счёте' }, { value: 'rk', label: 'Убийства за раунд' }]} value={GMx} onChange={setGm} aria-label="Что на графике" /> : <b>{GMx === 'race' ? 'Ход карты' : GMx === 'kills' ? 'Убийства' : 'Ход карты'}</b>}<span className="cst51__sub">{sub}</span>
        {V < 61 && <span className="cst51__now num">{fin ? <small>Итог</small> : <small>Сейчас</small>}<TeamLogo team={TEAM_OD.a} size={16} /><b className={score[0] > score[1] ? 'is-up' : ''}>{score[0]}</b><i>:</i><b className={score[1] > score[0] ? 'is-dn' : ''}>{score[1]}</b><TeamLogo team={TEAM_OD.b} size={16} />{fin && <em className="cst12__win"><TeamLogo team={TEAM_OD[score[0] > score[1] ? 'a' : 'b']} size={14} />победа</em>}</span>}</header>
      <div className="cst51__plot" ref={ref} onMouseLeave={() => setHov(null)}>
        {W0 > 0 && <svg width={W} height={TOP + H + 30 + AX} className="map-graph cst51__svg">
          <defs>
            <linearGradient id="cst12-up" x1="0" x2="0" y1={TOP} y2={MID} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="var(--w-up)" stopOpacity=".32" /><stop offset="1" stopColor="var(--w-up)" stopOpacity=".03" /></linearGradient>
            <linearGradient id="cst12-dn" x1="0" x2="0" y1={MID} y2={TOP + H} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="var(--w-down)" stopOpacity=".03" /><stop offset="1" stopColor="var(--w-down)" stopOpacity=".32" /></linearGradient>
            <clipPath id="cst12-a"><rect x="0" y="0" width={W} height={MID} /></clipPath><clipPath id="cst12-b"><rect x="0" y={MID} width={W} height={TOP + H + 60} /></clipPath>
          </defs>
          {ticks.map((v) => <g key={v}><line x1={PL} x2={PL + PW} y1={Y(v)} y2={Y(v)} className={(GMx === 'race' ? v === 13 : v === 0) ? 'cst12__ref' : 'map-graph__grid'} />
            {V < 61 && <text x={PL + PW + 8} y={Y(v) + 4} className={GMx !== 'race' && v !== 0 ? (v > 0 ? 'cst12__tx is-up' : 'cst12__tx is-dn') : 'cst12__tx'}>{lbl(v)}</text>}</g>)}
          {/* смена сторон — только чертой, без серых половин */}
          <line x1={X(HALF)} x2={X(HALF)} y1={TOP - 14} y2={TOP + H + 22} className="cst12__half" />
          <text x={X(HALF) + 6} y={TOP - 4} className="cst12__htx">Смена сторон · {TEAMS.a.tag} {sideOf(1).a.toUpperCase()} → {sideOf(HALF + 1).a.toUpperCase()}</text>
          {GMx === 'rk' ? <>
            {RS.map((q, i) => { const v = rk(i), bw = Math.min(18, PW / N * 0.5), y0 = Y(0), y1 = Y(v)
              return <g key={q.n}><rect x={Xc(q.n) - bw / 2} y={Math.min(y0, y1) - (v === 0 ? 1 : 0)} width={bw} height={Math.max(2, Math.abs(y1 - y0))} rx={3} className={'cst15__bar ' + (v > 0 ? 'is-up' : v < 0 ? 'is-dn' : 'is-0') + (hov === q.n ? ' is-on' : '')} />
                {v !== 0 && <text x={Xc(q.n)} y={v > 0 ? y1 - 5 : y1 + 13} textAnchor="middle" className={'cst15__v ' + (v > 0 ? 'is-up' : 'is-dn')}>{v > 0 ? '+' + v : '+' + -v}</text>}</g> })}
          </> : GMx === 'race' ? <>
            <path d={step((i) => (i < 0 ? 0 : cum[i].a))} className="map-graph__ln" stroke="var(--w-up)" />
            <path d={step((i) => (i < 0 ? 0 : cum[i].b))} className="map-graph__ln" stroke="var(--w-down)" />
            {RS.map((q, i) => <g key={q.n}><circle cx={Xc(q.n)} cy={Y(q.win === 'a' ? cum[i].a : cum[i].b)} r={hov === q.n ? 5 : 3.2} className={'cst51__pt ' + (q.win === 'a' ? 'is-up' : 'is-dn')} /></g>)}
            {(['a', 'b'] as Team[]).map((t) => { const v = t === 'a' ? score[0] : score[1]; return <g key={t}><text x={X(RS.length) + 6} y={Y(v) + (t === 'a' && score[0] === score[1] ? -6 : 4)} className={'cst12__end ' + (t === 'a' ? 'is-up' : 'is-dn')}>{v}</text></g> })}
          </> : <>
            <path d={step(val) + ` V${MID} H${X(0)} Z`} fill="url(#cst12-up)" clipPath="url(#cst12-a)" /><path d={step(val) + ` V${MID} H${X(0)} Z`} fill="url(#cst12-dn)" clipPath="url(#cst12-b)" />
            <path d={step(val)} className="map-graph__ln" stroke="var(--w-up)" clipPath="url(#cst12-a)" /><path d={step(val)} className="map-graph__ln" stroke="var(--w-down)" clipPath="url(#cst12-b)" />
            <path d={step(val)} className="cst12__zero" clipPath="url(#cst12-z)" />
            {RS.map((q, i) => <circle key={q.n} cx={Xc(q.n)} cy={Y(val(i))} r={hov === q.n ? 5 : 3.2} className={'cst51__pt ' + (q.win === 'a' ? 'is-up' : 'is-dn')} />)}
            <text x={X(RS.length) + 6} y={Y(lead) + 4} className={'cst12__end ' + (lead > 0 ? 'is-up' : lead < 0 ? 'is-dn' : '')}>{lead > 0 ? '+' + lead : lead < 0 ? '+' + -lead : '0'}</text>
          </>}
          {LV != null && GMx !== 'rk' && <circle cx={Xc(LV)} cy={GMx === 'race' ? Y(score[0]) : Y(lead)} r={5} className="cst51__live" />}
          {hov != null && <line x1={Xc(hov)} x2={Xc(hov)} y1={TOP - 14} y2={TOP + H + 22} className="cst51__guide" />}
          {Array.from({ length: N }, (_, i) => i + 1).map((n) => <text key={n} x={Xc(n)} y={TOP + H + 30 + 16} textAnchor="middle" className={n > (LV ?? RS.length) ? 'cst51__ax is-next' : 'cst51__ax'}>{n}</text>)}
        </svg>}
        {W0 > 0 && RS.map((q) => <span key={q.n} className={'cst51__ic cs-' + sideOf(q.n)[q.win] + (V >= 61 && fin && q.win !== (score[0] > score[1] ? 'a' : 'b') ? ' is-dim' : '')} style={{ left: Xc(q.n), top: TOP + H + 8 }} title={REASON[q.reason]}><RoundIc reason={q.reason} s={13} /></span>)}
        {W0 > 0 && V >= 61 && GMx === 'rk' && [5, 0, -5].map((v) => <span key={v} className={'cst16__ax' + (v > 0 ? ' is-up' : v < 0 ? ' is-dn' : '')} style={{ top: Y(v) }}>{v !== 0 && (V >= 62 ? <small>{TEAMS[v > 0 ? 'a' : 'b'].tag}</small> : <TeamLogo team={TEAM_OD[v > 0 ? 'a' : 'b']} size={16} />)}<b className="num">{v === 0 ? '0' : '+5'}</b></span>)}
        {W0 > 0 && V < 61 && GMx !== 'race' && <span className="cst12__lg cst12__lg--a" style={{ top: TOP }}><TeamLogo team={TEAM_OD.a} size={16} /></span>}
        {W0 > 0 && V < 61 && GMx !== 'race' && <span className="cst12__lg cst12__lg--b" style={{ top: TOP + H - 16 }}><TeamLogo team={TEAM_OD.b} size={16} /></span>}
        {W0 > 0 && RS.map((q) => <button key={q.n} type="button" className="cst51__hit" style={{ left: X(q.n - 1), width: PW / N, height: TOP + H + 30 + AX }} onMouseEnter={() => setHov(q.n)} onClick={() => setCs({ view: 'map', round: q.n, live: false, hover: null })} aria-label={`Раунд ${q.n}`} />)}
        {r && (() => { const x = Xc(r.n), left = x > W - 300 ? x - 292 : x + 14, i = r.n - 1, [ka, kb] = killsOf(r), ea = equip(r.n, 'a', RS), eb = equip(r.n, 'b', RS), w = r.win
          const d = cum[i].a - cum[i].b, dk = cum[i].ka - cum[i].kb
          return (
            <div className="cst51__tip tt-b" style={{ left, top: TOP }}>
              <div className="cst51__tip-hd"><b>Раунд {r.n}</b><small>{REASON[r.reason]}</small><span className={'cs-' + sideOf(r.n)[w]}><RoundIc reason={r.reason} s={14} /></span></div>
              <table><thead><tr><th /><th className={w === 'a' ? 'is-w' : ''}><TeamLogo team={TEAM_OD.a} size={16} />{TEAMS.a.tag}</th><th className={w === 'b' ? 'is-w' : ''}><TeamLogo team={TEAM_OD.b} size={16} />{TEAMS.b.tag}</th></tr></thead>
                <tbody>
                  <tr><td>Счёт</td><td className="num">{r.score[0]}</td><td className="num">{r.score[1]}</td></tr>
                  <tr><td>Убийств в раунде</td><td className="num">{ka}</td><td className="num">{kb}</td></tr>
                  <tr><td>Убийств за карту</td><td className="num">{cum[i].ka}</td><td className="num">{cum[i].kb}</td></tr>
                  <tr><td>Экипировка</td><td className="num">{money(ea)}</td><td className="num">{money(eb)}</td></tr>
                  <tr><td>Закуп</td><td>{buyShort(ea)}</td><td>{buyShort(eb)}</td></tr>
                </tbody></table>
              <small className="cst51__tip-ft">{GMx === 'kills' ? (dk ? `${dk > 0 ? TEAMS.a.tag : TEAMS.b.tag} впереди на ${Math.abs(dk)} ${unit}` : 'Убийств поровну') : d ? `${d > 0 ? TEAMS.a.tag : TEAMS.b.tag} впереди на ${Math.abs(d)} ${Math.abs(d) === 1 ? 'раунд' : Math.abs(d) < 5 ? 'раунда' : 'раундов'}` : 'Поровну'}</small>
            </div>) })()}
      </div>
    </section>)
}

export function CsTable12() {
  const { cols, s } = useCols51(), { score, RS, LV, fin, side: live } = useMapData()
  const side = fin ? sideOf(RS.length) : live
  const half = (x: Team) => <DataTable label={TEAMS[x].name} rows={PLAYERS.filter((p) => p.team === x)} rowKey={(p) => p.nick} columns={cols} sort={DEF51} onRowClick={(p) => setCs({ focus: s.focus === p.nick ? null : p.nick })} />
  return (
    <div className={'cst cst--v51 cst--v7' + (V >= 62 ? ' cst--v62' : '')}>
      <FactChart />
      <ScoreBar score={score} side={side} mid={fin ? <><small>Inferno</small><b className="csb-clk">Итог</b></> : <><small>Dust2</small><b className="csb-clk">Раунд {LV}</b></>} />
      <div className="cst51__boards">{half('a')}{half('b')}</div>
    </div>)
}

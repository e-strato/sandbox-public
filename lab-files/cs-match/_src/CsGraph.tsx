/** Лаба cs-match v5 (186-19): центр вкладки карты CS2 вместо графика золота — как HLTV Game log (дирижёр 30.11: «карта интерактивная, лог один в один как в CS, с иконками»).
 *  Сверху — счёт карты со сторонами и время раунда (после закладки — таймер бомбы красным); слева — лента событий раунда (новые сверху): убийства с иконками оружия
 *  и пометками (в голову, через дым, прострел, без прицела, вслепую), закладка и разминирование, «Раунд окончен», факты про игроков; справа — радар Mirage: игроки по позициям
 *  с оружием над головой, мёртвые — крестом, бомба. Снизу — строка игроков: HP, K A D, деньги. Иконки — из CS2 (киллфид, через lexogrine HUD).
 *  Клик: событие в ленте → радар в этот момент, линия от убийцы к жертве; игрок на радаре или в строке → выделен везде; «В эфир» — обратно к живому раунду.
 *  Встаёт вместо MapGraph (алиас сборки) — шапка страницы, вкладки карт и всё остальное — наша страница матча v35. ‼️ Данные — пример (csRound.ts). */
import { useMemo, type CSSProperties } from 'react'
import { TeamLogo } from '@/atoms/TeamLogo'
import { NADES, PLAYERS, R17, ROUNDS, LIVE_ROUND, ROUND_LEN, BOMB_LEN, PLANT, TEAMS, MAP_NAME, REASON, WEAPON_NAME, STATS, sideOf, posAt, hpAt, pastRound, teamOfNick, type Ev, type Team } from './csRound'
import { useCs, setCs, goLive } from './csStore'
import './cs.css'

export const TEAM_OD: Record<Team, number> = { a: 9572001, b: 7119388 }   // в базе лабы эти команды переименованы в FaZe Clan и The MongolZ (page.html)
export const ico = (path: string, size: number, w = size): CSSProperties => ({ width: w, height: size, WebkitMaskImage: `url(../img/${path}.svg)`, maskImage: `url(../img/${path}.svg)` })
export const Wpn = ({ w, h = 14 }: { w: string; h?: number }) => <i className="csi csi--w" style={ico('w/' + w, h, h * 2.6)} title={WEAPON_NAME[w]} />
export const Ic = ({ n, s = 14, title }: { n: string; s?: number; title?: string }) => <i className="csi" style={ico('i/' + n, s)} title={title} />
/** радар показан с зумом 118 % (поля картинки срезаны) — пересчёт % картинки в % блока */
const z = (v: number) => v * 1.18 - 9
const mmss = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`

/** Раунд, который смотрим: события и где кто стоит в секунду t */
export function useRoundView() {
  const s = useCs()
  const live = s.round === LIVE_ROUND
  const past = useMemo(() => (live ? null : pastRound(s.round)), [s.round, live])
  const ev: Ev[] = live ? R17 : past!.ev
  const t = live ? (s.hover != null ? ev[s.hover].t : s.t) : s.hover != null ? ev[s.hover].t : 999
  const side = sideOf(s.round)
  const score: [number, number] = live ? (ev.find((e) => e.kind === 'over' && e.t <= t) as { score: [number, number] } | undefined)?.score ?? [9, 7] : ROUNDS[s.round - 1].score
  return { s, live, ev, t, side, score, past }
}
export const nickCls = (nick: string, side: Record<Team, 'ct' | 't'>) => 'cs-' + side[teamOfNick(nick)]

export function MapGraph() {
  const { s, live, ev, t, side, score, past } = useRoundView()
  const shown = ev.map((e, i) => ({ e, i })).filter(({ e }) => e.t <= t).reverse()
  const over = ev.find((e) => e.kind === 'over' && e.t <= t)
  const planted = ev.find((e) => e.kind === 'plant' && e.t <= t)
  const clock = over ? null : planted ? Math.max(1, BOMB_LEN - (t - planted.t)) : ROUND_LEN - t
  const focusEv = s.hover != null ? ev[s.hover] : null
  const pos = (nick: string) => past ? past.pos[nick] : posAt(nick, t)
  const killer = focusEv?.kind === 'kill' ? focusEv : null
  const team = (x: Team, right?: boolean) => (
    <span className={'csg-hd__t cs-' + side[x] + (right ? ' is-r' : '')}><TeamLogo team={TEAM_OD[x]} size={22} /><b>{TEAMS[x].tag}</b><em className="num">{score[x === 'a' ? 0 : 1]}</em><i className="cs-side">{side[x].toUpperCase()}</i></span>)
  return (
    <div className="csg">
      <header className="csg-hd">
        {team('a')}
        <span className="csg-hd__mid">
          {clock == null ? <b>{REASON[(over as { reason: keyof typeof REASON }).reason]}</b>
            : <b className={'num' + (planted ? ' is-bomb' : '')}>{planted && <Ic n="icon_bomb_default" s={14} />}{mmss(clock)}</b>}
          <small>Раунд {s.round} · {MAP_NAME}</small>
        </span>
        {team('b', true)}
      </header>
      <div className="csg-body">
        <ol className="csg-feed" aria-label="События раунда">
          {shown.map(({ e, i }) => <FeedItem key={i} e={e} i={i} side={side} on={s.hover === i} focus={s.focus} />)}
          {live && <li className="csg-ev csg-ev--prev" onClick={() => setCs({ round: 16, live: false, hover: null })}>Раунд 16 — {TEAMS.a.tag} · {REASON.elim} · 9:7 ›</li>}
        </ol>
        <div className="csg-map" onMouseLeave={() => setCs({ hover: null })}>
          <img src="../img/map/mirage.png" alt={'Радар ' + MAP_NAME} draggable={false} />
          {live && NADES.filter(([a, b]) => t >= a && t <= b).map(([a, , at, k]) => <span key={a + k} className={'csg-nade csg-nade--' + k} style={{ left: z(at[0]) + '%', top: z(at[1]) + '%' }} title={k === 'smoke' ? 'Дым' : 'Молотов'} />)}
          {planted && <span className="csg-bomb" style={{ left: z(PLANT.at[0]) + '%', top: z(PLANT.at[1]) + '%' }}><Ic n={over && (over as { reason: string }).reason === 'bomb' ? 'icon_bomb_explosion_default' : 'icon_bomb_default'} s={16} title="Бомба" /></span>}
          {killer && (() => { const a = pos(killer.killer), b = pos(killer.victim)
            return <svg className="csg-shot" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1={z(a[0])} y1={z(a[1])} x2={z(b[0])} y2={z(b[1])} /></svg> })()}
          {PLAYERS.map((p) => { const [x, y] = pos(p.nick), hp = past ? (past.ev.some((e) => e.kind === 'kill' && e.victim === p.nick) ? 0 : 100) : hpAt(p.nick, t, ev)
            const hot = s.focus === p.nick || killer?.killer === p.nick || killer?.victim === p.nick
            return (
              <button key={p.nick} type="button" className={'csg-p cs-' + side[p.team] + (hp ? '' : ' is-dead') + (hot ? ' is-hot' : '')} style={{ left: z(x) + '%', top: z(y) + '%' }}
                onClick={() => setCs({ focus: s.focus === p.nick ? null : p.nick })} title={`${p.nick} · ${hp ? hp + ' HP · ' + WEAPON_NAME[STATS[p.nick].weapon] : 'убит'}`}>
                {hp ? <><Wpn w={STATS[p.nick].weapon} h={8} /><span className="csg-p__a">{p.nick.slice(0, 2)}</span></> : <span className="csg-p__x" />}
                {hot && <span className="csg-p__n">{p.nick}</span>}
              </button>)
          })}
          <div className="csg-ctl">
            {s.live ? <span className="csg-live">В эфире</span> : <button type="button" className="csg-btn" onClick={goLive}>● В эфир</button>}
            {live && <button type="button" className="csg-btn" onClick={() => s.live ? setCs({ live: false }) : setCs({ live: true, t: s.liveT })} title={s.live ? 'Пауза' : 'Дальше'}>{s.live ? '❚❚' : '▶'}</button>}
          </div>
        </div>
      </div>
    </div>)
}

function FeedItem({ e, i, side, on, focus }: { e: Ev; i: number; side: Record<Team, 'ct' | 't'>; on: boolean; focus: string | null }) {
  const set = { onMouseEnter: () => setCs({ hover: i }), onClick: () => setCs({ hover: i, live: false }) }
  const nm = (n: string) => <b className={nickCls(n, side)}>{n}</b>
  if (e.kind === 'kill') {
    const mine = focus && (e.killer === focus || e.victim === focus)
    return (
      <li className={'csg-ev csg-ev--kill ' + nickCls(e.killer, side) + (on ? ' is-on' : '') + (focus && !mine ? ' is-dim' : '')} {...set}>
        {nm(e.killer)}{e.assist && <> + {nm(e.assist)}</>}
        {e.blind && <Ic n="icon_blind" title="Вслепую" />}
        <Wpn w={e.weapon} h={16} />
        {e.noscope && <Ic n="noscope" title="Без прицела" />}{e.smoke && <Ic n="smoke_kill" title="Через дым" />}{e.wall && <Ic n="wallbang" title="Прострел" />}{e.hs && <Ic n="headshot" title="В голову" />}
        {nm(e.victim)}
      </li>)
  }
  if (e.kind === 'over') return <li className={'csg-ev csg-ev--over cs-' + side[e.win] + (on ? ' is-on' : '')} {...set}>Раунд окончен — {TEAMS[e.win].tag} ({side[e.win].toUpperCase()}) <b className="num">{e.score[0]}:{e.score[1]}</b> · <em>{REASON[e.reason]}</em></li>
  if (e.kind === 'plant') return <li className={'csg-ev csg-ev--bomb' + (on ? ' is-on' : '')} {...set}><Ic n="icon_bomb_default" />{nm(e.who)} заложил бомбу</li>
  if (e.kind === 'defuse') return <li className={'csg-ev csg-ev--bomb' + (on ? ' is-on' : '')} {...set}><Ic n="icon_defuse_default" />{nm(e.who)} разминирует</li>
  if (e.kind === 'fact') return <li className="csg-ev csg-ev--fact">{e.text}</li>
  return <li className={'csg-ev csg-ev--start' + (on ? ' is-on' : '')} {...set}>Раунд начался</li>
}

/** Строка игроков под радаром (как HLTV; v6 — блоком под центром, на месте строки команд Dota): аватар с HP, K A D, деньги; мёртвый — бледный */
export function Players({ t, ev, side, focus, past }: { t: number; ev: Ev[]; side: Record<Team, 'ct' | 't'>; focus: string | null; past: boolean }) {
  const row = (x: Team) => (
    <div className={'csg-pl cs-' + side[x]}>
      {PLAYERS.filter((p) => p.team === x).map((p) => { const hp = past ? (ev.some((e) => e.kind === 'kill' && e.victim === p.nick) ? 0 : 100) : hpAt(p.nick, t, ev), st = STATS[p.nick]
        const k = ev.filter((e) => e.kind === 'kill' && e.killer === p.nick && e.t <= t).length, d = hp ? 0 : 1
        return (
          <button key={p.nick} type="button" className={'csg-pl__p' + (hp ? '' : ' is-dead') + (focus === p.nick ? ' is-hot' : '')} onClick={() => setCs({ focus: focus === p.nick ? null : p.nick })}>
            <span className="csg-pl__a">{p.nick.slice(0, 2)}{!hp && <Ic n="icon_skull_default" s={14} />}</span>
            <span className="csg-pl__info">
              <b>{p.nick}</b>
              <span className="csg-pl__hp"><i style={{ width: hp + '%' }} className={hp < 30 ? 'is-low' : ''} /><em className="num">{hp}</em></span>
              <span className="csg-pl__eq">{hp ? <Wpn w={st.weapon} h={11} /> : null}<small className="num">${st.money.toLocaleString('ru-RU')}</small></span>
              <span className="csg-pl__kad num"><span>{st.k + k}<small>K</small></span><span>{st.a}<small>A</small></span><span>{st.d + d}<small>D</small></span></span>
            </span>
          </button>)
      })}
    </div>)
  return <div className="csg-pls">{row(side.a === 'ct' ? 'a' : 'b')}{row(side.a === 'ct' ? 'b' : 'a')}</div>
}

/** v6: строка игроков — на месте строки команд Dota (MapTeams, алиас сборки), под центром */
export function MapTeams() {
  const { s, ev, t, side, past } = useRoundView()
  return <Players t={t} ev={ev} side={side} focus={s.focus} past={!!past} />
}

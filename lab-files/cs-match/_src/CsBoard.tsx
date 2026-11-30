/** Лаба cs-match v5 (186-19): блок под центром вместо строки команд Dota — табло как у HLTV Scoreboard (дирижёр 30.11: «вот это начальнику понравилось, мне тоже»).
 *  Сверху — команда за CT, снизу — за T; между ними лента раундов: иконка — в строке победителя, цветом его стороны (череп — все убиты, взрыв — бомба, кусачки — обезвредили, часы — время).
 *  Клик по раунду — центр показывает этот раунд (лента и радар); идущий раунд — рамкой. Клик по игроку — выделен везде.
 *  v6 (дирижёр 30.11: «страница не скроллится, как с Дотой; таблицу — в правую колонку»): виджет правой колонки вместо «Медиа» (MatchMedia, алиас сборки), колонки ужаты под 360. */
import { TeamLogo } from '@/atoms/TeamLogo'
import { Widget } from '@/atoms/Widget'
import { PLAYERS, ROUNDS, LIVE_ROUND, TEAMS, MAP_NAME, REASON, STATS, sideOf, type Team } from './csRound'
import { setCs, goLive } from './csStore'
import { useRoundView, TEAM_OD, Ic } from './CsGraph'

const ICON = { elim: 'icon_skull_default', bomb: 'icon_bomb_explosion_default', defuse: 'icon_defuse_default', time: '' } as const
const Clock = () => <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v5.4l3.6 2.1-1 1.7L11 13.5V7Z" /></svg>

export function MatchMedia() {
  const { s, score } = useRoundView()
  const side = sideOf(s.round), now = sideOf(LIVE_ROUND)
  const table = (x: Team) => (
    <div className={'csb-t cs-' + now[x]}>
      <div className="csb-hd"><span className="csb-name"><TeamLogo team={TEAM_OD[x]} size={18} />{TEAMS[x].name}</span>
        <span title="Убийства (в голову)">K</span><span title="Помощь">A</span><span title="Смерти">D</span><span>ADR</span><span>KAST</span></div>
      {PLAYERS.filter((p) => p.team === x).map((p) => { const t = STATS[p.nick]
        return (
          <button key={p.nick} type="button" className={'csb-r' + (s.focus === p.nick ? ' is-hot' : '')} onClick={() => setCs({ focus: s.focus === p.nick ? null : p.nick })}>
            <b>{p.nick}</b><span className="num" title={`в голову ${t.hs}`}>{t.k}</span><span className="num">{t.a}</span><span className="num">{t.d}</span><span className="num">{Math.round(t.adr)}</span><span className="num">{Math.round(t.kast)}%</span>
          </button>)
      })}
    </div>)
  const ctTeam: Team = now.a === 'ct' ? 'a' : 'b', tTeam: Team = ctTeam === 'a' ? 'b' : 'a'
  const strip = (x: Team) => (
    <div className="csb-strip__row">
      {Array.from({ length: 24 }, (_, i) => { const r = ROUNDS[i], n = i + 1, live = n === LIVE_ROUND
        return (
          <button key={n} type="button" disabled={!r && !live} className={'csb-c' + (i === 12 ? ' is-half' : '') + (n === s.round ? ' is-sel' : '') + (live ? ' is-live' : '')}
            onClick={() => live ? goLive() : setCs({ round: n, live: false, hover: null })} title={r ? `Раунд ${n} · ${TEAMS[r.win].tag} · ${REASON[r.reason]} · ${r.score[0]}:${r.score[1]}` : live ? `Раунд ${n} · идёт` : undefined}>
            {r && r.win === x && <span className={'cs-' + sideOf(n)[x]}>{r.reason === 'time' ? <Clock /> : <Ic n={ICON[r.reason]} s={11} />}</span>}
          </button>)
      })}
    </div>)
  return (
    <Widget title="Табло" icon="wd-chart" tone="blue" fluid className="csb-w">
    <section className="csb">
      <div className="csb-top"><span>R: {s.round} · {MAP_NAME}</span><b className="num"><em className={'cs-' + side.a}>{score[0]}</em>:<em className={'cs-' + side.b}>{score[1]}</em></b><span>{s.round === LIVE_ROUND ? 'Идёт' : 'Сыгран'}</span></div>
      {table(ctTeam)}
      <div className="csb-strip" aria-label="Раунды карты">{strip(ctTeam)}{strip(tTeam)}</div>
      {table(tTeam)}
    </section>
    </Widget>)
}

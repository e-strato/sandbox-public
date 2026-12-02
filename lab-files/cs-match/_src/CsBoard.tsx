/** Лаба cs-match (186-19): правая колонка страницы матча CS2 — вместо «Медиа» (MatchMedia, алиас сборки). v5–v7 — old/CsBoard-v7.tsx.
 *  v8–v10 (дирижёр 30.11 по v7: «таблицы в правой колонке лежат не по правилам таблицы — аккуратнее»): табло — наша таблица TableWidget (ядро, правила таблиц):
 *  «Игрок» — фото и ник, подпись — команда и сторона; K — главная цифра; A, D, ADR, KAST плашкой; команды — двумя зонами с чертой (сортировка по умолчанию — CT первыми).
 *  Над табло — виджет «Раунды»: лента раундов как у HLTV (иконка — в строке победителя, цветом его стороны), клик — центр показывает раунд. В v9 лента — под центром, здесь только табло. */
import { Widget } from '@/atoms/Widget'
import { TableWidget, type Column, type SortState } from '@/common/DataTable'
import { PLAYERS, STATS, LIVE_ROUND, TEAMS, MAP_NAME, sideOf, type Player } from './csRound'
import { setCs } from './csStore'
import { RoundStrip, V, useRoundView } from './CsGraph'
import { CsPred } from './CsPred'
import { MatchMedia as Media, type MediaItem } from '@/engine/match/MatchMedia/v1/MatchMedia'

const DEF: SortState = { key: 'who', dir: 1 }

/** v64: медиа — моменты этой серии CS (у Доты там PARIVISION и Рошан) ‼️ пример */
const CS_MEDIA: MediaItem[] = [
  { kind: 'moment', tag: 'Map 1', time: '13:9', title: 'FaZe берут свой Mirage', sub: 'jcobbb — 27 убийств', c1: '#2dd4bf', c2: '#7c5cff' },
  { kind: 'moment', tag: 'Map 2', time: '10:13', title: 'MongolZ сравнивают на Inferno', sub: 'bLitz — эйс в 21-м раунде', c1: '#c9ced6', c2: '#7c5cff' },
  { kind: 'moment', tag: 'Map 3', time: 'R16', title: 'frozen — клатч 1 на 2', sub: 'FaZe ведут на Dust2 9:7', c1: '#c9ced6', c2: '#2dd4bf' },
  { kind: 'fact', tag: 'Факт', title: 'FaZe — 4 из 5 серий на IEM Cologne', sub: 'Mirage — 71 % побед за 3 месяца', c1: '#2dd4bf', c2: '#7c5cff' },
]
export function MatchMedia(_: { state?: unknown }) {
  const { s, score } = useRoundView()
  const now = sideOf(LIVE_ROUND)
  // CT — первыми (как у HLTV); внутри команды — по убийствам
  const ord = (p: Player) => (now[p.team] === 'ct' ? 0 : 1000) - STATS[p.nick].k
  const cols: Column<Player>[] = [
    { key: 'who', label: 'Игрок', pin: true, width: 150, sort: ord,
      cell: (p) => ({ start: { t: 'photo', player: 'cs-' + p.nick }, main: { t: 'text', text: p.nick, sub: `${TEAMS[p.team].tag} · ${now[p.team].toUpperCase()}` } }) },
    { key: 'k', phoneWidth: 30, label: 'K', width: 34, sort: (p) => STATS[p.nick].k, cell: (p) => ({ main: { t: 'num', value: STATS[p.nick].k, main: true } }) },
    { key: 'a', phoneWidth: 28, label: 'A', width: 30, sort: (p) => STATS[p.nick].a, cell: (p) => ({ main: { t: 'num', value: STATS[p.nick].a } }) },
    { key: 'd', phoneWidth: 28, label: 'D', width: 30, sort: (p) => STATS[p.nick].d, cell: (p) => ({ main: { t: 'num', value: STATS[p.nick].d } }) },
    { key: 'adr', phoneWidth: 36, label: 'ADR', width: 40, sort: (p) => STATS[p.nick].adr, cell: (p) => ({ main: { t: 'num', value: Math.round(STATS[p.nick].adr) } }) },
    { key: 'kast', phoneWidth: 48, label: 'KAST', width: 50, sort: (p) => STATS[p.nick].kast, cell: (p) => ({ main: { t: 'pct', value: Math.round(STATS[p.nick].kast) } }) },
  ]
  const tTeam = now.a === 'ct' ? 'b' : 'a'
  return (
    <>
      {V >= 41 && <CsPred />}
      {V >= 46 && <Media state="live" items={V >= 64 ? CS_MEDIA : undefined} />}
      {V !== 9 && V < 41 && (
        <Widget title="Раунды" icon="wd-history" tone="blue" fluid className="csw-rounds"
          actions={<span className="csw-sc num">{MAP_NAME} · <b>{score[0]}:{score[1]}</b></span>}>
          <div className="csw-pad"><RoundStrip size={12} /></div>
        </Widget>)}
      {V < 45 && <TableWidget title="Табло" sub={`Раунд ${s.round}`} rows={PLAYERS} rowKey={(p) => p.nick} columns={cols} def={DEF} narrow
        zones={{ zones: [{ after: 5, label: TEAMS[tTeam].name }] }}
        onRowClick={(p) => setCs({ focus: s.focus === p.nick ? null : p.nick })} />}
    </>)
}

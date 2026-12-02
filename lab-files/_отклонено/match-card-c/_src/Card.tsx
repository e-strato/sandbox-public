/** Лаба match-card-c (195-1): карточка матча расписания во всех состояниях, под Dota 2 / CS2 / LoL.
 *  Основа — карточка продукта (ui/src/engine/schedule/MatchCard v2): слева чёрная подложка (турнир, две команды, колонки), низ — статус и кнопки, справа — время крупно.
 *  Новое: середина ряда команд говорит, что сейчас происходит (вето, драфт, сторона, ход карты, итог по картам), справа — главное число состояния,
 *  статус внизу — цветом по смыслу (идёт — красный, пауза / задержка / перенос — жёлтый, отмена — красный приглушённый). */
import type { CSSProperties, ReactNode } from 'react'
import { Button } from '@/atoms/Button'
import { HeroIcon } from '@/atoms/HeroIcon'
import { SIcon } from '@/engine/schedule/icons'
import { GAME, VETO, VETO_STEP, DRAFT_DOTA, DRAFT_LOL, DONE, type Game, type St, type Team } from './data'

const nd = <span className="cc__nd">—</span>
const BEFORE: St[] = ['soon', 'tbd', 'standin', 'roster', 'delay', 'moved']
const LIVE: St[] = ['live', 'event', 'pause', 'break']
const TBD_B: Record<Game, string> = { dota: 'Победитель Falcons — Liquid', cs: 'Победитель Vitality — MOUZ', lol: 'Победитель Gen.G — BLG' }
const STANDIN: Record<Game, string> = { dota: 'Larl вместо Collapse', cs: 'B1ad3 вместо jL', lol: 'Smash вместо Gumayusi' }
const ROSTER: Record<Game, string> = { dota: '+ Nightfall · − Saksa', cs: '+ frozen · − karrigan', lol: '+ Hans Sama · − Mikyx' }
const EVENT: Record<Game, string> = { dota: 'Рошан у Team Spirit · Aegis ещё 4:58', cs: 'Пистолетный раунд · начало 2-й половины', lol: 'Барон у T1 · бафф ещё 2:40' }
const PAUSE: Record<Game, string> = { dota: 'У игрока Tundra пропала связь · ждём переподключения', cs: 'У игрока FaZe пропала связь · ждём переподключения', lol: 'Техническая пауза · проблема с клиентом у G2' }

/** Тон статуса: live — красный, warn — жёлтый, stop — отмена, on — идёт подготовка (белый), dim — прошёл */
const TONE: Record<St, string> = { soon: '', tbd: '', standin: 'warn', roster: '', delay: 'warn', moved: 'warn', veto: 'on', side: 'on', live: 'live', event: 'live', pause: 'warn', break: 'on', done: 'dim', wo: 'dim', cancel: 'stop' }
const STATUS: Record<St, (g: Game) => string> = {
  soon: () => 'Скоро', tbd: () => 'Ждём соперника', standin: () => 'Скоро · замена в составе', roster: () => 'Скоро · новый состав на турнир',
  delay: () => 'Задержка ~1,5 ч', moved: () => 'Перенесён', veto: (g) => (g === 'cs' ? 'Вето карт' : 'Драфт'), side: () => 'Выбор стороны',
  live: () => 'Идёт', event: () => 'Идёт', pause: () => 'Пауза', break: () => 'Перерыв', done: () => 'Завершён', wo: () => 'Техническая победа', cancel: () => 'Отменён',
}

function Logo({ t, size = 28 }: { t: Team; size?: number }) {
  return t.logo ? <img className="cc__logo" src={t.logo} alt="" width={size} height={size} /> : <span className="cc__mono" style={{ width: size, height: size }}>{t.tag}</span>
}
const Form = ({ f }: { f: ('w' | 'l')[] }) => <span className="cc__form">{f.map((x, i) => <i key={i} className={x === 'w' ? 'is-w' : 'is-l'} />)}</span>
const Side = ({ g, i, children }: { g: Game; i: 0 | 1; children?: ReactNode }) => <span className="cc__side" style={{ '--sd': `var(${GAME[g].sideVar[i]})` } as CSSProperties}><i />{children ?? GAME[g].side[i]}</span>

/** Колонки справа, как в продукте: Модель · Кэф · Лайв · Ценность */
function Cols({ g, st, i }: { g: Game; st: St; i: 0 | 1 }) {
  const k = GAME[g].odds, ch = Math.round(((1 / k[i]) / (1 / k[0] + 1 / k[1])) * 100), off = st === 'cancel' || st === 'wo' || st === 'tbd' && i === 1
  const lv = LIVE.includes(st) ? (i === 0 ? 64 : 36) : null
  return (<>
    <div className="cc__d cc__c0">{off ? nd : <span className={ch > 50 ? 'is-hi' : undefined}>{ch}<small>%</small></span>}</div>
    <div className="cc__d cc__c1">{off ? nd : k[i].toFixed(2)}</div>
    <div className="cc__d cc__c2">{lv == null ? nd : <span className={lv > 50 ? 'is-hi' : undefined}>{lv}<small>%</small></span>}</div>
    <div className="cc__d cc__c3">{nd}</div>
  </>)
}

/** Середина ряда команды — по строке на команду (ход карты, сторона, замена) */
function MidRow({ g, st, i }: { g: Game; st: St; i: 0 | 1 }): ReactNode {
  if (st === 'standin' && i === 0) return <span className="cc__note is-warn"><b>Замена на матч</b> {STANDIN[g]}</span>
  if (st === 'roster' && i === 1) return <span className="cc__note"><b>Состав на турнир</b> {ROSTER[g]}</span>
  if (st === 'side') {
    if (g === 'cs') return i === 0 ? <span className="cc__note">Пик карты <b>Mirage</b> — сторону выбирает соперник</span> : <span className="cc__wait"><i />Выбирают сторону</span>
    if (g === 'dota') return i === 0 ? <span className="cc__note">Взяли <b>первый пик</b></span> : <span className="cc__wait"><i />Выбирают сторону</span>
    return i === 0 ? <span className="cc__wait"><i />Выбирают сторону</span> : <span className="cc__note">Сторону выберет соперник</span>
  }
  if (st === 'live' || st === 'event' || st === 'pause') {
    if (g === 'cs') return <div className="cc__lv cc__lv--cs"><Side g={g} i={i} /><span>${i ? '11.8k' : '24.3k'}</span><span className={i ? undefined : 'is-hi'}>{i ? 2 : 4}<small>/5</small></span></div>
    if (g === 'dota') return <div className="cc__lv"><span className={i ? undefined : 'is-hi'}>{i ? 14 : 22}</span><span>{i ? '31.4k' : '38.9k'}</span><span>{i ? 5 : 8}</span><span className={i ? undefined : 'is-hi'}>{i ? '' : '+7.5k'}</span></div>
    return <div className="cc__lv"><span className={i ? undefined : 'is-hi'}>{i ? 6 : 11}</span><span>{i ? '33.0k' : '37.2k'}</span><span>{i ? 2 : 5}</span><span className={i ? undefined : 'is-hi'}>{i ? 1 : 3}</span></div>
  }
  return null
}
/** Подписи над серединой (у хода карты) */
function MidHead({ g, st }: { g: Game; st: St }): ReactNode {
  if (st !== 'live' && st !== 'event' && st !== 'pause') return null
  const h = g === 'cs' ? ['Сторона', 'Деньги', 'Живы'] : g === 'dota' ? ['Убийства', 'Золото', 'Башни', 'Перевес'] : ['Убийства', 'Золото', 'Башни', 'Драконы']
  return <div className={'cc__lvh' + (g === 'cs' ? ' cc__lv--cs' : '')}>{h.map((x) => <span key={x}>{x}</span>)}</div>
}

/** Середина на обе строки: вето, драфт, перерыв, итог по картам, причина задержки / переноса / отмены */
function MidSpan({ g, st }: { g: Game; st: St }): ReactNode {
  const G = GAME[g]
  if (st === 'veto' && g === 'cs') return (
    <div className="cc__veto">{VETO.map((v, j) => (
      <span key={j} className={'cc__vt is-' + v.act + (j < VETO_STEP ? ' is-done' : j === VETO_STEP ? ' is-now' : '')}>
        <small>{v.act === 'ban' ? 'Бан' : v.act === 'pick' ? 'Пик' : 'Решающая'}{v.by >= 0 && j <= VETO_STEP ? ' · ' + (v.by ? G.b.tag : G.a.tag) : ''}</small>
        <b>{j <= VETO_STEP || v.act === 'left' ? v.map : '?'}</b>
      </span>))}
    </div>)
  if (st === 'veto') {
    const P = g === 'dota' ? DRAFT_DOTA : DRAFT_LOL, now = 1   // ходит команда B
    return (
      <div className="cc__draft">{[0, 1].map((i) => (
        <div key={i} className="cc__dr">{Array.from({ length: 5 }, (_, j) => {
          const h = P[i][j], cur = i === now && j === P[i].length
          return <span key={j} className={'cc__ds' + (cur ? ' is-now' : '') + (h == null ? ' is-empty' : '')}>
            {h == null ? null : g === 'dota' ? <HeroIcon hero={h as number} size={26} title="" /> : <em>{String(h).slice(0, 3)}</em>}</span>
        })}</div>))}
      </div>)
  }
  if (st === 'break') return (
    <div className="cc__maps">
      <span className="cc__mp is-done"><small>{G.maps[0]}</small><b>{g === 'cs' ? '13:9' : g === 'dota' ? '34:21' : '18:6'}</b><em>{G.a.tag}</em></span>
      <span className="cc__mp is-now"><small>{G.maps[1]}</small><b>через 4:30</b><em>{g === 'cs' ? 'пик FaZe' : 'стороны меняются'}</em></span>
      <span className="cc__mp"><small>{G.maps[2]}</small><b>—</b><em>если 1:1</em></span>
    </div>)
  if (st === 'done') return (
    <div className="cc__maps">{DONE[g].map((m, j) => (
      <span key={j} className="cc__mp is-done"><small>{G.maps[j]} · {m.t}</small><b>{m.s.join(':')}</b><em>{m.s[0] > m.s[1] ? G.a.tag : G.b.tag}</em></span>))}
    </div>)
  if (st === 'delay') return <span className="cc__why is-warn">Предыдущий матч затянулся — начало сдвинулось примерно на 1,5 ч</span>
  if (st === 'moved') return <span className="cc__why is-warn">Перенесён организатором на 4 дек · было 2 дек, 18:00</span>
  if (st === 'wo') return <span className="cc__why">{G.b.name} не вышли на игру — победа присуждена {G.a.name}</span>
  if (st === 'cancel') return <span className="cc__why">Матч отменён: {G.b.name} снялись с турнира</span>
  return null
}
const SPAN: St[] = ['veto', 'break', 'done', 'delay', 'moved', 'wo', 'cancel']

/** Справа — главное число состояния */
function Right({ g, st }: { g: Game; st: St }) {
  const G = GAME[g], lv = (t: string, tone = 'live') => <span className={'cc__rl is-' + tone}><i />{t}</span>
  switch (st) {
    case 'delay': return <div className="cc__w"><s>18:00</s><b className="is-warn">~19:30</b><small>Сегодня · задержка ~1,5 ч</small></div>
    case 'moved': return <div className="cc__w"><s>2 дек · 18:00</s><b>4 дек</b><small>Пт · 18:00</small></div>
    case 'tbd': return <div className="cc__w"><b>21:30</b><small>Сегодня · ждём соперника</small></div>
    case 'veto': return g === 'cs'
      ? <div className="cc__w">{lv('Вето карт', 'on')}<b>{VETO_STEP + 1}<span>/7</span></b><small>Ход {G.b.tag} · старт ~18:10</small></div>
      : <div className="cc__w">{lv('Драфт', 'on')}<b>6<span>/10</span></b><small>{G.maps[0]} · пик {G.b.tag} · 0:21</small></div>
    case 'side': return <div className="cc__w">{lv('Выбор стороны', 'on')}<b>0:25</b><small>{G.maps[0]}{g === 'cs' ? ' · Mirage' : ''}</small></div>
    case 'live': case 'event': return g === 'cs'
      ? <div className="cc__w">{lv('Идёт')}<b>9:6</b><small>Mirage · 2-я половина</small></div>
      : <div className="cc__w">{lv('Идёт')}<b>{g === 'dota' ? '24:13' : '21:47'}</b><small>{G.maps[1]}</small></div>
    case 'pause': return <div className="cc__w">{lv('Пауза', 'warn')}<b className="is-warn">4:12</b><small>{G.maps[1]} · игра стоит</small></div>
    case 'break': return <div className="cc__w">{lv('Перерыв', 'on')}<b>4:30</b><small>до {G.maps[1]}</small></div>
    case 'done': return <div className="cc__w is-dim"><b>2:1</b><small>18:00 · 2 дек</small></div>
    case 'wo': return <div className="cc__w is-dim"><b>W.O.</b><small>Техническая победа</small></div>
    case 'cancel': return <div className="cc__w is-dim"><b>—</b><small>Отменён · был 2 дек, 18:00</small></div>
    default: return <div className="cc__w"><b>18:00</b><small>Сегодня · через 40 мин</small></div>
  }
}

export function Card({ g, st }: { g: Game; st: St }) {
  const G = GAME[g], span = SPAN.includes(st), lose = st === 'done' || st === 'wo' ? 1 : -1
  const series: [ReactNode, ReactNode] = st === 'done' ? [2, 1] : LIVE.includes(st) ? [1, 0] : [nd, nd]
  const team = (i: 0 | 1) => {
    const t = i ? G.b : G.a
    if (st === 'tbd' && i === 1) return <div className="cc__t"><span className="cc__q">?</span><span className="cc__n"><b className="is-tbd">{TBD_B[g]}</b></span></div>
    return (
      <div className={'cc__t' + (lose === i ? ' is-lose' : '')}>
        <Logo t={t} />
        <span className="cc__n"><b>{t.name}</b><Form f={t.form} /></span>
        {st === 'standin' && i === 0 && <span className="cc__tag is-warn">Замена</span>}
        {st === 'roster' && i === 1 && <span className="cc__tag">Новый состав</span>}
      </div>)
  }
  const tone = TONE[st]
  return (
    <article className={'cc' + (st === 'cancel' ? ' is-off' : '') + (LIVE.includes(st) ? ' is-live' : '')} tabIndex={0}>
      <div className="cc__l">
        <div className="cc__g">
          <div className="cc__h">
            <img className="cc__gi" src={G.icon} alt={G.name} title={G.name} width={14} height={14} />
            {G.tourLogo && <img className="cc__tl" src={G.tourLogo} alt="" width={16} height={16} />}
            <span className="cc__tn">{G.tour}</span><span className="cc__bo">Bo3</span><span className="cc__stg">{G.stage}</span>
          </div>
          <div className="cc__lb cc__lb--sk" title="Счёт серии"><SIcon name="skull" size={12} /></div>
          <div className="cc__mh">{!span && <MidHead g={g} st={st} />}</div>
          {['Модель', 'Кэф', 'Лайв', 'Ценность'].map((x, j) => <div key={x} className={'cc__lb cc__c' + j}>{j === 0 && <SIcon name="gear" size={12} />}{j === 1 && <SIcon name="trending" size={12} />}{x}</div>)}
          {[0, 1].map((i) => (
            <div key={i} className="cc__row" style={{ display: 'contents' }}>
              {team(i as 0 | 1)}
              <div className="cc__d cc__d--sc"><b className={lose === i ? 'is-lose' : undefined}>{series[i]}</b></div>
              {span ? (i === 0 ? <div className="cc__span"><MidSpan g={g} st={st} /></div> : null) : <div className="cc__mid">{MidRow({ g, st, i: i as 0 | 1 })}</div>}
              <Cols g={g} st={st} i={i as 0 | 1} />
            </div>))}
        </div>
        {span && <div className="cc__x"><MidSpan g={g} st={st} /></div>}
        {(st === 'event' || st === 'pause') && <div className={'cc__ev is-' + (st === 'pause' ? 'warn' : 'live')}><i />{st === 'pause' ? PAUSE[g] : EVENT[g]}</div>}
        <div className="cc__ft">
          <span className={'cc__st' + (tone ? ' is-' + tone : '')}><i />{STATUS[st](g)}</span>
          {BEFORE.includes(st) && st !== 'moved' && <Button variant="ghost" size="xs" iconOnly title="Напомнить о старте"><SIcon name="bell-off" /></Button>}
          <span className="cc__dt">·</span>
          <span className="cc__tm"><SIcon name="clock" /><span>{st === 'delay' ? '~19:30' : st === 'moved' ? '4 дек, 18:00' : st === 'tbd' ? '21:30' : '18:00'}</span></span>
          <span className="cc__sp0" />
          {st !== 'cancel' && <Button variant="ghost" size="xs" iconOnly title="Трансляция"><SIcon name="tv" /></Button>}
          <Button variant="ghost" size="xs" iconOnly className="cc__ib-x" title="Разбор"><SIcon name="wand" /></Button>
          <Button variant="ghost" size="xs" iconOnly className="cc__ib-x" title="Чат"><SIcon name="chat" /></Button>
        </div>
      </div>
      <div className="cc__r"><Right g={g} st={st} /></div>
    </article>
  )
}

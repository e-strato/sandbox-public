/** Лаба match-states-c (195-1): что меняется в шапке-обложке матча по состоянию — середина строки команд, ярлык у команды, блок-пояснение под обложкой. */
import type { ReactNode } from 'react'
import { GAME, GAME_X, VETO, VETO_NOW, type St } from './states'

const Flip = ({ v, tone }: { v: string; tone?: string }) => (
  <span className={'mcv-flip num' + (tone ? ' mst-flip--' + tone : '')}>{v.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span>)

/** Середина строки команд: время, новое время, «Отменён», «Вето карт», «Выбор стороны» */
export function Kick({ st, score, pre }: { st: St; score: [number, number]; pre: boolean }) {
  const g = GAME()
  let body: ReactNode
  if (!pre) body = <b className="num">{score[0]} : {score[1]}</b>
  else if (st === 'delay') body = <><s className="mst-was num">17:12</s><Flip v="18:40" tone="warn" /><small className="mst-sub is-warn">Задержка ~1,5 ч</small></>
  else if (st === 'moved') body = <><small className="mst-sub mst-sub--top">Пт, 4 дек</small><Flip v="18:00" /><small className="mst-sub is-warn">Перенесён</small></>
  else if (st === 'cancel') body = <><b className="mst-word is-stop">Отменён</b><s className="mst-was num">21 авг · 17:12</s></>
  else if (st === 'veto') body = <><b className="mst-word"><i className="mst-dot" />Вето карт</b><small className="mst-sub">Ход {VETO_NOW + 1} из 7 · FaZe</small></>
  else if (st === 'side') body = <><b className="mst-word"><i className="mst-dot" />Выбор стороны</b><small className="mst-sub">{g === 'cs' ? 'Inferno · выбирает FaZe' : 'Выбирают Nigma Galaxy'}</small></>
  else body = <><Flip v="17:12" /><small className="mst-sub">через 40 мин</small></>
  return <span className="mcv-kick mst-kick">{body}</span>
}

/** Ярлык у команды: замена на матч / новый состав на турнир */
export function TeamBadge({ st, i }: { st: St; i: 0 | 1 }) {
  const x = GAME_X[GAME()]
  if (st === 'standin' && x.standin.team === i) return <span className="mst-tag is-warn">Замена</span>
  if (st === 'roster' && x.roster.team === i) return <span className="mst-tag">Новый состав</span>
  return null
}

/** Под обложкой: пояснение (почему задержка / перенос / отмена, кто кого заменил) или шаги вето и выбора сторон */
export function Notice({ st, a, b }: { st: St; a: string; b: string }) {
  const g = GAME(), x = GAME_X[g], tm = (i: 0 | 1) => (i ? b : a)
  let body: ReactNode = null, tone = ''
  if (st === 'delay') { tone = 'warn'; body = <><b>Начало задерживается</b><span>Предыдущий матч затянулся — старт сдвинулся примерно на 1,5 ч, было 17:12. Время уточним, как только команды выйдут на сервер.</span></> }
  else if (st === 'moved') { tone = 'warn'; body = <><b>Матч перенесён</b><span>Организатор перенёс матч на пятницу, 4 декабря, 18:00 · было 21 августа, 17:12. Прогнозы остаются в силе.</span></> }
  else if (st === 'cancel') { tone = 'stop'; body = <><b>Матч отменён</b><span>Организатор отменил матч: {x.cancel}. Прогнозы по матчу не засчитываются.</span></> }
  else if (st === 'standin') { tone = 'warn'; body = <><b>Замена на этот матч · {tm(x.standin.team)}</b><span><em>{x.standin.in}</em> вместо <em>{x.standin.out}</em> · объявлено за 20 мин до начала, причина не названа</span></> }
  else if (st === 'roster') { body = <><b>Новый состав на турнир · {tm(x.roster.team)}</b><span>{x.roster.plus.map((p) => <em key={p} className="is-in">+ {p}</em>)}{x.roster.minus.map((p) => <em key={p} className="is-out">− {p}</em>)}<span>заявлен 18 августа, до старта турнира</span></span></> }
  else if (st === 'veto') return (
    <div className="pcv-tiles-w mst-w"><div className="mst-steps">
      {VETO.map((v, j) => (
        <span key={j} className={'mst-step is-' + v.act + (j < VETO_NOW ? ' is-done' : j === VETO_NOW ? ' is-now' : '')}>
          <small>{j + 1} · {v.act === 'ban' ? 'Бан' : v.act === 'pick' ? 'Пик' : 'Решающая'}{v.by >= 0 && j <= VETO_NOW ? ' · ' + tm(v.by) : ''}</small>
          <b>{j < VETO_NOW || v.act === 'left' ? v.map : j === VETO_NOW ? 'выбирают…' : '—'}</b>
        </span>))}
    </div></div>)
  else if (st === 'side') return (
    <div className="pcv-tiles-w mst-w"><div className="mst-steps">
      {g === 'cs' ? <>
        <span className="mst-step is-done is-pick"><small>Map 1 · Mirage · пик {a}</small><b><i className="mst-sd is-ct" />{a} CT · <i className="mst-sd is-t" />{b} T</b></span>
        <span className="mst-step is-now"><small>Map 2 · Inferno · пик {b}</small><b>{a} выбирают сторону…</b></span>
        <span className="mst-step is-left"><small>Map 3 · Ancient · решающая</small><b>Сторону решит ножевой раунд</b></span>
      </> : <>
        <span className="mst-step is-done is-pick"><small>Map 1 · у {a} право выбора</small><b>{a} взяли первый пик</b></span>
        <span className="mst-step is-now"><small>Map 1 · сторона</small><b>{b} выбирают: <i className="mst-sd is-rad" />Radiant или <i className="mst-sd is-dire" />Dire…</b></span>
      </>}
    </div></div>)
  if (!body) return null
  return <div className="pcv-tiles-w mst-w"><div className={'mst-note' + (tone ? ' is-' + tone : '')}>{body}</div></div>
}

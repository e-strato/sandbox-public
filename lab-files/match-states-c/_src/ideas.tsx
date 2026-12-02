/** Лаба match-states-c (195-1), v2–v4: три идеи — всё внутри обложки, высота та же (140), плотно, значками.
 *  v2 «Значки» — середина строки: значок состояния + главное число; во второй строке рядом с турниром — ярлыки-значки (почему, на сколько, кто кого).
 *  v3 «Шкала матча» — вместо второй строки тонкая шкала этапов (вето → стороны → карты), на ней видно, где матч сейчас и что пошло не так.
 *  v4 «Настроение» — меняется сама обложка: штамп «Отменён», листок календаря, бегущие минуты задержки, половины цветами сторон, плитки карт вето. */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { Icon } from '@/atoms/Icon'
import { Tooltip } from '@/atoms/Tooltip'
import { PhIcon } from '@/engine/common/PageHeader/v6/icons'
import { GAME, GAME_X, VETO, VETO_NOW, type St } from './states'
import './ideas.css'

export type Ctx = { st: St; a: string; b: string; score: [number, number]; pre: boolean }
const q = new URLSearchParams(location.search)
export const IDEA = q.get('idea') || '1'

/* значки, которых нет в ядре (Lucide, ISC) */
const P: Record<string, ReactNode> = {
  'wifi-off': <><path d="M12 20h.01" /><path d="M8.5 16.43a5 5 0 0 1 7 0" /><path d="M2 8.82a15 15 0 0 1 4.17-2.65" /><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" /><path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" /><path d="M5 12.86a10 10 0 0 1 5.17-2.69" /><path d="m2 2 20 20" /></>,
  ban: <><circle cx="12" cy="12" r="10" /><path d="m4.9 4.9 14.2 14.2" /></>,
  pick: <><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>,
  knife: <><path d="M3 21 14 10" /><path d="M14 10c3-3 6-4 7-7-3 1-4 4-7 7Z" /></>,
  live: <><circle cx="12" cy="12" r="2" /><path d="M16.24 7.76a6 6 0 0 1 0 8.49" /><path d="M7.76 16.24a6 6 0 0 1 0-8.49" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /><path d="M4.93 19.07a10 10 0 0 1 0-14.14" /></>,
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
}
const L = ({ n, s = 14 }: { n: string; s?: number }) => <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden style={{ flex: 'none' }}>{P[n]}</svg>
const Flip = ({ v, cls = '' }: { v: string; cls?: string }) => <span className={'mcv-flip num ' + cls}>{v.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span>
const LIVE_LINE = () => (GAME() === 'cs' ? 'Map 3 · Раунд 17' : 'Map 3 · 33′')
const SIDE = () => (GAME() === 'cs' ? { a: 'CT', b: 'T', va: '--c-side-cs-ct', vb: '--c-side-cs-t' } : { a: 'Radiant', b: 'Dire', va: '--c-side-dota-radiant', vb: '--c-side-dota-dire' })
const who = (c: Ctx, i: 0 | 1 | -1) => (i === 1 ? c.b : c.a)

/* ───────── v2 «Значки» ───────── */
const Chip = ({ ic, tone = '', children }: { ic: ReactNode; tone?: string; children: ReactNode }) => <span className={'pcv-chip x2-chip' + (tone ? ' is-' + tone : '')}><span>{ic}{children}</span></span>
const V2 = {
  kick(c: Ctx): ReactNode {
    const S = (ic: ReactNode, main: ReactNode, tone = '') => <span className={'mcv-kick x2-kick' + (tone ? ' is-' + tone : '')}><span className="x2-ic">{ic}</span><b className="num">{main}</b></span>
    switch (c.st) {
      case 'live': return S(<L n="live" s={16} />, `${c.score[0]} : ${c.score[1]}`, 'live')
      case 'delay': return S(<PhIcon name="hourglass" size={16} />, '~18:40', 'warn')
      case 'moved': return S(<PhIcon name="moved" size={16} />, '4 дек', 'warn')
      case 'cancel': return S(<PhIcon name="cancel" size={16} />, 'Отменён', 'stop')
      case 'veto': return S(<L n="ban" s={16} />, <>{VETO_NOW + 1}<small>/7</small></>, 'on')
      case 'side': return S(<Icon name="shield" size={16} />, '0:25', 'on')
      default: return S(<Icon name="clock" size={16} />, '17:12')
    }
  },
  badge(c: Ctx, i: 0 | 1): ReactNode {
    const x = GAME_X[GAME()], s = SIDE()
    if (c.st === 'standin' && x.standin.team === i) return <span className="x2-b is-warn" title={`${x.standin.in} вместо ${x.standin.out}`}><Icon name="swap" size={13} />{x.standin.in}</span>
    if (c.st === 'roster' && x.roster.team === i) return <span className="x2-b" title="Новый состав на турнир"><Icon name="ph-team" size={13} />+1 −1</span>
    if (c.st === 'side') return i === (GAME() === 'cs' ? 0 : 1) ? <span className="x2-b is-wait"><Icon name="shield" size={13} />?</span> : <span className="x2-b" style={{ '--sd': `var(${i ? s.vb : s.va})` } as CSSProperties}><i className="x2-sd" />{GAME() === 'cs' ? `${s.b} · Mirage` : 'Первый пик'}</span>
    return null
  },
  chips(c: Ctx, def: ReactNode): ReactNode {
    const x = GAME_X[GAME()]
    if (c.st === 'veto') return <div className="pcv-chips x2-veto">{VETO.map((v, j) => (
      <span key={j} className={'pcv-chip x2-vt is-' + v.act + (j < VETO_NOW ? ' is-done' : j === VETO_NOW ? ' is-now' : '')} title={v.by >= 0 ? who(c, v.by) : 'Решающая'}>
        <span>{v.act === 'ban' ? <L n="ban" s={12} /> : v.act === 'pick' ? <L n="pick" s={12} /> : <Icon name="flag" size={12} />}{j < VETO_NOW || v.act === 'left' ? v.map : j === VETO_NOW ? 'выбирают' : '—'}</span></span>))}</div>
    const add: ReactNode = {
      soon: <Chip ic={<Icon name="clock" size={13} />}>через 40 мин</Chip>,
      live: <><Chip ic={<i className="x2-dot" />} tone="live">{LIVE_LINE()}</Chip></>,
      delay: <><Chip ic={<PhIcon name="hourglass" size={13} />} tone="warn">+1:28</Chip><Chip ic={<Icon name="undo" size={13} />}><s>17:12</s></Chip><Chip ic={<Icon name="info" size={13} />}>Затянулся прошлый матч</Chip></>,
      moved: <><Chip ic={<L n="calendar" s={13} />} tone="warn">Пт, 18:00</Chip><Chip ic={<Icon name="undo" size={13} />}><s>21 авг, 17:12</s></Chip></>,
      cancel: <Chip ic={<L n="wifi-off" s={13} />} tone="stop">{x.cancel.split(',')[0].replace('у игрока', 'Игрок').replace('пропал интернет', 'без сети')}</Chip>,
      standin: <Chip ic={<Icon name="swap" size={13} />} tone="warn">{x.standin.in} вместо {x.standin.out} · на матч</Chip>,
      roster: <Chip ic={<Icon name="ph-team" size={13} />}><em className="x2-in">+ {x.roster.plus[0]}</em><em className="x2-out">− {x.roster.minus[0]}</em></Chip>,
      side: GAME() === 'cs' ? <><Chip ic={<Icon name="map" size={13} />} tone="on">Mirage</Chip><Chip ic={<L n="knife" s={13} />}>Ancient — ножевой</Chip></> : <Chip ic={<Icon name="map" size={13} />} tone="on">Map 1</Chip>,
      veto: null,
    }[c.st]
    return <div className="pcv-chips x2-chips">{def}{add}</div>
  },
}

/* ───────── v3 «Шкала матча» ───────── */
type Node = { k: string; ic: ReactNode; t: string }
const V3 = {
  kick(c: Ctx): ReactNode {
    const K = (main: ReactNode, sub: ReactNode, tone = '') => <span className={'mcv-kick x3-kick' + (tone ? ' is-' + tone : '')}>{main}<small>{sub}</small></span>
    switch (c.st) {
      case 'live': return K(<b className="num">{c.score[0]} : {c.score[1]}</b>, LIVE_LINE(), 'live')
      case 'delay': return K(<Flip v="18:40" cls="x-warn" />, '~ +1:28', 'warn')
      case 'moved': return K(<Flip v="18:00" />, 'Пт, 4 дек', 'warn')
      case 'cancel': return K(<b className="x3-word">Отменён</b>, '21 авг', 'stop')
      case 'veto': return K(<b className="x3-word">Вето</b>, `ход ${VETO_NOW + 1} из 7`, 'on')
      case 'side': return K(<b className="x3-word">Стороны</b>, 'выбирают', 'on')
      default: return K(<Flip v="17:12" />, 'через 40 мин')
    }
  },
  badge(c: Ctx, i: 0 | 1): ReactNode {
    const x = GAME_X[GAME()]
    if (c.st === 'standin' && x.standin.team === i) return <span className="x2-b is-warn"><Icon name="swap" size={13} />Замена</span>
    if (c.st === 'roster' && x.roster.team === i) return <span className="x2-b"><Icon name="ph-team" size={13} />Новый состав</span>
    return null
  },
  chips(c: Ctx): ReactNode {
    const g = GAME(), x = GAME_X[g]
    const nodes: Node[] = [
      ...(g === 'cs' ? [{ k: 'veto', ic: <L n="ban" s={12} />, t: 'Вето' }] : []),
      { k: 'side', ic: <Icon name="shield" size={12} />, t: 'Стороны' },
      { k: 'm1', ic: <Icon name="map" size={12} />, t: 'Map 1' }, { k: 'm2', ic: <Icon name="map" size={12} />, t: 'Map 2' }, { k: 'm3', ic: <Icon name="map" size={12} />, t: 'Map 3' },
      { k: 'end', ic: <Icon name="trophy" size={12} />, t: 'Итог' },
    ]
    const cur = c.st === 'live' ? 'm3' : c.st === 'veto' ? 'veto' : c.st === 'side' ? 'side' : null
    const ci = cur ? nodes.findIndex((n) => n.k === cur) : -1
    const start: ReactNode = {
      soon: <span className="x3-start"><Icon name="clock" size={12} />17:12</span>,
      delay: <span className="x3-start is-warn"><s>17:12</s><span className="x3-gap"><PhIcon name="hourglass" size={12} />+1:28</span>~18:40</span>,
      moved: <span className="x3-start is-warn"><s>21 авг</s><PhIcon name="moved" size={12} />4 дек, 18:00</span>,
      cancel: <span className="x3-start is-stop"><PhIcon name="cancel" size={12} /><L n="wifi-off" s={12} />Игрок без сети</span>,
      standin: <span className="x3-start is-warn"><Icon name="swap" size={12} />{x.standin.in} ⇄ {x.standin.out}</span>,
      roster: <span className="x3-start"><Icon name="ph-team" size={12} /><em className="x2-in">+{x.roster.plus[0]}</em><em className="x2-out">−{x.roster.minus[0]}</em></span>,
      veto: <span className="x3-start is-done"><Icon name="check" size={12} />Старт</span>,
      side: <span className="x3-start is-done"><Icon name="check" size={12} />Старт</span>,
      live: <span className="x3-start is-done"><Icon name="check" size={12} />Старт</span>,
    }[c.st]
    return (
      <div className={'pcv-chips x3-line' + (c.st === 'cancel' ? ' is-cut' : '')}>
        {start}
        {nodes.map((n, j) => {
          const s = ci < 0 ? '' : j < ci ? ' is-done' : j === ci ? ' is-now' : ''
          const sub = n.k === 'veto' && c.st === 'veto' ? <span className="x3-ticks">{VETO.map((v, k) => <i key={k} className={'is-' + v.act + (k < VETO_NOW ? ' is-done' : k === VETO_NOW ? ' is-now' : '')} />)}</span>
            : n.k === 'side' && c.st === 'side' ? <span className="x3-sides"><i style={{ background: `var(${SIDE().va})` }} /><i className="is-wait" /></span> : null
          return <span key={n.k} className={'x3-node' + s}><span className="x3-bar" />{n.ic}{n.t}{sub}{j < ci && n.k.startsWith('m') && <em className="x3-w">{j % 2 ? c.b.split(' ')[0] : c.a.split(' ')[0]}</em>}</span>
        })}
      </div>)
  },
}

/* ───────── v4 «Настроение» ───────── */
const V4 = {
  kick(c: Ctx): ReactNode {
    switch (c.st) {
      case 'live': return <span className="mcv-kick x4-kick is-live"><b className="num">{c.score[0]} : {c.score[1]}</b><small><i className="x2-dot" />{LIVE_LINE()}</small></span>
      case 'delay': return <span className="mcv-kick x4-kick is-warn"><span className="x4-roll num"><s>17:12</s><b>~18:40</b></span><small><PhIcon name="hourglass" size={12} />+1:28 · затянулся прошлый матч</small></span>
      case 'moved': return <span className="mcv-kick x4-kick"><span className="x4-cal"><span className="x4-sheet is-old"><small>Авг</small><b>21</b></span><span className="x4-sheet"><small>Дек</small><b>4</b><em className="num">18:00</em></span></span></span>
      case 'cancel': return <span className="mcv-kick x4-kick"><span className="x4-stamp"><b>Отменён</b><small><L n="wifi-off" s={11} />игрок без сети</small></span></span>
      case 'veto': return <span className="mcv-kick x4-kick is-on"><b className="x4-word">Вето</b><small>ход {VETO_NOW + 1} из 7 · {c.a.split(' ')[0]}</small></span>
      case 'side': return <span className="mcv-kick x4-kick is-on"><b className="x4-word">vs</b><small>выбор стороны</small></span>
      default: return <span className="mcv-kick x4-kick"><Flip v="17:12" /><small><span className="x4-prog"><i /></span>через 40 мин</small></span>
    }
  },
  badge(c: Ctx, i: 0 | 1): ReactNode {
    const x = GAME_X[GAME()], s = SIDE()
    if (c.st === 'standin' && x.standin.team === i) return <span className="x4-swap" title={`Замена на матч: ${x.standin.in} вместо ${x.standin.out}`}><span className="x4-av is-out">{x.standin.out.slice(0, 2)}</span><Icon name="swap" size={14} /><span className="x4-av is-in">{x.standin.in.slice(0, 2)}</span></span>
    if (c.st === 'roster' && x.roster.team === i) return <span className="x4-swap" title="Новый состав на турнир"><span className="x4-av is-in"><Icon name="plus" size={11} /></span><span className="x4-av is-out">−1</span><small>состав</small></span>
    if (c.st === 'side') {
      const wait = i === (GAME() === 'cs' ? 0 : 1)
      return wait ? <span className="x4-side is-wait"><Icon name="shield" size={13} />выбирают…</span> : <span className="x4-side" style={{ '--sd': `var(${i ? s.vb : s.va})` } as CSSProperties}><Icon name="shield" size={13} />{GAME() === 'cs' ? 'пик Mirage' : 'первый пик'}</span>
    }
    return null
  },
  chips(c: Ctx, def: ReactNode): ReactNode {
    if (c.st !== 'veto') return <div className="pcv-chips">{def}</div>
    return <div className="pcv-chips x4-maps">{VETO.map((v, j) => (
      <span key={j} className={'x4-map is-' + v.act + (j < VETO_NOW ? ' is-done' : j === VETO_NOW ? ' is-now' : '')} style={{ '--h': (j * 47) % 360 } as CSSProperties}>
        <b>{j < VETO_NOW || v.act === 'left' ? v.map : j === VETO_NOW ? '?' : ''}</b>
        <small>{v.act === 'ban' ? <L n="ban" s={10} /> : v.act === 'pick' ? <L n="pick" s={10} /> : <Icon name="flag" size={10} />}{v.by >= 0 && j <= VETO_NOW ? who(c, v.by).split(' ')[0] : v.act === 'left' ? 'решающая' : ''}</small>
      </span>))}</div>
  },
  /** фон обложки по состоянию: половины цветами сторон, водяной знак */
  bg(c: Ctx): ReactNode {
    const s = SIDE()
    if (c.st === 'side') return <div className="x4-bg x4-bg--side" style={{ '--sa': `var(${GAME() === 'cs' ? s.va : s.va})`, '--sb': `var(${s.vb})` } as CSSProperties} data-wait={GAME() === 'cs' ? 'a' : 'b'} />
    if (c.st === 'delay') return <div className="x4-bg x4-bg--mark"><PhIcon name="hourglass" size={150} /></div>
    if (c.st === 'live') return <div className="x4-bg x4-bg--live" />
    return null
  },
}


/* ───────── v5 «Один блок» (дирижёр 02.12 по v2–v4): всё — в центральном блоке одного размера: подпись со значком · главное число · короткая строка; подробно — при наведении.
   Вторая строка (турнир, Bo, стадия) и кнопки «О турнире» / трансляции — как в продукте, не меняются. ───────── */
type B5 = { ic: ReactNode; label: string; main: ReactNode; sub: ReactNode; tone?: string; tip: [string, ReactNode] }
const b5 = (c: Ctx): B5 => {
  const g = GAME(), x = GAME_X[g], cs = g === 'cs'
  switch (c.st) {
    case 'live': return { ic: <i className="x2-dot" />, label: 'Идёт', tone: 'live', main: `${c.score[0]} : ${c.score[1]}`, sub: cs ? 'Map 3 · Р17' : 'Map 3 · 33′',
      tip: ['Матч идёт', <>Серия {c.score[0]} : {c.score[1]} · сейчас Map 3{cs ? ', раунд 17' : ', 33-я минута'}</>] }
    case 'delay': return { ic: <PhIcon name="hourglass" size={13} />, label: 'Задержка', tone: 'warn', main: '~18:40', sub: <><s>17:12</s> · +1:28</>,
      tip: ['Начало задерживается', 'Затянулся предыдущий матч — старт сдвинулся примерно на 1,5 ч. Время уточним, когда команды выйдут на сервер.'] }
    case 'moved': return { ic: <PhIcon name="moved" size={13} />, label: 'Перенос', tone: 'warn', main: '4 дек', sub: 'Пт · 18:00',
      tip: ['Матч перенесён', 'Решение организатора: пятница, 4 декабря, 18:00. Было 21 августа, 17:12. Прогнозы остаются в силе.'] }
    case 'cancel': return { ic: <PhIcon name="cancel" size={13} />, label: 'Отменён', tone: 'stop', main: <s>17:12</s>, sub: <><L n="wifi-off" s={11} />игрок без сети</>,
      tip: ['Матч отменён', <>Организатор отменил матч: {x.cancel}. Прогнозы не засчитываются.</>] }
    case 'standin': return { ic: <Icon name="swap" size={13} />, label: 'Замена', tone: 'warn', main: '17:12', sub: <>{x.standin.in} ⇄ {x.standin.out}</>,
      tip: ['Замена на этот матч', <>{who(c, x.standin.team)}: {x.standin.in} вместо {x.standin.out}. Объявлено за 20 мин до начала, причина не названа.</>] }
    case 'roster': return { ic: <Icon name="ph-team" size={13} />, label: 'Новый состав', main: '17:12', sub: <><em className="x2-in">+1</em> <em className="x2-out">−1</em> · {who(c, x.roster.team).split(' ')[0]}</>,
      tip: ['Новый состав на турнир', <>{who(c, x.roster.team)}: + {x.roster.plus.join(', ')} · − {x.roster.minus.join(', ')}. Заявлен 18 августа, до старта турнира.</>] }
    case 'veto': return { ic: <L n="ban" s={13} />, label: 'Вето карт', tone: 'on', main: <>{VETO_NOW + 1}<small>/7</small></>,
      sub: <span className="x5-steps">{VETO.map((v, j) => <i key={j} className={'is-' + v.act + (j < VETO_NOW ? ' is-done' : j === VETO_NOW ? ' is-now' : '')} />)}</span>,
      tip: ['Вето карт', <span className="x5-tip-list">{VETO.map((v, j) => <span key={j} className={j === VETO_NOW ? 'is-now' : j > VETO_NOW && v.act !== 'left' ? 'is-wait' : ''}>{j + 1}. {v.act === 'left' ? 'Решающая' : (v.act === 'ban' ? 'Бан' : 'Пик') + ' · ' + who(c, v.by)} — {j < VETO_NOW || v.act === 'left' ? v.map : j === VETO_NOW ? 'выбирают…' : '…'}</span>)}</span>] }
    case 'side': return { ic: <Icon name="shield" size={13} />, label: 'Сторона', tone: 'on', main: '0:25', sub: cs ? `выбирает ${c.a.split(' ')[0]}` : `выбирает ${c.b.split(' ')[0]}`,
      tip: ['Выбор стороны', cs ? <>Map 1 · Mirage: {c.a} — CT, {c.b} — T. Map 2 · Inferno: {c.a} выбирают сторону. Map 3 · Ancient — ножевой раунд.</> : <>{c.a} взяли первый пик, {c.b} выбирают сторону: Radiant или Dire.</>] }
    default: return { ic: <Icon name="clock" size={13} />, label: 'Начало', main: '17:12', sub: 'через 40 мин', tip: ['Начало матча', 'Сегодня, 21 августа, в 17:12 · через 40 минут'] }
  }
}
const V5 = {
  kick(c: Ctx): ReactNode {
    const x = b5(c)
    return (
      <Tooltip side="bottom" content={<span className="x5-tip"><b>{x.tip[0]}</b><span>{x.tip[1]}</span></span>}>
        <span className={'mcv-kick x5k' + (x.tone ? ' is-' + x.tone : '')} tabIndex={0}>
          <span className="x5-top">{x.ic}{x.label}</span>
          <b className="x5-main num">{x.main}</b>
          <span className="x5-sub">{x.sub}</span>
        </span>
      </Tooltip>)
  },
  badge: () => null,
  chips: (_c: Ctx, def: ReactNode) => <div className="pcv-chips">{def}</div>,
}

/* ───────── v6 (дирижёр 02.12 по v5): тот же блок в центре; время — перекидными часами (цифра перекидывается при смене), счёт — ярко, белыми плитками;
   при наведении блок переворачивается, как перекидная табличка, — на обороте коротко «почему». ───────── */
/** Перекидные часы: каждая цифра — плитка; сменилась — перекидывается сверху вниз */
function FlipT({ v, dim }: { v: string; dim?: boolean }) {
  return <span className={'mcv-flip num x6-flip' + (dim ? ' is-dim' : '')}>{v.split('').map((ch, i) => ch === ':' ? <i key={'c' + i}>:</i> : <span key={i + ch} className="x6-d">{ch}</span>)}</span>
}
/** Время, которое меняется: задержка и перенос — старое перекидывается в новое; выбор стороны — отсчёт */
function useSeq(from: string, to: string, ms = 900) { const [v, set] = useState(from); useEffect(() => { const t = setTimeout(() => set(to), ms); return () => clearTimeout(t) }, [to, ms]); return v }
function useCount(sec: number) { const [s, set] = useState(sec); useEffect(() => { const t = setInterval(() => set((x) => (x <= 0 ? sec : x - 1)), 1000); return () => clearInterval(t) }, [sec]); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }
const Score = ({ s }: { s: [number, number] }) => <span className="x6-score num"><span>{s[0]}</span><i>:</i><span>{s[1]}</span></span>

function Main6({ c }: { c: Ctx }) {
  const delay = useSeq('17:12', '18:40'), moved = useSeq('17:12', '18:00'), cd = useCount(25)
  switch (c.st) {
    case 'live': return <Score s={c.score} />
    case 'delay': return <span className="x6-pre"><small>~</small><FlipT v={delay} /></span>
    case 'moved': return <FlipT v={moved} />
    case 'cancel': return <FlipT v="17:12" dim />
    case 'side': return <FlipT v={cd} />
    case 'veto': return <b className="x6-num num">{VETO_NOW + 1}<small>/7</small></b>
    default: return <FlipT v="17:12" />
  }
}
const back6 = (c: Ctx): [ReactNode, ReactNode] => {
  const g = GAME(), x = GAME_X[g], cs = g === 'cs', A = c.a.split(' ')[0], B = c.b.split(' ')[0]
  switch (c.st) {
    case 'live': return [cs ? 'Map 3 · раунд 17' : 'Map 3 · 33′', 'Серия до 2 побед']
    case 'delay': return [<>Было <s>17:12</s></>, 'Затянулся прошлый матч']
    case 'moved': return ['Пт, 4 декабря', 'Было 21 авг · организатор']
    case 'cancel': return ['Игрок без сети', 'Прогнозы не в зачёт']
    case 'standin': return [<>{x.standin.in} ⇄ {x.standin.out}</>, `${who(c, x.standin.team).split(' ')[0]} · на этот матч`]
    case 'roster': return [<><em className="x2-in">+{x.roster.plus[0]}</em> <em className="x2-out">−{x.roster.minus[0]}</em></>, `${who(c, x.roster.team).split(' ')[0]} · на турнир`]
    case 'veto': return [`Ход ${A} · бан`, 'Mirage и Inferno — пики']
    case 'side': return cs ? [`Inferno · выбирает ${A}`, 'Ancient — ножевой раунд'] : [`Первый пик — ${A}`, `${B} выбирают сторону`]
    default: return ['Чт, 21 августа', 'Bo3 · через 40 мин']
  }
}
const V6 = {
  kick(c: Ctx): ReactNode {
    const x = b5(c), [b1, b2] = back6(c)
    return (
      <span className={'mcv-kick x6k' + (x.tone ? ' is-' + x.tone : '')} tabIndex={0}>
        <span className="x6-in">
          <span className="x6-f"><span className="x5-top">{x.ic}{x.label}</span><Main6 c={c} /><span className="x5-sub">{c.st === 'live' ? x.sub : c.st === 'delay' ? '+1:28' : c.st === 'moved' ? 'Пт, 4 дек' : x.sub}</span></span>
          <span className="x6-b"><b>{b1}</b><small>{b2}</small></span>
        </span>
      </span>)
  },
  badge: () => null,
  chips: (_c: Ctx, def: ReactNode) => <div className="pcv-chips">{def}</div>,
}

export const IDEAS: Record<string, { kick: (c: Ctx) => ReactNode; badge: (c: Ctx, i: 0 | 1) => ReactNode; chips: (c: Ctx, def: ReactNode) => ReactNode; bg?: (c: Ctx) => ReactNode }> = { '2': V2, '3': V3, '4': V4, '5': V5, '6': V6, '7': V6 }   // v7 — тот же блок, что v6; прилипшая шапка — css .x7

/** Лаба matches-page — «Топ-матчи» на месте заголовка и крошек (созвон 30.11: 187-20, 188-21).
 *  v1 — две карточки в ряд (view="cards").
 *  v2–v5 (дирижёр 30.11: «предложи несколько идей топ-матчей; в нашей стилистике — как обложка матча»): карточка — как шапка-обложка матча MatchCover v1:
 *  тёмная плитка 14, фон — размытые лого команд слева и справа, команды по краям счёта (или времени перекидными часами), ярлыки турнир · Bo · стадия, справа — «● Идёт» / «Напомнить».
 *    hero  — одна большая обложка, переключение стрелками и точками;
 *    split — большая обложка + справа столбик следующих матчей строками;
 *    pair  — две обложки поменьше в ряд, листаются;
 *    strip — лента из трёх маленьких обложек, листается.
 *  Матчи: идущие, потом ближайшие, где известна хоть одна команда (вторая — «Проигравший …»). */
import { useRef, useState } from 'react'
import { Icon } from '@/atoms/Icon'
import { TeamLogo } from '@/atoms/TeamLogo'
import { DB, img } from '@/data/db'
import { type SchedMatch, isLive, teamName, tourOf, hm, dayWord } from '@/engine/schedule/data'
import './top.css'

export type TopView = 'cards' | 'hero' | 'split' | 'pair' | 'strip'

const logo = (id: string | null) => (id ? img((DB() as unknown as { team: (x: string) => { logo?: string } | null }).team(id)?.logo) : undefined)

/** Обложка одного матча; size: l — 140, m — 120, s — 96 */
function Cover({ m, size }: { m: SchedMatch; size: 'l' | 'm' | 's' }) {
  const live = isLive(m), T = tourOf(m.tour), la = logo(m.a), lb = logo(m.b)
  const side = (id: string | null, label: string | null | undefined, b: boolean) =>
    <span className={'tcv-side' + (b ? ' is-b' : '')} title={id ? teamName(id) : label ?? ''}>{id ? <TeamLogo team={id} size={size === 'l' ? 40 : size === 'm' ? 32 : 24} alt="" /> : <i className="tcv-q">?</i>}<b className={id ? '' : 'is-tbd'}>{id ? teamName(id) : label ?? '—'}</b></span>
  const time = hm(m.start)
  return (
    <a className={'tcv tcv--' + size + (live ? ' is-live' : '')} href="#" onClick={(e) => e.preventDefault()}>
      <span className="tcv-blur">{la && <img className="a" src={la} alt="" />}{lb && <img className="b" src={lb} alt="" />}</span>
      <span className="tcv-row">
        {side(m.a, m.la, false)}
        <span className="tcv-k">{live && m.score ? <strong className="num">{m.score[0]} : {m.score[1]}</strong>
          : <span className="tcv-flip num">{time.split('').map((c, i) => c === ':' ? <i key={i}>:</i> : <span key={i}>{c}</span>)}</span>}</span>
        {side(m.b, m.lb, true)}
      </span>
      <span className="tcv-ft">
        <span className="tcv-chips"><span className="tcv-chip">{T.name}</span><span className="tcv-chip">Bo{m.bo}</span>{size !== 's' && <span className="tcv-chip tcv-chip--stg">{m.stage}</span>}{!live && <span className="tcv-chip">{dayWord(m.start.slice(0, 10))}</span>}</span>
        {live ? <span className="tcv-btn is-live"><i />Идёт</span> : <span className="tcv-btn"><Icon name="clock" size={15} />{size === 's' ? '' : 'Напомнить'}</span>}
      </span>
    </a>)
}

/** Строка следующего матча (для split): лого, команды, время */
function Line({ m }: { m: SchedMatch }) {
  const live = isLive(m)
  const tn = (id: string | null, l?: string | null) => id ? <><TeamLogo team={id} size={20} alt="" /><b>{teamName(id)}</b></> : <><i className="tcv-q tcv-q--s">?</i><b className="is-tbd">{l ?? '—'}</b></>
  return (
    <a className={'tln' + (live ? ' is-live' : '')} href="#" onClick={(e) => e.preventDefault()}>
      <span className="tln-t">{tn(m.a, m.la)}</span><span className="tln-t">{tn(m.b, m.lb)}</span>
      <span className="tln-k num">{live && m.score ? `${m.score[0]} : ${m.score[1]}` : hm(m.start)}<small>{live ? 'Идёт' : dayWord(m.start.slice(0, 10))}</small></span>
    </a>)
}

export function TopMatches({ matches, now, view = 'cards' }: { matches: SchedMatch[]; now: string; view?: TopView }) {
  const box = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)
  const L = matches.filter((m) => (m.a || m.b) && (isLive(m) || (m.state !== 'done' && m.start >= now.slice(0, 10))))
    .sort((x, y) => Number(isLive(y)) - Number(isLive(x)) || Number(!!(y.a && y.b)) - Number(!!(x.a && x.b)) || x.start.localeCompare(y.start)).slice(0, 6)
  if (!L.length) return null
  const go = (d: number) => { const c = box.current; if (c) c.scrollBy({ left: d * c.clientWidth, behavior: 'smooth' }) }
  const arrows = (onL: () => void, onR: () => void) => <>
    <button type="button" className="tm__ar is-l" aria-label="Назад" onClick={onL}><Icon name="chevron-left" size={18} /></button>
    <button type="button" className="tm__ar is-r" aria-label="Вперёд" onClick={onR}><Icon name="chevron-right" size={18} /></button></>

  if (view === 'hero') {
    const n = L.length, k = ((i % n) + n) % n
    return (
      <section className="tm tm--hero" aria-label="Топ-матчи">
        <Cover key={L[k].id} m={L[k]} size="l" />
        {n > 1 && <>{arrows(() => setI(k - 1), () => setI(k + 1))}
          <span className="tm-dots">{L.map((m, j) => <button key={m.id} type="button" aria-label={'Матч ' + (j + 1)} className={j === k ? 'is-on' : ''} onClick={() => setI(j)} />)}</span></>}
      </section>)
  }
  if (view === 'split') return (
    <section className="tm tm--split" aria-label="Топ-матчи">
      <Cover m={L[0]} size="l" />
      <div className="tm-next"><div className="tm-next__h">Дальше</div>{L.slice(1, 4).map((m) => <Line key={m.id} m={m} />)}</div>
    </section>)
  if (view === 'pair' || view === 'strip') return (
    <section className={'tm tm--' + view} aria-label="Топ-матчи">
      <div className="tm__row" ref={box}>{L.map((m) => <Cover key={m.id} m={m} size={view === 'pair' ? 'm' : 's'} />)}</div>
      {L.length > (view === 'pair' ? 2 : 3) && arrows(() => go(-1), () => go(1))}
    </section>)

  // v1 — карточки
  const L1 = L.filter((m) => m.a && m.b)
  return (
    <section className="tm" aria-label="Топ-матчи">
      <div className="tm__row" ref={box}>
        {L1.map((m) => { const live = isLive(m), T = tourOf(m.tour)
          return <a key={m.id} className={'tm-c' + (live ? ' is-live' : '')} href="#" onClick={(e) => e.preventDefault()}>
            <div className="tm-c__h"><span>{T.name}</span><span className="tm-c__d">·</span><span>{m.stage}</span><span className="tm-c__d">·</span><span>Bo{m.bo}</span>{live && <b className="tm-c__live"><i />Идёт</b>}</div>
            <div className="tm-c__m">
              <span className="tm-c__t"><TeamLogo team={m.a!} size={40} alt="" /><b>{teamName(m.a!)}</b></span>
              <span className="tm-c__s">{live && m.score ? <><strong className="num">{m.score[0]} : {m.score[1]}</strong><small>{m.live ?? 'Карта ' + (m.score[0] + m.score[1] + 1)}</small></> : <><strong className="num">{hm(m.start)}</strong><small>{dayWord(m.start.slice(0, 10))}</small></>}</span>
              <span className="tm-c__t is-b"><TeamLogo team={m.b!} size={40} alt="" /><b>{teamName(m.b!)}</b></span>
            </div>
          </a> })}
      </div>
      {L1.length > 2 && arrows(() => go(-1), () => go(1))}
    </section>
  )
}

/** v6–v9 (дирижёр 30.11: «обложка — только в левой колонке, справа — правая колонка; кнопки — на самом матче; слайдер должен нормально переключаться, а не кнопки поверх в углах»).
 *  Обложки лентой, перелистывание — сдвигом за 450 мс; управление — внутри обложки:
 *    edge  — круглые стрелки у краёв обложки, точки сверху по центру;
 *    pager — «‹ 2 / 4 ›» слева внизу, как счётчик;
 *    tabs  — под обложкой в той же плитке — вкладки матчей (лого · лого · время), у выбранной — полоска;
 *    deck  — колода: по краям выглядывают соседние обложки, нажал — она выезжает (самопроверка: стрелка «назад» терялась — назад тоже выглядывающей обложкой). */
export type SlideMode = 'edge' | 'pager' | 'tabs' | 'deck'
export function TopSlider({ matches, now, mode, known }: { matches: SchedMatch[]; now: string; mode: SlideMode; /** v10: только матчи, где известны обе команды */ known?: boolean }) {
  const [k, setK] = useState(0)
  const L = matches.filter((m) => (known ? m.a && m.b : m.a || m.b) && (isLive(m) || (m.state !== 'done' && m.start >= now.slice(0, 10))))
    .sort((x, y) => Number(isLive(y)) - Number(isLive(x)) || Number(!!(y.a && y.b)) - Number(!!(x.a && x.b)) || x.start.localeCompare(y.start)).slice(0, 5)
  if (!L.length) return null
  const n = L.length, to = (j: number) => setK(Math.max(0, Math.min(n - 1, j)))
  const ar = (d: -1 | 1, cls = '') => <button type="button" className={'tsl-ar ' + cls + (d < 0 ? ' is-l' : ' is-r')} aria-label={d < 0 ? 'Предыдущий матч' : 'Следующий матч'} disabled={d < 0 ? k === 0 : k === n - 1} onClick={() => to(k + d)}><Icon name={d < 0 ? 'chevron-left' : 'chevron-right'} size={18} /></button>
  const short = (id: string | null) => (id ? (DB() as unknown as { team: (x: string) => { tag?: string } | null }).team(id)?.tag ?? teamName(id) : '?')
  return (
    <section className={'tsl tsl--' + mode + (known ? ' tsl--v10' : '')} aria-label="Топ-матчи" aria-roledescription="карусель">
      <div className="tsl-vp">
        <div className="tsl-track" style={{ transform: mode === 'deck' ? `translateX(calc(${k > 0 ? '4%' : '0%'} - ${k} * (92% + 12px)))` : `translateX(${-k * 100}%)` }}>
          {L.map((m, j) => <div key={m.id} className={'tsl-slide' + (j === k ? ' is-on' : '')} aria-hidden={j !== k} onClick={mode === 'deck' && (j === k + 1 || j === k - 1) ? () => to(j) : undefined}><Cover m={m} size="l" /></div>)}
        </div>
        {mode === 'edge' && n > 1 && <>{ar(-1)}{ar(1)}<span className="tsl-dots">{L.map((m, j) => <button key={m.id} type="button" aria-label={'Матч ' + (j + 1)} className={j === k ? 'is-on' : ''} onClick={() => to(j)} />)}</span></>}
        {mode === 'pager' && n > 1 && <span className="tsl-pager">{ar(-1, 'is-s')}<span className="num">{k + 1} / {n}</span>{ar(1, 'is-s')}</span>}
      </div>
      {mode === 'tabs' && n > 1 && <div className="tsl-tabs" role="tablist">{L.map((m, j) => { const live = isLive(m)
        return <button key={m.id} type="button" role="tab" aria-selected={j === k} className={'tsl-tab' + (j === k ? ' is-on' : '')} onClick={() => to(j)}>
          <span className="tsl-tab__t">{m.a ? <TeamLogo team={m.a} size={18} alt="" /> : <i className="tcv-q tcv-q--s">?</i>}<b>{short(m.a)}</b><small>vs</small><b>{short(m.b)}</b>{m.b ? <TeamLogo team={m.b} size={18} alt="" /> : <i className="tcv-q tcv-q--s">?</i>}</span>
          <span className={'tsl-tab__k num' + (live ? ' is-live' : '')}>{live ? '● Идёт' : hm(m.start)}</span></button> })}</div>}
    </section>)
}

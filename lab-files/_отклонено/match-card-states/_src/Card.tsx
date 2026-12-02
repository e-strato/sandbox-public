/** Карточка матча со всеми состояниями — от продуктовой MatchCard v2 (ui/src/engine/schedule/MatchCard, только чтение: те же классы mc__*).
 *  look: right — состояние в правом блоке, причина в низу карточки · badge — плашка состояния в шапке и строка события · steps — этапы матча лентой в низу. */
import type { ReactNode } from 'react'
import { img, DB } from '@/data/db'
import { EntityTag } from '@/atoms/EntityTag'
import { Button } from '@/atoms/Button'
import { SlotView } from '@/common/Table/Cell'
import { GameIcon } from '@/engine/schedule/GameIcon'
import { SIcon } from '@/engine/schedule/icons'
import '@/engine/schedule/MatchCard/v2/MatchCard.css'
import type { Card, Game, Side, St, Team, VetoStep } from './data'

export type Look = 'right' | 'badge' | 'steps'
type Tone = 'live' | 'warn' | 'bad' | 'on' | 'dim'

const SIDE: Record<Side, string> = { ct: 'CT', t: 'T', radiant: 'Свет', dire: 'Тьма', blue: 'Синие', red: 'Красные' }
const k1 = (n: number) => (Math.abs(n) >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'k' : String(n))
const nd = <span className="mc__nd">—</span>
const tag = (t: Team) => (t.id && DB().team(t.id) ? DB().team(t.id)!.tag || DB().team(t.id)!.name : t.name) as string
const nameOf = (t: Team) => (t.id && DB().team(t.id) ? DB().team(t.id)!.name : t.name) as string

/** Состояние словом: подпись, тон точки */
export function stateWord(st: St, g: Game): [string, Tone] {
  switch (st.k) {
    case 'tbd': return ['Ждёт соперников', 'dim']
    case 'soon': return ['Скоро', 'dim']
    case 'start': return ['Старт через ' + st.cd.split(':')[0] + ' мин', 'on']
    case 'delay': return ['Задержка', 'warn']
    case 'moved': return ['Перенесён', 'warn']
    case 'veto': return ['Вето карт', 'on']
    case 'side': return ['Выбор стороны', 'on']
    case 'draft': return [g === 'lol' ? 'Драфт чемпионов' : 'Драфт', 'on']
    case 'live': return ['Идёт', 'live']
    case 'pause': return ['Пауза', 'warn']
    case 'break': return ['Перерыв', 'on']
    case 'done': return ['Завершён', 'dim']
    case 'ff': return ['Тех. победа', 'bad']
    case 'cancel': return ['Отменён', 'bad']
  }
}

/** Причина / событие одной строкой (замена — отдельно, у команды) */
const noteOf = (st: St): string | null =>
  st.k === 'delay' ? `${st.why} · старт ≈ ${st.eta}` : st.k === 'moved' ? `${st.why} · был ${st.from}` : st.k === 'pause' || st.k === 'ff' || st.k === 'cancel' ? st.why : st.k === 'live' && st.event ? st.event : null

const subText = (t: Team) => t.sub && `${t.sub.scope === 'match' ? 'Замена на матч' : 'Замена на турнир'} у ${tag(t)}: ${t.sub.in} вместо ${t.sub.out}${t.sub.why ? ' (' + t.sub.why + ')' : ''}`

function TeamCell({ t, lose }: { t: Team; lose: boolean }) {
  const known = !!t.id && !!DB().team(t.id)
  const own = !known && t.logo ? <img className="etag__logo" src={img(t.logo)} alt="" /> : undefined
  const tbd = !t.id && !t.logo && !t.form
  return (
    <div className={'mc__t' + (lose ? ' is-lose' : '')}>
      {tbd && <span className="mc__q">?</span>}
      <span className="mc__n">
        <span className="mcs__nm">
          {tbd ? <b>{t.name}</b> : <EntityTag kind="team" id={known ? t.id! : (t.name as string)} pic={own} label={<b>{nameOf(t)}</b>} />}
          {t.sub && <span className={'mcs__sub' + (t.sub.scope === 'match' ? ' is-hot' : '')} title={subText(t) || ''}>{t.sub.scope === 'match' ? 'Замена' : 'Стенд-ин'}</span>}
        </span>
        {t.form && <SlotView s={{ t: 'form', res: t.form.split('') as ('w' | 'l')[], of: 5 }} />}
      </span>
    </div>
  )
}

const SideChip = ({ s }: { s: Side }) => <span className={'mcs__side is-' + s}>{SIDE[s]}</span>

function Veto({ steps, of, next, c, pickSide }: { steps: VetoStep[]; of: number; next?: { by: 0 | 1; act: string }; c: Card; pickSide?: { map: string; by: 0 | 1 } }) {
  const rest = Array.from({ length: Math.max(0, of - steps.length) }, (_, i) => i)
  return (
    <div className="mcs__veto">
      {steps.map((s, i) => (
        <span key={i} className={'mcs__map is-' + s.act + (pickSide?.map === s.map ? ' is-now' : '')}>
          <b>{s.map}</b>
          <small>{s.act === 'ban' ? 'бан' : s.act === 'pick' ? 'пик' : 'десайдер'}{s.by != null ? ' · ' + tag(c.t[s.by]) : ''}</small>
        </span>
      ))}
      {rest.map((i) => (
        <span key={'r' + i} className={'mcs__map is-wait' + (i === 0 ? ' is-now' : '')}>
          <b>{i === 0 && next ? tag(c.t[next.by]) : '…'}</b>
          <small>{i === 0 && next ? (next.act === 'ban' ? 'банит' : 'пикает') : 'ход ' + (steps.length + i + 1)}</small>
        </span>
      ))}
    </div>
  )
}

function Maps({ maps, c }: { maps: { name: string; score?: [number, number]; win: 0 | 1 }[]; c: Card }) {
  return (
    <div className="mcs__veto">
      {maps.map((m, i) => (
        <span key={i} className="mcs__map is-res">
          <b>{m.name}</b>
          <small>{m.score ? m.score.join(':') + ' · ' : ''}{tag(c.t[m.win])}</small>
        </span>
      ))}
    </div>
  )
}

/** Середина карточки (между счётом и колонками): у каждого состояния своё */
function Mid({ c }: { c: Card }): ReactNode {
  const st = c.st
  const rows = (a: ReactNode, b: ReactNode, cls = '') => <div className={'mcs__mid mcs__mid--rows ' + cls}><div>{a}</div><div>{b}</div></div>
  if (st.k === 'live' || st.k === 'pause') {
    const g = st.gold
    if (c.game === 'cs2' && st.k === 'live' && st.rounds) {
      return rows(...([0, 1].map((i) => <><SideChip s={st.side[i]} /><b className={'mcs__big' + (st.rounds![i] < st.rounds![1 - i] ? ' is-lose' : '')}>{st.rounds![i]}</b><span className="mcs__lbl">{i === 0 ? st.mapName + ' · Карта ' + st.map : ''}</span></>) as [ReactNode, ReactNode]), 'is-cs')
    }
    return rows(...([0, 1].map((i) => {
      const lead = g != null ? (i === 0 ? g : -g) : 0
      return <><SideChip s={st.side[i]} /><span className="mcs__num">{st.kills?.[i]}<small> уб.</small></span><span className={'mcs__num' + (lead > 0 ? ' is-hi' : '')}>{lead > 0 ? '+' + k1(lead) : ''}{lead > 0 && <small> зол.</small>}</span></>
    }) as [ReactNode, ReactNode]), st.k === 'pause' ? 'is-pause' : '')
  }
  if (st.k === 'draft') {
    return rows(...([0, 1].map((i) => <><SideChip s={st.side[i]} />{st.by === i ? <span className="mcs__lbl is-now">{st.act === 'pick' ? 'пикает' : 'банит'} · ход {st.turn} из {st.of}</span> : <span className="mcs__lbl">Карта {st.map}</span>}</>) as [ReactNode, ReactNode]))
  }
  return <div className="mcs__mid" />
}

/** Строка под командами: вето, стороны, сыгранные карты — на всю ширину */
function Strip({ c }: { c: Card }): ReactNode {
  const st = c.st
  if (st.k === 'veto') return <div className="mcs__strip"><Veto steps={st.steps} of={st.of} next={st.next} c={c} /></div>
  if (st.k === 'side') return <div className="mcs__strip"><Veto steps={st.steps} of={st.steps.length} c={c} pickSide={{ map: st.map, by: st.by }} /></div>
  if (st.k === 'break') return <div className="mcs__strip"><Maps maps={st.maps} c={c} /></div>
  if (st.k === 'done' && c.game === 'cs2') return <div className="mcs__strip"><Maps maps={st.maps} c={c} /></div>
  return null
}

/** Правый блок: главное число состояния крупно, под ним — пояснение */
function Right({ c, look }: { c: Card; look: Look }) {
  const st = c.st, [w, tone] = stateWord(st, c.game)
  const top = look === 'right' && st.k !== 'soon' && st.k !== 'tbd' && st.k !== 'done' ? <span className={'mcs__lv is-' + tone}><i />{w}</span> : null
  const box = (b: ReactNode, s: ReactNode, cls = '', old?: string) => (
    <div className={'mc__w ' + cls}>{top}{old && <s className="mcs__old">{old}</s>}<b>{b}</b><small>{s}</small></div>
  )
  switch (st.k) {
    case 'tbd': return box('—:—', st.day + ' · время уточняется', 'is-dim')
    case 'soon': return box(st.time, st.day + (st.in ? ' · ' + st.in : ''))
    case 'start': return box(st.cd, 'Старт в ' + st.time)
    case 'delay': return box('≈ ' + st.eta, 'Задержка ' + st.plus, 'is-warn', st.time)
    case 'moved': return box(st.to, st.toTime + ' · новая дата', 'is-warn', st.from.split(' · ')[0])
    case 'veto': return box(st.steps.length + 1 + '/' + st.of, 'Ход вето · ' + tag(c.t[st.next.by]))
    case 'side': return box(st.map, tag(c.t[st.by]) + ' выбирает сторону')
    case 'draft': return box(st.turn + '/' + st.of, 'Ход драфта · Карта ' + st.map)
    case 'live': return box(c.game === 'cs2' && st.rounds ? st.rounds.join(':') : st.clock, c.game === 'cs2' ? (st.mapName + ' · Карта ' + st.map) : 'Карта ' + st.map, 'is-live')
    case 'pause': return box(st.clock, 'Карта ' + st.map + ' · часы стоят', 'is-pause')
    case 'break': return box(st.in, 'Карта ' + st.next + (st.nextName ? ' · ' + st.nextName : '') + ' через')
    case 'done': return box(c.score!.join(':'), st.date, 'is-dim')
    case 'ff': return box(c.score!.join(':'), 'Тех. победа ' + tag(c.t[st.win]), 'is-bad')
    case 'cancel': return box('—', 'Отменён · ' + st.date.split(' · ')[0], 'is-bad')
  }
}

/** Этапы матча (v3): анонс → у каждой игры свой старт → карты → итог. Текущий — светлым, сорванный — цветом */
function Steps({ c }: { c: Card }) {
  const st = c.st, pre = c.game === 'cs2' ? ['Вето', 'Сторона'] : ['Сторона', 'Драфт']
  const maps = Array.from({ length: c.bo }, (_, i) => 'Карта ' + (i + 1))
  const all = ['Анонс', ...pre, ...maps, 'Итог']
  const played = st.k === 'done' ? (st.maps.length) : st.k === 'break' ? st.maps.length : 0
  let cur = 0, tone: Tone = 'on'
  switch (st.k) {
    case 'tbd': case 'soon': case 'start': cur = 0; tone = 'dim'; break
    case 'delay': case 'moved': cur = 0; tone = 'warn'; break
    case 'veto': cur = 1; break
    case 'side': cur = 2; break
    case 'draft': cur = 2; break
    case 'live': cur = 2 + st.map; tone = 'live'; break
    case 'pause': cur = 2 + st.map; tone = 'warn'; break
    case 'break': cur = 3 + played; break
    case 'done': case 'ff': cur = all.length - 1; tone = st.k === 'ff' ? 'bad' : 'dim'; break
    case 'cancel': cur = 0; tone = 'bad'; break
  }
  // сыгранные карты в Bo3 2:0 — третья не нужна
  const skip = (i: number) => (st.k === 'done' || st.k === 'ff') && i >= 3 + (st.k === 'done' ? played : 1) && i < all.length - 1
  return (
    <span className="mcs__steps">
      {all.map((s, i) => skip(i) ? null : (
        <span key={i} className={'mcs__step' + (i < cur ? ' is-past' : i === cur ? ' is-now is-' + tone : '')}>{i === cur && st.k !== 'done' ? <i /> : null}{s}</span>
      ))}
    </span>
  )
}

export function MatchStateCard({ c, look }: { c: Card; look: Look }) {
  const st = c.st, [w, tone] = stateWord(st, c.game), note = noteOf(st)
  const win = st.k === 'done' || st.k === 'ff' ? (st.k === 'ff' ? st.win : c.score![0] > c.score![1] ? 0 : 1) : -1
  const showSc = c.score && (st.k === 'live' || st.k === 'pause' || st.k === 'break' || st.k === 'done' || st.k === 'ff')
  const subs = c.t.map(subText).filter(Boolean) as string[]
  const event = [...subs, ...(note ? [note] : [])]
  const tl = c.tourId ? img(DB().data.tours[c.tourId]?.logo as string | undefined) : undefined
  const cols = (i: number) => {
    const o = c.odds, live = st.k === 'live' || st.k === 'pause'
    return [
      o ? <span className={o.ch[i] > 50 ? 'is-hi' : undefined}>{o.ch[i]}<small>%</small></span> : nd,
      o ? <span>{o.k[i].toFixed(2)}</span> : nd,
      live && o ? <span className={o.ch[i] > 50 ? 'is-hi' : undefined}>{i === 0 ? o.ch[0] + 7 : o.ch[1] - 7}<small>%</small></span> : nd,
      nd,
    ]
  }
  const row = (i: 0 | 1) => (<>
    <TeamCell t={c.t[i]} lose={win === 1 - i || (st.k === 'cancel')} />
    <div className="mc__d mc__d--sc">{showSc ? <b className={win === 1 - i ? 'is-lose' : undefined}>{st.k === 'ff' ? (i === st.win ? 'W' : 'FF') : c.score![i]}</b> : nd}</div>
    {i === 0 ? <Mid c={c} /> : null}
    {cols(i).map((x, j) => <div key={j} className={'mc__d mc__c' + j}>{c.t[i].form ? x : nd}</div>)}
  </>)
  const LB = [['gear', 'Модель'], ['trending', 'Кэф'], [null, 'Лайв'], [null, 'Ценность']] as const
  return (
    <article className={'mc mcs is-' + st.k + ' look-' + look} tabIndex={0}>
      <div className="mc__l">
        <div className="mc__g">
          <div className="mc__h">
            <span className="mc__tn"><GameIcon game={c.game} size={14} /><EntityTag kind="tour" id={c.tourId || c.tour} size="s" label={c.tour} pic={tl ? <img className="etag__logo" src={tl} alt="" /> : undefined} /><span className="mc__bo">Bo{c.bo}</span></span>
            <span className="mc__stg">{c.stage}</span>
            {look === 'badge' && <span className={'mcs__pill is-' + tone}><i />{w}</span>}
          </div>
          <div className="mc__lb mc__lb--sk" title="Счёт серии"><SIcon name="skull" size={12} /></div>
          <span />
          {LB.map(([ic, l], j) => <div key={j} className={'mc__lb mc__c' + j}>{ic && <SIcon name={ic} size={12} />}{l}</div>)}
          {row(0)}{row(1)}
        </div>
        <Strip c={c} />
        <div className="mcs__mob"><Mid c={c} /></div>
        {look === 'badge' && event.length > 0 && (
          <div className="mcs__ev">{event.map((e, i) => <span key={i} className={i < subs.length ? 'is-sub' : 'is-' + tone}>{e}</span>)}</div>
        )}
        <div className="mc__ft">
          {look === 'steps' ? <Steps c={c} /> : <span className={'mcs__st is-' + tone}><i />{w}</span>}
          {look !== 'steps' && <Button variant="ghost" size="xs" iconOnly title="Напомнить о старте" onClick={(e) => e.stopPropagation()}><SIcon name="bell-off" /></Button>}
          {look === 'right' && event.length > 0 && <span className="mcs__note"><span className="mc__dt">·</span>{event.join(' · ')}</span>}
          <span className="mc__sp0" />
          <Button variant="ghost" size="xs" iconOnly title="Трансляция" onClick={(e) => e.stopPropagation()}><SIcon name="tv" /></Button>
          <Button variant="ghost" size="xs" iconOnly className="mc__ib-x" title="Разбор" onClick={(e) => e.stopPropagation()}><SIcon name="wand" /></Button>
          <Button variant="ghost" size="xs" iconOnly className="mc__ib-x" title="Чат" onClick={(e) => e.stopPropagation()}><SIcon name="chat" /></Button>
        </div>
      </div>
      <div className="mc__r"><Right c={c} look={look} /></div>
    </article>
  )
}

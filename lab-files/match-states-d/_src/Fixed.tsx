/** v6 · Один центральный блок (дирижёр 02.12): в любом состоянии — капсула одного размера и одного устройства:
 *  1) значок и короткое слово, 2) главное — время, счёт, слово, вето (7 плиток) или драфт (24 деления), 3) короткая подпись.
 *  Подробно — подсказкой при наведении (атом Tooltip): что случилось, старое и новое время, кто кого заменил, ход вето. В строке турнира — ничего нового.
 *  v8–v10 (дирижёр 02.12: «ещё идеи, как может быть справка — карточка флипается, под ней что-то есть…»): mode flip — капсула переворачивается, на обороте подробности;
 *  drawer — из-под обложки выезжает шторка с подробностями плитками; card — по клику карточка с заголовком, строками и действием.
 *  Сжатая обложка (v8+, «Свет · Тьма» в сжатой — странно): у состояний-слов вместо слова — время, как в продукте, слева значок состояния. */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Tooltip } from '@/atoms/Tooltip'
import { Popover } from '@/atoms/Popover'
import { Button } from '@/atoms/Button'
import { Ic, type IcName } from './icons'
import { CS, ST, VETO, VETO_AT, roster } from './StateCover'

type Tone = 'live' | 'warn' | 'bad' | 'on' | 'dim'
type T = { name: string; tag: string; logo?: string }
type F = { tone: Tone; icon: IcName; top: string; main: ReactNode; bottom: string; tip: { t: string; rows: [string, string][] } }

const flip = (s: string, cls = '') => <span className={'mcv-flip num ' + cls}>{s.split('').map((c, i) => c === ':' || c === '.' ? <i key={i}>{c}</i> : <span key={i}>{c}</span>)}</span>
const word = (s: string) => <span className="ms6-word">{s}</span>
const score = (a: number, b: number) => <b className="num ms6-score">{a} : {b}</b>

function model(A: T, B: T, sa: number, sb: number, rid: (i: 0 | 1) => string): F {
  switch (ST) {
    case 'pre': return { tone: 'dim', icon: 'clock', top: 'Сегодня', main: flip('17:12'), bottom: 'через 1 ч 4 мин', tip: { t: 'Начало серии', rows: [['Начало', 'сегодня в 17:12'], ['До начала', '1 ч 4 мин']] } }
    case 'live': return CS
      ? { tone: 'live', icon: 'live', top: 'Идёт · Map 3', main: score(sa, sb), bottom: 'Dust2 · 9:7', tip: { t: 'Идёт Map 3 — Dust2', rows: [['Серия', `${sa} : ${sb}`], ['Раунды', `${A.name} 9 · ${B.name} 7`], ['Стороны', `${A.name} — T, ${B.name} — CT`], ['Событие', `пистолетка второй половины — ${B.name}`]] } }
      : { tone: 'live', icon: 'live', top: 'Идёт · Map 3', main: score(sa, sb), bottom: '33′ · +6,2k', tip: { t: 'Идёт Map 3', rows: [['Серия', `${sa} : ${sb}`], ['Время карты', '33′'], ['Золото', `+6,2k у ${A.name}`], ['Убийства', `${A.name} 21 · ${B.name} 14`], ['Событие', `Рошан у ${A.name} — 31′`]] } }
    case 'post': return { tone: 'dim', icon: 'flag', top: 'Завершён', main: score(sa, sb), bottom: `${sa + sb} карты · 19:40`, tip: { t: 'Серия завершена', rows: [['Победа', sa > sb ? A.name : B.name], ['Счёт', `${sa} : ${sb}`], ['Конец', 'сегодня в 19:40']] } }
    case 'delay': return { tone: 'warn', icon: 'hourglass', top: 'Задержка', main: flip('18:40'), bottom: 'было 17:12', tip: { t: 'Начало задерживается', rows: [['Было', '17:12'], ['Ожидаем', '≈ 18:40 (+1 ч 30 мин)'], ['Почему', 'затянулся предыдущий матч']] } }
    case 'late': return { tone: 'warn', icon: 'hourglass', top: 'Ждём старта', main: word('Скоро'), bottom: 'позже на 25 мин', tip: { t: 'Время старта прошло', rows: [['Начало было', '17:12'], ['Опоздание', '25 мин — время не уходит в минус'], ['Почему', 'команды ещё не на сервере']] } }
    case 'moved': return { tone: 'warn', icon: 'cal-move', top: 'Перенесён', main: flip('04.12'), bottom: 'в 16:00', tip: { t: 'Матч перенесён', rows: [['Было', '02.12 в 17:12'], ['Стало', '04.12 в 16:00'], ['Почему', 'организатор']] } }
    case 'cancel': return { tone: 'bad', icon: 'x-circle', top: 'Отменён', main: flip('17:12', 'is-struck'), bottom: 'тех. победа ' + A.name, tip: { t: 'Матч отменён', rows: [['Почему', `у ${B.name} пропал интернет, замены нет`], ['Итог', `тех. победа ${A.name}`]] } }
    case 'sub': { const out = roster(rid(0))[3] ?? 'player4', inn = CS ? 'EliGE' : 'Ghost'
      return { tone: 'warn', icon: 'swap', top: 'Замена', main: flip('17:12'), bottom: `${A.name} · ${inn}`, tip: { t: 'Замена на этот матч', rows: [['Команда', A.name], ['Вместо', `${out} играет ${inn}`], ['Почему', 'болезнь — только этот матч']] } } }
    case 'stand': { const out = roster(rid(1))[1] ?? 'player2', inn = CS ? 'Senzu' : 'Stand-in'
      return { tone: 'on', icon: 'user-plus', top: 'Стенд-ин', main: flip('17:12'), bottom: `${B.name} · ${inn}`, tip: { t: 'Замена на весь турнир', rows: [['Команда', B.name], ['Вместо', `${out} играет ${inn}`], ['Почему', 'визовые проблемы']] } } }
    case 'veto': return CS
      ? { tone: 'on', icon: 'map', top: 'Вето · 5 из 7', main: <Pips />, bottom: `${A.name} банит`, tip: { t: 'Вето карт · Bo3', rows: VETO.map((v, i) => [String(i + 1), i < VETO_AT ? `${v.act === 'ban' ? 'бан' : 'пик'} ${v.map} — ${v.by === 0 ? A.name : B.name}` : i === VETO_AT ? `сейчас: банит ${A.name}` : '…'] as [string, string]) } }
      : { tone: 'on', icon: 'swords', top: 'Драфт · 14 из 24', main: <Ticks n={24} at={13} />, bottom: `пикает ${B.name}`, tip: { t: 'Драфт · Map 1', rows: [['Ход', '14 из 24 — пик'], ['Стороны', `${A.name} — Свет, ${B.name} — Тьма`], ['Пиков', `${A.name} 3 · ${B.name} 2`]] } }
    case 'side': return CS
      ? { tone: 'on', icon: 'shield', top: 'Выбор стороны', main: word('Mirage'), bottom: `выбирает ${B.name}`, tip: { t: 'Map 1 — Mirage', rows: [['Пик', A.name], ['Сторону выбирает', B.name + ' — CT или T']] } }
      : { tone: 'on', icon: 'coin', top: 'Жребий', main: word('Свет · Тьма'), bottom: `выбирает ${A.name}`, tip: { t: 'Map 1 — жребий', rows: [['Выиграла', A.name], ['Выбор', 'сторона (Свет / Тьма) или первый пик'], ['Второе', 'достаётся ' + B.name]] } }
  }
}

function Pips() {
  return <span className="ms6-pips">{VETO.map((v, i) => <span key={v.map} className={'ms6-pip is-' + (i < VETO_AT ? v.act : i === VETO_AT ? 'now' : 'wait')}>{i <= VETO_AT ? v.map.slice(0, 3) : ''}</span>)}</span>
}
function Ticks({ n, at }: { n: number; at: number }) {
  return <span className="ms6-ticks">{Array.from({ length: n }, (_, i) => <i key={i} className={i < at ? 'is-past' : i === at ? 'is-now' : undefined} />)}</span>
}

const TIME_LIKE = ['pre', 'live', 'post', 'delay', 'moved', 'cancel', 'sub', 'stand']
const ACTION: Partial<Record<string, string>> = { pre: 'Напомнить о старте', live: 'Смотреть трансляцию', post: 'Разбор серии', delay: 'Напомнить к новому времени', late: 'Напомнить о старте', moved: 'Напомнить 04.12', cancel: 'Сетка турнира', sub: 'Составы', stand: 'Составы', veto: 'Все карты', side: 'Составы' }

export function FixedCenter({ A, B, sa, sb, rid, mode = 'tip' }: { A: T; B: T; sa: number; sb: number; rid: (i: 0 | 1) => string; mode?: 'tip' | 'flip' | 'drawer' | 'card' | 'bare' | 'glass' | 'team' | 'fade' | 'rise' | 'bloom' | 'wipe' | 'grow' | 'rim' | 'neon' | 'bar' | 'grow11' | 'rim11' | 'neon11' | 'bar11' | 'cycle' | 'split' | 'scheme' | 'tape' | 'combo' }) {
  const f0 = model(A, B, sa, sb, rid), f = { ...f0, bottom: f0.bottom.charAt(0).toUpperCase() + f0.bottom.slice(1) }   // v31: подписи с большой буквы
  const v8 = mode !== 'tip'
  const odd = !['pre', 'live', 'post'].includes(ST)
  const mini = v8 && <span className="ms6-mini">{odd && <Ic name={f.icon} size={12} />}{TIME_LIKE.includes(ST) ? f.main : flip('17:12')}</span>
  const face = (<>
    <span className="ms6-top"><Ic name={f.icon} size={12} /><span>{f.top}</span></span>
    <span className={'ms6-main' + (v8 ? ' ms6-main--full' : '')}>{f.main}</span>{mini}
    <span className="ms6-bot">{f.bottom}</span>
  </>)
  const rows = <span className="ms6-tip"><b>{f.tip.t}</b>{f.tip.rows.map(([k, v], i) => <span key={i}><small>{k}</small>{v}</span>)}</span>
  if (mode === 'tip') return <Tooltip side="bottom" content={rows}><button type="button" className={'ms6 is-' + f.tone}>{face}</button></Tooltip>
  /** v18–v21 (дирижёр 02.12: «оставь v12, ищем дальше»): стеклянная карточка v12; наведение — она раскрывается вниз поверх строки турнира, подпись меняется на 3 строки подробностей.
   *  grow — просто стекло; rim — по краю бежит свет цветом состояния; neon — цифры светятся без плиток, стекло проявляется при наведении; bar — снизу шкала: сколько прошло (вето 5 из 7, время карты, задержка) */
  /** v26–v29 (дирижёр 02.12: «все хуже v11; чёрное раскрытие — ужас; поищи референсы»): покой — ровно v11 (без коробки, свечение), размер не меняется, ничего не накрывает.
   *  cycle — подпись сама перебирает подробности, буквы проявляются из размытия (Live Activity, ротация в табло F1); split — как развёрнутый Dynamic Island: имена команд расходятся,
   *  по бокам от часов — «было» и «стало», снизу — «почему»; scheme — подпись на наведении становится мини-схемой (линия времени, замена, ход карты); tape — слово состояния — лента
   *  с косой штриховкой, как плашка «TECHNICAL PAUSE» в эфире; на наведении по ленте бегут подробности. */
  if (mode === 'cycle' || mode === 'split' || mode === 'scheme' || mode === 'tape' || mode === 'combo') return <V26 f={f} A={A} B={B} sa={sa} sb={sb} mode={mode} mini={mini} />
  /** v22–v25 (дирижёр 02.12: «нравится v11, а ты взял v12 — переделай на основе v11»): те же идеи без стекла — плавное свечение v11, на наведении оно темнеет в мягкое пятно под подробностями */
  const v11 = mode.endsWith('11')
  if (v11) mode = mode.slice(0, -2) as 'grow'
  if (mode === 'grow' || mode === 'rim' || mode === 'neon' || mode === 'bar') {
    const back = ST === 'veto' && CS ? [['Баны', 'Anubis · Train'], ['Пики', 'Mirage · Inferno'], ['Сейчас', 'банит ' + A.name]] as [string, string][] : f.tip.rows.slice(0, 3)
    const prog = ({ live: .7, delay: .4, late: .85, veto: VETO_AT / 7, side: .5, pre: .3, post: 1, cancel: 1, moved: .1, sub: .5, stand: .5 } as Record<string, number>)[ST] ?? .5
    return (
      <button type="button" className={'ms6 ms18 ms18--' + mode + (v11 ? ' ms18--v11' : '') + ' is-' + f.tone} aria-label={f.tip.t} style={{ '--prog': prog } as CSSProperties}>
        <span className="ms18-card">{v11 && <span className="ms22-glow" aria-hidden />}
          <span className="ms6-top"><Ic name={f.icon} size={12} /><span>{f.top}</span></span>
          <span className="ms6-main ms6-main--full">{f.main}</span>{mini}
          <span className="ms18-more">
            <span className="ms18-more-in">
              <span className="ms6-bot">{f.bottom}</span>
              <span className="ms18-rows">{back.map(([k, v], i) => <span key={i} className="ms14-row"><small>{k}</small><span>{v}</span></span>)}</span>
            </span>
          </span>
          {mode === 'bar' && <span className="ms18-bar" aria-hidden />}
        </span>
      </button>)
  }
  /** v14–v17 (дирижёр 02.12: «v11 больше всего; размытие плавнее — сейчас видно эллипс; не переворот, а что-то красивее»): без коробки, мягкое свечение слоями;
   *  наведение: fade — растворение с размытием, rise — подъём строк, bloom — свечение раскрывается в подложку, wipe — подробности проявляются мягкой маской слева направо */
  if (mode === 'fade' || mode === 'rise' || mode === 'bloom' || mode === 'wipe') {
    const back = ST === 'veto' && CS ? [['Баны', 'Anubis · Train'], ['Пики', 'Mirage · Inferno'], ['Сейчас', 'банит ' + A.name]] as [string, string][] : f.tip.rows.slice(0, 3)
    return (
      <button type="button" className={'ms6 ms14 ms14--' + mode + ' is-' + f.tone} aria-label={f.tip.t}>
        <span className="ms14-glow" aria-hidden />
        <span className="ms14-face">{face}</span>
        <span className="ms14-back">
          <span className="ms14-bt"><Ic name={f.icon} size={11} />{f.tip.t}</span>
          {back.map(([k, v], i) => <span key={i} className="ms14-row" style={{ '--i': i + 1 } as CSSProperties}><small>{k}</small><span>{v}</span></span>)}
        </span>
      </button>)
  }
  if (mode === 'flip' || mode === 'bare' || mode === 'glass' || mode === 'team') {
    const back = ST === 'veto' && CS ? [['Баны', 'Anubis · Train'], ['Пики', 'Mirage · Inferno'], ['Сейчас', 'банит ' + A.name]] as [string, string][] : f.tip.rows.slice(0, 3)
    /** v11–v13 (дирижёр 02.12: «флипается сама карточка; чёрный блок времени — фигово, обыграть»): вид — на обеих сторонах, переворачивается вся карточка; на обороте — заголовок цветом состояния */
    const v11 = mode !== 'flip'
    const logos = mode === 'team' ? { '--la': A.logo ? `url("${new URL(A.logo, location.href).href}")` : 'none', '--lb': B.logo ? `url("${new URL(B.logo, location.href).href}")` : 'none' } as CSSProperties : undefined
    return (
      <button type="button" className={'ms6 ms8 is-' + f.tone + (v11 ? ' ms11 ms11--' + mode : '')} aria-label={f.tip.t} style={logos}>
        <span className="ms8-in">
          <span className="ms8-face">{face}</span>
          <span className="ms8-back">{v11 && <span className="ms11-bt"><Ic name={f.icon} size={11} />{f.tip.t}</span>}{back.slice(0, v11 ? 3 : 3).map(([k, v], i) => <span key={i}><small>{k}</small><span>{v}</span></span>)}</span>
        </span>
      </button>)
  }
  if (mode === 'drawer') return <Drawer f={f} A={A} face={face} />
  return (
    <Popover label={f.tip.t} align="center" className="ms10-pop" trigger={<button type="button" className={'ms6 ms10 is-' + f.tone}>{face}</button>}>
      <span className={'ms10-card is-' + f.tone}>
        <span className="ms10-hd"><span className="ms10-ic"><Ic name={f.icon} size={16} /></span><b>{f.tip.t}</b></span>
        {ST === 'veto' && CS ? <span className="ms10-veto">{VETO.map((v, i) => <span key={v.map} className={'ms6-pip ms10-pip is-' + (i < VETO_AT ? v.act : i === VETO_AT ? 'now' : 'wait')}><b>{v.map}</b><small>{i < VETO_AT ? (v.act === 'ban' ? 'бан' : 'пик') + ' · ' + (v.by === 0 ? A.name : B.name) : i === VETO_AT ? 'банит ' + A.name : v.act === 'decider' ? 'десайдер' : '…'}</small></span>)}</span>
          : <span className="ms10-rows">{f.tip.rows.map(([k, v], i) => <span key={i}><small>{k}</small><span>{v}</span></span>)}</span>}
        {ACTION[ST] && <Button variant="secondary" size="sm" className="ms10-act">{ACTION[ST]}</Button>}
      </span>
    </Popover>)
}

/** v9: шторка — выезжает из-под обложки поверх страницы (не сдвигает её); держится, пока мышь на капсуле или на шторке */
function Drawer({ f, A, face }: { f: F; A: T; face: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [host, setHost] = useState<HTMLElement | null>(null)
  const [on, setOn] = useState(false)
  const t = useRef(0)
  useEffect(() => setHost(ref.current?.closest('.pcv') as HTMLElement | null), [])
  const open = () => { clearTimeout(t.current); setOn(true) }, close = () => { t.current = window.setTimeout(() => setOn(false), 120) }
  const cells: [string, string][] = ST === 'veto' && CS ? VETO.map((v, i) => [v.map, i < VETO_AT ? (v.act === 'ban' ? 'бан' : 'пик') : i === VETO_AT ? 'банит ' + A.name : v.act === 'decider' ? 'десайдер' : '…']) : f.tip.rows
  return (<>
    <button ref={ref} type="button" className={'ms6 ms9 is-' + f.tone + (on ? ' is-open' : '')} onMouseEnter={open} onMouseLeave={close} onFocus={open} onBlur={close}>{face}</button>
    {host && createPortal(
      <div className={'ms9-drawer is-' + f.tone + (on ? ' is-open' : '')} onMouseEnter={open} onMouseLeave={close} aria-hidden={!on}>
        <span className="ms9-t"><Ic name={f.icon} size={14} />{f.tip.t}</span>
        {cells.map(([k, v], i) => <span key={i} className="ms9-cell"><small>{k}</small><b>{v}</b></span>)}
      </div>, host)}
  </>)
}

/** v26–v29: общий каркас v11 + свой способ показать подробности */
function V26({ f, A, B, sa, sb, mode, mini }: { f: F; A: T; B: T; sa: number; sb: number; mode: 'cycle' | 'split' | 'scheme' | 'tape' | 'combo'; mini: ReactNode }) {
  const rows = ST === 'veto' && CS ? [['Баны', 'Anubis · Train'], ['Пики', 'Mirage · Inferno'], ['Сейчас', 'банит ' + A.name]] as [string, string][] : f.tip.rows
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const lines = [f.bottom, ...rows.map(([k, v]) => k + ' · ' + v)]
  useEffect(() => { if (mode !== 'cycle' || hold) return; const t = window.setInterval(() => setI((x) => (x + 1) % lines.length), 2800); return () => clearInterval(t) }, [mode, hold, lines.length])
  const top = <span className="ms6-top ms26-top"><Ic name={f.icon} size={12} /><span>{f.top}</span></span>
  const main = <><span className="ms6-main ms6-main--full">{f.main}</span>{mini}</>
  let bottom: ReactNode = <span className="ms6-bot">{f.bottom}</span>
  let aside: ReactNode = null
  if (mode === 'cycle') bottom = <span className="ms6-bot ms26-cyc" key={i}>{lines[i]}</span>
  if (mode === 'split') {
    const [l, r, b] = [rows[0], rows[1], rows[2]]
    aside = <>
      {l && <span className="ms27-note ms27-note--l"><small>{l[0]}</small><b>{l[1]}</b></span>}
      {r && <span className="ms27-note ms27-note--r"><small>{r[0]}</small><b>{r[1]}</b></span>}
    </>
    bottom = <span className="ms27-bot"><span className="ms6-bot">{f.bottom}</span><span className="ms6-bot ms27-why">{b ? b[1] : f.bottom}</span></span>
  }
  /** v30 (дирижёр 02.12: «совместить v28 и v27 — больше инфы, но только полезную»): разлёт v27 + схема v28 внизу; по бокам — только то, чего нет в схеме */
  if (mode === 'combo') {
    const u = useful(A, B)
    aside = <>
      {u[0] && <span className="ms27-note ms27-note--l"><small>{u[0][0]}</small><b>{u[0][1]}</b></span>}
      {u[1] && <span className="ms27-note ms27-note--r"><small>{u[1][0]}</small><b>{u[1][1]}</b></span>}
    </>
    bottom = <span className="ms27-bot"><span className="ms6-bot">{f.bottom}</span><span className="ms28">{scheme(A, B, sa, sb, rows)}</span></span>
  }
  if (mode === 'scheme') bottom = <span className="ms27-bot"><span className="ms6-bot">{f.bottom}</span><span className="ms28">{scheme(A, B, sa, sb, rows)}</span></span>
  const tape = mode === 'tape'
  return (
    <button type="button" className={'ms6 ms26 ms26--' + mode + (mode === 'combo' ? ' ms26--split' : '') + ' is-' + f.tone} aria-label={f.tip.t}
      onMouseEnter={(e) => { setHold(true); e.currentTarget.closest('.mcv-row')?.classList.add('is-spread') }} onMouseLeave={(e) => { setHold(false); e.currentTarget.closest('.mcv-row')?.classList.remove('is-spread') }}
      onFocus={(e) => e.currentTarget.closest('.mcv-row')?.classList.add('is-spread')} onBlur={(e) => e.currentTarget.closest('.mcv-row')?.classList.remove('is-spread')}>
      <span className="ms22-glow" aria-hidden />
      {tape ? <span className="ms29"><span className="ms29-in"><Ic name={f.icon} size={11} /><span className="ms29-word">{f.top}</span><span className="ms29-run">{rows.map(([k, v]) => k + ' · ' + v).join('   ·   ')}</span></span></span> : top}
      {main}
      {bottom}
      {aside}
    </button>)
}

/** v28: мини-схема по состоянию — в строку подписи */
function scheme(A: T, B: T, sa: number, sb: number, rows: [string, string][]): ReactNode {
  const line = (a: string, b: string, mid?: string, p = 1) => <span className="ms28-tl"><s>{a}</s><span className="ms28-line" style={{ '--p28': p } as CSSProperties}>{mid && <em>{mid}</em>}</span><b>{b}</b></span>
  switch (ST) {
    case 'delay': return line('17:12', '18:40', '+1:30')
    case 'late': return line('17:12', 'Сейчас', '+25′', .6)
    case 'moved': return line('02.12', '04.12', '16:00')
    case 'pre': return <span className="ms28-tl"><span>Сейчас</span><span className="ms28-line" style={{ '--p28': .35 } as CSSProperties}><em>1 ч 4 мин</em></span><b>17:12</b></span>
    case 'cancel': return <span className="ms28-ic"><s>17:12</s><Ic name="x-circle" size={11} /><b>W.O. · 1 : 0</b></span>
    case 'sub': case 'stand': { const r = (rows.find(([k]) => k === 'Вместо')?.[1] ?? ' играет ').split(' играет '); return <span className="ms28-ic"><s>{r[0]}</s><Ic name="swap" size={11} /><b>{r[1]}</b></span> }
    case 'live': return CS ? <span className="ms28-rounds"><b>9</b><span className="ms28-split" style={{ '--a': 9, '--b': 7 } as CSSProperties} /><b>7</b></span> : line('0′', '33′', '', .73)
    case 'post': return <span className="ms28-maps">{Array.from({ length: sa + sb }, (_, k) => <i key={k} className={(k % 2 === 0) === (sa > sb) ? 'is-a' : 'is-b'} />)}<span>{sa > sb ? A.name : B.name}</span></span>
    case 'veto': return CS ? <span className="ms28-ic">2 бана · 2 пика · <b>Ход {A.name}</b></span> : <span className="ms28-ic">{A.name} 3 пика · {B.name} 2 · <b>Ход {B.name}</b></span>
    case 'side': return CS ? <span className="ms28-ic">Mirage · <b>CT</b> или <b>T</b> — {B.name}</span> : <span className="ms28-ic"><Ic name="sun" size={11} />Свет или<Ic name="moon" size={11} />Тьма — {A.name}</span>
  }
}

/** v30: по бокам — только полезное и без повтора схемы (что случилось, почему, когда обновили) */
function useful(A: T, B: T): [string, string][] {
  switch (ST) {
    case 'pre': return [['Очные встречи', '0 : 1'], ['Серия', 'До 2 побед']]
    case 'live': return CS ? [['Стороны', `${A.name} — T`], ['Последний', `Пистолетка ${B.name}`]] : [['Золото', `+6,2k ${A.name}`], ['Убийства', '21 : 14']]
    case 'post': return [['Победа', A.name], ['Конец', 'В 19:40']]
    case 'delay': return [['Почему', 'Прошлый матч'], ['Обновлено', '5 мин назад']]
    case 'late': return [['Почему', 'Команд нет'], ['Обновлено', '2 мин назад']]
    case 'moved': return [['Почему', 'Организатор'], ['Объявлено', '01.12 в 21:00']]
    case 'cancel': return [['Нет связи', B.name], ['Тех. победа', A.name]]
    case 'sub': return [['Команда', A.name], ['Замена', 'На матч']]
    case 'stand': return [['Команда', B.name], ['Замена', 'На турнир']]
    case 'veto': return CS ? [['Баны', 'Anubis · Train'], ['Пики', 'Mirage · Inferno']] : [['Свет', A.name], ['Тьма', B.name]]
    case 'side': return CS ? [['Пик карты', A.name], ['Выбор стороны', B.name]] : [['Жребий', A.name], ['Второе', B.name]]
  }
  return []
}

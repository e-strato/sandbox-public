/** Лаба 195-1 «(D) Матч — состояния», v3–v5 (дирижёр 02.12: «всё в обложке, обложка почти не выше, плотно, больше иконок, три разные идеи; и обычные состояния — до матча, идёт, завершён»).
 *  Подменяет @/engine/match/MatchCover при сборке (_build.mjs). Остальная страница — продукт (Dota v35 / концепт CS). Исходник v1–v2 — _v1v2/.
 *  v6 (look=fixed, дирижёр 02.12: «все разные, выезжает, кнопки не двигаешь — сфокусируйся на центральном блоке: один размер, единообразно, тексты короткие, подробно — при наведении») — _src/Fixed.tsx.
 *  ?st= pre · live · post · delay · late · moved · cancel · sub · stand · veto · side   ?look= board (v3 табло) · rail (v4 рельс этапов) · badges (v5 значки у команд)   ?game= dota · cs
 *  v7: на вкладке карты обложка маленькая, как в продукте (в v3–v6 была всегда крупной — нарушение). ‼️ Время, причины, замены, вето, счёт — пример. */
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Breadcrumbs } from '@/atoms/Breadcrumbs'
import { EntityTag, useEntityHref } from '@/atoms/EntityTag'
import { Popover } from '@/atoms/Popover'
import { DB } from '@/data/db'
import { PhIcon, PLATFORM } from '@/engine/common/PageHeader/v6/icons'
import { EXAMPLE_STREAMS } from '@/engine/common/PageHeader/v6/data'
import { PhAbout } from '@/engine/common/PageHeader/v6/PageHeader'
import { tourFmt, tourRows } from '@/engine/common/PageHeader/v6/MatchPageHeader'
import { siteHeadH } from '@/engine/common/useSideSticky'
import { team } from '@/engine/team/data'
import { dbx, seriesMatch } from '@/match/data/series'
import { tourHead } from '@/tournament/data/tour'
import type { MatchState } from '@/match/state'
import '@/engine/common/PageHeader/v6/PageHeader.css'
import '@/engine/common/PageCover/v1/PageCover.css'
import '@/engine/match/MatchCover/v2/MatchCover.css'
import './ms.css'
import { Ic, type IcName } from './icons'
import { FixedCenter } from './Fixed'

export type St = 'pre' | 'live' | 'post' | 'delay' | 'late' | 'moved' | 'cancel' | 'sub' | 'stand' | 'veto' | 'side'
const Q = new URLSearchParams(location.search)
export const ST = (Q.get('st') || 'live') as St
const LOOK = (Q.get('look') || 'board') as 'board' | 'rail' | 'badges' | 'fixed' | 'flip' | 'drawer' | 'card' | 'bare' | 'glass' | 'team' | 'fade' | 'rise' | 'bloom' | 'wipe' | 'grow' | 'rim' | 'neon' | 'bar' | 'grow11' | 'rim11' | 'neon11' | 'bar11' | 'cycle' | 'split' | 'scheme' | 'tape' | 'combo'
export const CS = Q.get('game') === 'cs'
const FIX = ['fixed', 'flip', 'drawer', 'card', 'bare', 'glass', 'team', 'fade', 'rise', 'bloom', 'wipe', 'grow', 'rim', 'neon', 'bar', 'grow11', 'rim11', 'neon11', 'bar11', 'cycle', 'split', 'scheme', 'tape', 'combo'].includes(Q.get('look') || '')
type Tone = 'live' | 'warn' | 'bad' | 'on' | 'dim'

const D = 140
export const VETO: { map: string; act: 'ban' | 'pick' | 'decider'; by: 0 | 1 | null }[] = [
  { map: 'Anubis', act: 'ban', by: 0 }, { map: 'Train', act: 'ban', by: 1 }, { map: 'Mirage', act: 'pick', by: 0 }, { map: 'Inferno', act: 'pick', by: 1 },
  { map: 'Nuke', act: 'ban', by: 0 }, { map: 'Ancient', act: 'ban', by: 1 }, { map: 'Dust2', act: 'decider', by: null },
]
export const VETO_AT = 4   // ход 5 из 7: FaZe банит

export function roster(id: string): string[] {
  const ps = Object.values((DB().data.players ?? {}) as Record<string, { nick: string; team?: string }>).filter((p) => p.team === id).map((p) => p.nick)
  return ps.length ? ps : ['player1', 'player2', 'player3', 'player4', 'player5']
}

type Badge = { icon: IcName; text: string; tone?: Tone | 'ct' | 't' | 'radiant' | 'dire' }
/** Модель состояния — одна на три вида */
type Model = {
  word: string; tone: Tone; icon: IcName
  main: string; mainKind: 'flip' | 'score' | 'word'
  old?: string; sub?: string
  why?: { icon: IcName; text: string }
  /** этап на рельсе: 0 время, 1–2 старт, 3.. карты, последний — итог */
  stage: number
  badges: [Badge[], Badge[]]
}

export function MatchCover({ state, small = false }: { state: MatchState; small?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  /** v7 (дирижёр 02.12: «правило, которое нельзя нарушать»): как MatchCover v2 — на вкладке карты обложка сразу маленькая; f — сжатие вкладкой, итог --p = max(прокрутка, f) */
  const k = useRef({ f: small ? 1 : 0, run: () => {} })
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const R = document.documentElement, set = (x: number) => el.style.setProperty('--p', String(x))
    set(1); const h1 = el.querySelector<HTMLElement>('.pcv-card')!.offsetHeight, hc = el.offsetHeight
    const sa = el.querySelector<HTMLElement>('.mcv-side--a')
    const aw = () => { if (!sa) return; const p0 = el.style.getPropertyValue('--p'); set(1); sa.style.width = 'max-content'; el.style.setProperty('--aw', Math.ceil(sa.getBoundingClientRect().width) + 2 + 'px'); sa.style.width = ''; set(Number(p0) || 0) }
    set(0); const dh = el.offsetHeight - hc
    R.style.setProperty('--page-head-bottom', siteHeadH() - 1 + h1 + 'px')
    const top0 = el.getBoundingClientRect().top + window.scrollY
    const run = () => { const sp = Math.max(0, Math.min(1, (window.scrollY - (top0 - siteHeadH())) / D)), x = Math.max(sp, k.current.f)
      set(x); el.style.marginBottom = Math.min(sp, x) * dh + 'px'; el.classList.toggle('is-stuck', x > 0); el.classList.toggle('is-compact', x > .5) }   // v8: сжатый вид центра — с половины сжатия (is-stuck горит уже при 0,07 — обложка ниже шапки сайта)
    k.current.run = run
    aw(); document.fonts?.ready.then(() => { aw(); run() })
    /** v32: прокрутка — не чаще кадра (событие scroll бывает 2–3 раза за кадр) */
    let raf = 0; const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; run() }) }
    run(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); R.style.removeProperty('--page-head-bottom') }
  }, [])
  useLayoutEffect(() => {
    const to = small ? 1 : 0, from = k.current.f; if (from === to) return
    const t0 = performance.now(); let raf = 0
    const step = (t: number) => { const a = Math.min(1, (t - t0) / 220), e = 1 - Math.pow(1 - a, 3)
      k.current.f = from + (to - from) * e; k.current.run(); if (a < 1) raf = requestAnimationFrame(step) }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [small])

  const m = seriesMatch(state) as ReturnType<typeof seriesMatch> & { stage?: string }
  const h = tourHead('ti'), href = useEntityHref()
  const T = (id: string) => { let t: ReturnType<typeof team> | null = null; try { t = team(id) } catch { /* нет цифр */ }
    const db = DB() as unknown as { team: (x: string) => { logo?: string; tag?: string } | null; url: (x?: string) => string | null }
    return { id, name: dbx().name(id), tag: db.team(id)?.tag || dbx().name(id), logo: t?.logo ?? db.url(db.team(id)?.logo) ?? undefined } }
  const A = T(m.a), B = T(m.b)
  const rid = (i: 0 | 1) => (CS ? (i ? 'the-mongolz' : 'faze-clan') : i ? m.b : m.a)
  const [sa, sb] = m.score ?? [0, 0]
  const M = model({ A, B, sa, sb, bo: m.bo || 3, rid })
  const win = ST === 'post' ? (sa > sb ? 0 : 1) : -1
  const dim = (i: 0 | 1) => (ST === 'post' && win !== i) || (ST === 'cancel' && i === 1)

  const flip = (s: string) => <span className="mcv-flip num">{s.split('').map((c, i) => c === ':' || c === '.' ? <i key={i}>{c}</i> : <span key={i}>{c}</span>)}</span>
  const mainEl = M.mainKind === 'flip' ? flip(M.main) : M.mainKind === 'score' ? <b className="num">{M.main}</b> : <span className="ms-big">{M.main}</span>
  const name = (t: typeof A, i: 0 | 1) => <span className={'mcv-name' + (dim(i) ? ' is-lose' : '')}>{t.name}</span>

  let center: ReactNode
  if (FIX) {
    center = <FixedCenter A={A} B={B} sa={sa} sb={sb} rid={rid} mode={(LOOK === 'fixed' ? 'tip' : LOOK) as 'flip'} />
  } else if (LOOK === 'board') {
    center = (
      <span className={'ms3-cap is-' + M.tone}>
        <span className="ms3-cap__top"><Ic name={M.icon} size={12} />{M.word}{M.old && <s>{M.old}</s>}</span>
        <span className="ms3-cap__main">{ST === 'veto' && CS ? <VetoPips /> : mainEl}</span>
        {M.sub && <span className="ms3-cap__sub">{M.sub}</span>}
      </span>)
  } else if (LOOK === 'rail') {
    center = <span className="ms-kick">{M.old && <s className="ms-old num">{M.old}</s>}{mainEl}</span>
  } else {
    center = (
      <span className="ms5-mid">
        <span className={'ms5-state is-' + M.tone}><Ic name={M.icon} size={12} />{M.word}</span>
        {mainEl}
        {(M.old || M.sub) && <span className="ms5-sub">{M.old && <s>{M.old}</s>}{M.sub}</span>}
      </span>)
  }
  const side = (t: typeof A, i: 0 | 1) => {
    const logo = t.logo && <img className="mcv-logo" src={t.logo} alt="" />
    if (LOOK !== 'badges') return <>{logo}{name(t, i)}</>
    const bs = M.badges[i]
    return (<>
      {logo}
      <span className="ms5-team">
        {name(t, i)}
        {bs.length > 0 && <span className="ms5-badges">{bs.map((b, j) => <span key={j} className={'ms5-b is-' + (b.tone || 'on')} title={b.text}><Ic name={b.icon} size={12} /><span>{b.text}</span></span>)}</span>}
      </span>
    </>)
  }
  return (<>
    <Breadcrumbs className="ph-crumbs ph2-crumbs" items={[{ label: 'Турниры' }, { label: h.name, href: href('tour', m.tour) }, { label: `${A.name} — ${B.name}` }]} />
    <section ref={ref} className={'pcv mcv ms ms--' + LOOK + (FIX ? ' ms--fixed' : '') + ' is-' + ST + ' tone-' + M.tone}>
      <div className="pcv-card">
        <div className="pcv-blur mcv-blur">{A.logo && <img className="mcv-blur-a" src={A.logo} alt="" />}{B.logo && <img className="mcv-blur-b" src={B.logo} alt="" />}</div>
        {LOOK === 'board' && <div className="ms3-tint" />}
        <div className="mcv-row">
          <div className="mcv-side mcv-side--a">{side(A, 0)}</div>
          <span className="mcv-kick">{center}</span>
          <div className="mcv-side mcv-side--b">{side(B, 1)}</div>
        </div>
        <div className="pcv-chips">
          <EntityTag kind="tour" id={m.tour} size="s" label={h.name} />
          <span className="pcv-chip"><span>{m.bo ? `Bo${m.bo}` : 'Серия'}</span></span>
          {m.stage && <span className="pcv-chip"><span>{m.stage}</span></span>}
          {!FIX && M.why && <span className={'pcv-chip ms-why is-' + M.tone} title={M.why.text}><Ic name={M.why.icon} size={13} /><span>{M.why.text}</span></span>}
        </div>
        {LOOK === 'rail' && <Rail M={M} bo={m.bo || 3} names={[A.tag, B.tag]} />}
        <div className="mcv-about">
          <Popover label="О турнире" align="end" className="ph2-pop ph2-pop--about" trigger={<button type="button" className="ph2-btn"><PhIcon name="info" size={15} />О турнире</button>}>
            <PhAbout title={h.name} logo={h.logo} rows={tourRows('ti')} format={tourFmt('ti')} /></Popover>
          {ST !== 'post' && ST !== 'cancel' && <Streams live={ST === 'live'} />}
        </div>
      </div>
    </section>
  </>)
}

/** Состояние → что показать (одно на три вида) */
function model({ A, B, sa, sb, bo, rid }: { A: { name: string; tag: string }; B: { name: string; tag: string }; sa: number; sb: number; bo: number; rid: (i: 0 | 1) => string }): Model {
  const sides: [Badge, Badge] = CS ? [{ icon: 'shield', text: 'T', tone: 't' }, { icon: 'shield', text: 'CT', tone: 'ct' }] : [{ icon: 'sun', text: 'Свет', tone: 'radiant' }, { icon: 'moon', text: 'Тьма', tone: 'dire' }]
  const none: [Badge[], Badge[]] = [[], []]
  switch (ST) {
    case 'pre': return { word: 'Сегодня', tone: 'dim', icon: 'clock', main: '17:12', mainKind: 'flip', sub: 'через 1 ч 4 мин', stage: 0, badges: none }
    case 'live': {
      const cur = sa + sb + 1
      const k = (n: number, i: 0 | 1): Badge[] => [sides[i], CS ? { icon: 'target', text: n + ' раунд.' } : { icon: 'swords', text: n + ' убийств' }]
      return { word: `Идёт · Map ${cur}`, tone: 'live', icon: 'live', main: `${sa} : ${sb}`, mainKind: 'score', sub: CS ? 'Dust2 · 9:7 по раундам' : '33′ · +6,2k золота у ' + A.tag, stage: 2 + cur,
        why: CS ? { icon: 'target', text: 'Пистолетка второй половины — ' + B.tag } : { icon: 'swords', text: 'Рошан у ' + A.tag + ' — 31′' },
        badges: CS ? [k(9, 0), k(7, 1)] : [k(21, 0), k(14, 1)] }
    }
    case 'post': return { word: 'Завершён', tone: 'dim', icon: 'flag', main: `${sa} : ${sb}`, mainKind: 'score', sub: '19:40 · ' + (sa + sb) + ' карты', stage: 3 + bo,
      badges: [sa > sb ? [{ icon: 'trophy', text: 'Победа' }] : [], sb > sa ? [{ icon: 'trophy', text: 'Победа' }] : []] }
    case 'delay': return { word: 'Задержка', tone: 'warn', icon: 'hourglass', main: '18:40', mainKind: 'flip', old: '17:12', sub: '+1 ч 30 мин', stage: 0,
      why: { icon: 'clock', text: 'Затянулся предыдущий матч' }, badges: none }
    case 'late': return { word: 'Ждём старта', tone: 'warn', icon: 'hourglass', main: 'Скоро старт', mainKind: 'word', old: '17:12', sub: 'позже на 25 мин', stage: 0,
      why: { icon: 'server', text: 'Команды ещё не на сервере' }, badges: none }
    case 'moved': return { word: 'Перенесён', tone: 'warn', icon: 'cal-move', main: '04.12', mainKind: 'flip', old: '02.12', sub: 'в 16:00', stage: 0,
      why: { icon: 'info', text: 'Решение организатора' }, badges: none }
    case 'cancel': return { word: 'Отменён', tone: 'bad', icon: 'x-circle', main: 'Отменён', mainKind: 'word', old: '17:12', sub: 'тех. победа ' + A.tag, stage: 0,
      why: { icon: 'wifi-off', text: `У ${B.name} пропал интернет, замены нет` },
      badges: [[{ icon: 'check', text: 'Тех. победа' }], [{ icon: 'wifi-off', text: 'Нет связи', tone: 'bad' }]] }
    case 'sub': { const out = roster(rid(0))[3] ?? 'player4', inn = CS ? 'EliGE' : 'Ghost'
      return { word: 'Замена', tone: 'warn', icon: 'swap', main: '17:12', mainKind: 'flip', sub: `${A.tag}: ${inn} ⇄ ${out}`, stage: 0,
        why: { icon: 'swap', text: `${A.tag}: ${inn} вместо ${out} — только на этот матч` },
        badges: [[{ icon: 'swap', text: `${inn} ⇄ ${out}`, tone: 'warn' }], []] } }
    case 'stand': { const out = roster(rid(1))[1] ?? 'player2', inn = CS ? 'Senzu' : 'Stand-in'
      return { word: 'Стенд-ин', tone: 'on', icon: 'user-plus', main: '17:12', mainKind: 'flip', sub: `${B.tag} · на весь турнир`, stage: 0,
        why: { icon: 'user-plus', text: `${B.tag}: ${inn} вместо ${out} — на весь турнир` },
        badges: [[], [{ icon: 'user-plus', text: `${inn} · турнир` }]] } }
    case 'veto': return CS
      ? { word: 'Вето · ход 5 из 7', tone: 'on', icon: 'map', main: 'Вето', mainKind: 'word', sub: `${A.tag} банит карту`, stage: 1,
        why: { icon: 'map', text: 'Bo3: бан, бан, пик, пик, бан, бан, десайдер' },
        badges: [[{ icon: 'ban', text: 'Anubis' }, { icon: 'pin', text: 'Mirage' }, { icon: 'hourglass', text: 'банит…' }], [{ icon: 'ban', text: 'Train' }, { icon: 'pin', text: 'Inferno' }]] }
      : { word: 'Драфт · ход 14 из 24', tone: 'on', icon: 'swords', main: 'Драфт', mainKind: 'word', sub: `Map 1 · пикает ${B.tag}`, stage: 2,
        why: { icon: 'swords', text: 'Captains Mode: 7 банов и 5 пиков у каждой' },
        badges: [[sides[0], { icon: 'swords', text: '3 пика' }], [sides[1], { icon: 'hourglass', text: 'пикает…' }]] }
    case 'side': return CS
      ? { word: 'Выбор стороны', tone: 'on', icon: 'shield', main: 'Mirage', mainKind: 'word', sub: `Map 1 · выбирает ${B.tag}`, stage: 2,
        why: { icon: 'pin', text: `Пик ${A.tag} — сторону выбирает соперник` },
        badges: [[{ icon: 'pin', text: 'Пик Mirage' }], [{ icon: 'hourglass', text: 'CT или T?' }]] }
      : { word: 'Жребий', tone: 'on', icon: 'coin', main: 'Сторона', mainKind: 'word', sub: `Map 1 · выбирает ${A.tag}`, stage: 1,
        why: { icon: 'coin', text: `${A.tag} выиграла жребий: сторона или первый пик` },
        badges: [[{ icon: 'coin', text: 'Жребий' }, { icon: 'hourglass', text: 'Свет / Тьма?' }], [{ icon: 'swords', text: 'Первый пик?' }]] }
  }
}

/** v3: вето в табло — 7 карт: бан зачёркнут, пик рамкой, текущий ход светится */
function VetoPips() {
  return (
    <span className="ms3-pips">
      {VETO.map((v, i) => <span key={v.map} title={v.map} className={'ms3-pip is-' + (i < VETO_AT ? v.act : i === VETO_AT ? 'now' : 'wait')}>{i <= VETO_AT ? v.map.slice(0, 3) : '·'}</span>)}
    </span>
  )
}

/** v4: рельс этапов внизу обложки */
function Rail({ M, bo, names }: { M: Model; bo: number; names: string[] }) {
  const pre: { label: string; icon: IcName }[] = CS ? [{ label: 'Вето', icon: 'map' }, { label: 'Сторона', icon: 'shield' }] : [{ label: 'Жребий', icon: 'coin' }, { label: 'Драфт', icon: 'swords' }]
  const nodes = [{ label: ST === 'moved' ? '04.12 · 16:00' : ST === 'delay' ? '≈ 18:40' : '17:12', icon: (ST === 'moved' ? 'cal-move' : 'clock') as IcName }, ...pre,
    ...Array.from({ length: bo }, (_, i) => ({ label: 'Map ' + (i + 1), icon: 'play' as IcName })), { label: 'Итог', icon: 'trophy' as IcName }]
  const cur = Math.min(M.stage, nodes.length - 1)
  const late = ST === 'delay' || ST === 'late'
  const label = (i: number, n: string) => i !== cur ? n
    : ST === 'veto' ? (CS ? 'Вето 5/7 · ' + names[0] : 'Драфт 14/24 · ' + names[1])
    : ST === 'side' ? (CS ? 'Сторона · ' + names[1] : 'Жребий · ' + names[0])
    : ST === 'live' ? n + ' · ' + (CS ? '9:7' : '33′')
    : ST === 'cancel' ? 'Отменён' : ST === 'late' ? 'Ждём старта' : n
  return (
    <div className={'ms4-rail is-' + M.tone}>
      {nodes.map((n, i) => (
        <span key={i} className="ms4-seg">
          {i > 0 && <span className={'ms4-line' + (i <= cur ? ' is-past' : '') + (i === 1 && late ? ' is-stretch' : '')}>{i === 1 && late && <em>{ST === 'delay' ? '+1:30' : '+0:25'}</em>}</span>}
          <span className={'ms4-node is-' + (i < cur ? 'past' : i === cur ? 'now' : 'next')} title={n.label}>
            <Ic name={i === cur && ST === 'cancel' ? 'x-circle' : i === cur && ST === 'live' ? 'live' : n.icon} size={12} />
            <span>{label(i, n.label)}</span>
          </span>
        </span>
      ))}
    </div>
  )
}

function Streams({ live }: { live?: boolean }) {
  const list = EXAMPLE_STREAMS
  return (
    <Popover label="Трансляции" align="end" className="ph2-pop ph2-pop--tv" trigger={
      <button type="button" className={'ph2-btn ph2-btn--tv' + (live ? ' ph2-btn--live' : '')} title="Трансляции" aria-label={'Трансляции: ' + list.length}>{live && <span className="ph2-live"><i />Идёт</span>}<PhIcon name="cast" size={15} /><small>{list.length}</small></button>}>
      <b className="ph2-pop__t">Трансляции</b>
      {list.map((s, i) => <a key={i} className="ph2-stream" href={s.url ?? '#'} target="_blank" rel="noreferrer">{PLATFORM[s.platform].logo}{PLATFORM[s.platform].name}<small>{s.lang}</small><PhIcon name="external" size={16} /></a>)}
    </Popover>)
}

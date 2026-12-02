/* ‼️ Исходник v1–v2 (сборки _d1 / _c1), заморожен 02.12; новые — ../StateCover.tsx */
/** Лаба 195-1 «(D) Матч — состояния»: шапка-обложка матча с особыми состояниями. Подменяет @/engine/match/MatchCover при сборке (_build.mjs),
 *  остальная страница — продуктовая (Dota v35 / концепт CS). От MatchCover v2 (ui/, только чтение): та же обложка, сжатие при прокрутке, «О турнире», трансляции.
 *  ?st= delay · late · moved · cancel · sub · stand · veto · side   ?look= cover (всё в обложке) · block (обложка + блок «Статус матча» под ней)   ?game= dota · cs
 *  ‼️ Время, причины, замены, вето — пример. */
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

export type St = 'delay' | 'late' | 'moved' | 'cancel' | 'sub' | 'stand' | 'veto' | 'side'
const Q = new URLSearchParams(location.search)
export const ST = (Q.get('st') || 'delay') as St
const LOOK = (Q.get('look') || 'cover') as 'cover' | 'block'
const CS = Q.get('game') === 'cs'
type Tone = 'warn' | 'bad' | 'on'

const D = 140
const MAPS = ['Ancient', 'Anubis', 'Dust2', 'Inferno', 'Mirage', 'Nuke', 'Train']
/** Вето Bo3: A бан, B бан, A пик, B пик, A бан, B бан, десайдер */
const VETO: { map: string; act: 'ban' | 'pick' | 'decider'; by: 0 | 1 | null }[] = [
  { map: 'Anubis', act: 'ban', by: 0 }, { map: 'Train', act: 'ban', by: 1 }, { map: 'Mirage', act: 'pick', by: 0 }, { map: 'Inferno', act: 'pick', by: 1 },
  { map: 'Nuke', act: 'ban', by: 0 }, { map: 'Ancient', act: 'ban', by: 1 }, { map: 'Dust2', act: 'decider', by: null },
]

/** Игрок состава (из базы: команда → игроки), нет — пример */
function roster(id: string): string[] {
  const ps = Object.values((DB().data.players ?? {}) as Record<string, { nick: string; team?: string }>).filter((p) => p.team === id).map((p) => p.nick)
  return ps.length ? ps : ['player1', 'player2', 'player3', 'player4', 'player5']
}

export function MatchCover({ state, small = false }: { state: MatchState; small?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const k = useRef({ f: small ? 1 : 0, run: () => {} })
  // как MatchCover v2: сжатие от прокрутки и вкладки карты
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const R = document.documentElement, set = (x: number) => el.style.setProperty('--p', String(x))
    set(1); const h1 = el.querySelector<HTMLElement>('.pcv-card')!.offsetHeight, hc = el.offsetHeight
    const sa = el.querySelector<HTMLElement>('.mcv-side--a')
    const aw = () => { if (!sa) return; const p0 = el.style.getPropertyValue('--p'); set(1); sa.style.width = 'max-content'; el.style.setProperty('--aw', Math.ceil(sa.getBoundingClientRect().width) + 2 + 'px'); sa.style.width = ''; set(Number(p0) || 0) }
    aw(); document.fonts?.ready.then(() => { aw(); k.current.run() })
    set(0); const dh = el.offsetHeight - hc
    R.style.setProperty('--page-head-bottom', siteHeadH() - 1 + h1 + 'px')
    const top0 = el.getBoundingClientRect().top + window.scrollY
    const run = () => { const sp = Math.max(0, Math.min(1, (window.scrollY - (top0 - siteHeadH())) / D)), x = Math.max(sp, k.current.f)
      set(x); el.style.marginBottom = Math.min(sp, x) * dh + 'px'; el.classList.toggle('is-stuck', x > 0) }
    k.current.run = run
    run(); window.addEventListener('scroll', run, { passive: true })
    return () => { window.removeEventListener('scroll', run); R.style.removeProperty('--page-head-bottom') }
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
  const A = T(m.a), B = T(m.b), tm = [A, B]
  // CS: команды матча в базе подменены (FaZe, MongolZ), а игроки CS записаны под их настоящими id
  const rid = (i: 0 | 1) => (CS ? (i ? 'the-mongolz' : 'faze-clan') : i ? m.b : m.a)
  const rA = roster(rid(0))

  // ── состояние: подпись, тон, центр обложки, пояснение, что показать ниже ──
  const flip = (s: string) => <span className="mcv-flip num">{s.split('').map((c, i) => c === ':' || c === '.' ? <i key={i}>{c}</i> : <span key={i}>{c}</span>)}</span>
  let word = '', tone: Tone = 'on', center: ReactNode = flip('17:12'), note: ReactNode = null, extra: ReactNode = null, sub: { i: 0 | 1; scope: 'match' | 'tour'; text: string } | null = null
  let streams = true, dim = false
  const step = (CS ? ['Анонс', 'Вето', 'Сторона', 'Map 1'] : ['Анонс', 'Сторона', 'Драфт', 'Map 1'])
  let cur = 0
  switch (ST) {
    case 'delay': word = 'Задержка'; tone = 'warn'; center = <span className="ms-kick"><s className="ms-old num">17:12</s>{flip('18:40')}</span>
      note = <>Старт ≈ в 18:40 — задержка ≈ 1 ч 30 мин: затянулся предыдущий матч</>; break
    case 'late': word = 'Задерживается'; tone = 'warn'; center = <span className="ms-kick"><s className="ms-old num">17:12</s><span className="ms-big">Скоро старт</span></span>
      note = <>Время старта прошло 25 мин назад — команды ещё не на сервере. Время не уходит в минус: ждём начала</>; break
    case 'moved': word = 'Перенесён'; tone = 'warn'; center = <span className="ms-kick"><s className="ms-old num">02.12 · 17:12</s>{flip('04.12')}</span>
      note = <>Новое время — 04.12 в 16:00. Решение организатора: перегрузка сцены</>; break
    case 'cancel': word = 'Отменён'; tone = 'bad'; center = <span className="ms-kick"><s className="ms-old num">17:12</s><span className="ms-big">Отменён</span></span>
      note = <>У {B.name} у игрока пропал интернет, замены нет — {A.name} проходит дальше тех. победой</>; streams = false; dim = true; break
    case 'sub': sub = { i: 0, scope: 'match', text: `${CS ? 'EliGE' : 'Ghost'} вместо ${rA[3] ?? rA[0]}` }; word = 'Замена на матч'; tone = 'warn'
      note = <>Внезапная замена у {A.name}: {sub.text} — болезнь, только на этот матч</>; break
    case 'stand': sub = { i: 1, scope: 'tour', text: `${CS ? 'Senzu' : 'Stand-in'} вместо ${roster(rid(1))[1] ?? ''}` }; word = 'Замена на турнир'; tone = 'on'
      note = <>Стенд-ин у {B.name} на весь турнир: {sub.text} — визовые проблемы</>; break
    case 'veto': if (!CS) break
      word = 'Вето карт'; cur = 1; center = <span className="ms-kick"><span className="ms-big">Вето · ход 5 из 7</span><small className="ms-sm">{A.tag} банит карту</small></span>
      note = <>Bo3: бан, бан, пик, пик, бан, бан — последняя карта десайдер</>
      extra = <Veto upto={4} names={tm.map((x) => x.tag)} />; break
    case 'side': cur = CS ? 2 : 1; word = 'Выбор стороны'
      if (CS) { center = <span className="ms-kick"><span className="ms-big">Mirage · Map 1</span><small className="ms-sm">{B.tag} выбирает сторону</small></span>
        note = <>Карту пикнула {A.name} — сторону на ней выбирает соперник</>
        extra = <Veto upto={7} names={tm.map((x) => x.tag)} now="Mirage" sides /> }
      else { center = <span className="ms-kick"><span className="ms-big">Выбор стороны</span><small className="ms-sm">Map 1 · {A.tag} выбирает</small></span>
        note = <>{A.name} выиграла жребий: выбирает сторону (Свет / Тьма) или очерёдность драфта</>
        extra = <div className="ms-tiles"><span className="ms-tile is-now"><b>Свет или Тьма</b><small>{A.tag} решает</small></span><span className="ms-tile is-wait"><b>Первый пик</b><small>достанется {B.tag}, если {A.tag} выберет сторону</small></span></div> }
      break
  }
  const name = (t: typeof A, i: 0 | 1) => <span className={'mcv-name' + (dim ? ' is-lose' : '')}>{t.name}{sub && sub.i === i && <span className={'ms-sub' + (sub.scope === 'match' ? ' is-hot' : '')} title={sub.text}>{sub.scope === 'match' ? 'Замена' : 'Стенд-ин'}</span>}</span>
  const chip = <span className={'ms-chip is-' + tone}><i />{word}</span>
  const steps = <span className="ms-steps">{step.map((s, i) => <span key={i} className={'ms-step' + (i < cur ? ' is-past' : i === cur ? ' is-now is-' + tone : '')}>{s}</span>)}</span>
  return (<>
    <Breadcrumbs className="ph-crumbs ph2-crumbs" items={[{ label: 'Турниры' }, { label: h.name, href: href('tour', m.tour) }, { label: `${A.name} — ${B.name}` }]} />
    <section ref={ref} className={'pcv mcv ms ms--' + LOOK + ' is-' + ST} style={{ ['--ms-x' as string]: LOOK === 'cover' ? (note ? 14 : 0) + (extra ? 68 : 0) + 'px' : '0px' }}>
      <div className="pcv-card">
        <div className="pcv-blur mcv-blur">{A.logo && <img className="mcv-blur-a" src={A.logo} alt="" />}{B.logo && <img className="mcv-blur-b" src={B.logo} alt="" />}</div>
        <div className="mcv-row">
          <div className="mcv-side mcv-side--a">{A.logo && <img className="mcv-logo" src={A.logo} alt="" />}{name(A, 0)}</div>
          <span className="mcv-kick">{LOOK === 'cover' ? center : ST === 'cancel' ? <span className="ms-big">Отменён</span> : ST === 'moved' ? flip('04.12') : ST === 'late' ? <span className="ms-big">Скоро старт</span> : ST === 'delay' ? flip('18:40') : flip('17:12')}</span>
          <div className="mcv-side mcv-side--b">{B.logo && <img className="mcv-logo" src={B.logo} alt="" />}{name(B, 1)}</div>
        </div>
        <div className="pcv-chips">
          <EntityTag kind="tour" id={m.tour} size="s" label={h.name} />
          <span className="pcv-chip"><span>{m.bo ? `Bo${m.bo}` : 'Серия'}</span></span>
          {m.stage && <span className="pcv-chip"><span>{m.stage}</span></span>}
          {word && chip}
        </div>
        {LOOK === 'cover' && (note || extra) && <div className="ms-in">{extra}{note && <p className={'ms-note is-' + tone}>{note}</p>}</div>}
        <div className="mcv-about">
          <Popover label="О турнире" align="end" className="ph2-pop ph2-pop--about" trigger={<button type="button" className="ph2-btn"><PhIcon name="info" size={15} />О турнире</button>}>
            <PhAbout title={h.name} logo={h.logo} rows={tourRows('ti')} format={tourFmt('ti')} /></Popover>
          {streams && <Streams />}
        </div>
      </div>
    </section>
    {LOOK === 'block' && word && (
      <section className="ms-block">
        <div className="ms-block__hd"><span className={'ms-chip is-' + tone}><i />{word}</span>{steps}</div>
        {note && <p className="ms-block__note">{note}</p>}
        {extra}
      </section>
    )}
  </>)
}

function Veto({ upto, names, now, sides }: { upto: number; names: string[]; now?: string; sides?: boolean }) {
  return (
    <div className="ms-tiles">
      {VETO.map((v, i) => {
        const done = i < upto, isNow = now ? v.map === now : i === upto
        return (
          <span key={v.map} className={'ms-tile is-' + (done || now ? v.act : 'wait') + (isNow ? ' is-now' : '')}>
            <b>{done || now ? v.map : isNow ? names[v.by ?? 0] : '…'}</b>
            <small>{done || now ? (v.act === 'ban' ? 'бан' : v.act === 'pick' ? 'пик' : 'десайдер') + (v.by != null ? ' · ' + names[v.by] : '') + (sides && v.map === now ? ' · сторона?' : '')
              : isNow ? (v.act === 'ban' ? 'банит' : 'пикает') : 'ход ' + (i + 1)}</small>
          </span>
        )
      })}
      <span className="ms-pool">Пул: {MAPS.join(' · ')}</span>
    </div>
  )
}

function Streams() {
  const list = EXAMPLE_STREAMS
  return (
    <Popover label="Трансляции" align="end" className="ph2-pop ph2-pop--tv" trigger={
      <button type="button" className="ph2-btn ph2-btn--tv" title="Трансляции" aria-label={'Трансляции: ' + list.length}><PhIcon name="cast" size={15} /><small>{list.length}</small></button>}>
      <b className="ph2-pop__t">Трансляции</b>
      {list.map((s, i) => <a key={i} className="ph2-stream" href={s.url ?? '#'} target="_blank" rel="noreferrer">{PLATFORM[s.platform].logo}{PLATFORM[s.platform].name}<small>{s.lang}</small><PhIcon name="external" size={16} /></a>)}
    </Popover>)
}

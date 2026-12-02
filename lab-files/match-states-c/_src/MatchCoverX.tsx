/** ЛАБА match-states-c (195-1): копия MatchCover v2 + состояния до начала матча (?st=…, ?game=dota|cs) — задержка, перенос, отмена, замена, вето карт, выбор стороны.
 *  Состояние — в середине строки команд (вместо часов), у команды — ярлык замены, под ярлыками турнира — строка-пояснение или шаги вето / выбора сторон.
 *  Было: Шапка-обложка матча v2 (02.12, лаба match-tiles v1, дирижёр: «точно убираем — легче и лучше без этой штуки»): без плиток «Место на TI · Серии · Винрейт карт · Форма» под обложкой.
 *  v1 — шапка-обложка матча (лаба page-banner v33, дирижёр 27.11). По виду и поведению — PageCover v1 (обложка, размытый фон, ярлыки, плитки; при прокрутке прилипает и сжимается), но две команды.
 *  Раскрыта: двоеточие счёта (или время) ровно по центру строки, команды — тегом (лого слева от названия), занимают остальное, длинное — многоточием; прилипла — всё к левому краю.
 *  До начала — время перекидными часами (не путать со счётом); идёт / после — счёт; подписей под временем и счётом нет; после — проигравший серым.
 *  Вторая строка — турнир, Bo, стадия; справа во второй строке — «О турнире» и трансляции (идёт — «● Идёт» в кнопке; после матча — нет). Плитки — сравнение команд на TI 2026.
 *  small — сразу маленькая и не раскрывается (вкладки карт; крупная — только «О серии»), смена — плавно за 220 мс. ‼️ Время 17:12 — пример, как в MatchPageHeader */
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
import './states.css'
import { ST } from './states'
import { Kick, Notice, TeamBadge } from './StatesUI'
import { IDEA, IDEAS, type Ctx } from './ideas'
import { t, tdb } from '@/i18n'

/** За сколько px прокрутки обложка сжимается */
const D = 140

export type MatchCoverProps = { state: MatchState; /** вкладка карты — сразу маленькая, не раскрывается */ small?: boolean }

export function MatchCover({ state, small = false }: MatchCoverProps) {
  const ref = useRef<HTMLElement>(null)
  /** f — сжатие «силой» (1 — вкладка карты, 0 — «О серии»); итог --p = max(прокрутка, f) */
  const k = useRef({ f: small ? 1 : 0, run: () => {} })
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const R = document.documentElement, set = (x: number) => el.style.setProperty('--p', String(x))
    set(1); const h1 = el.querySelector<HTMLElement>('.pcv-card')!.offsetHeight, hc = el.offsetHeight
    // ширина левой команды в прилипшей — мерить при p = 1 и ещё раз после шрифтов (иначе мерка узкая — «Team Yand…»)
    const sa = el.querySelector<HTMLElement>('.mcv-side--a')
    const aw = () => { if (!sa) return; const p0 = el.style.getPropertyValue('--p'); set(1); sa.style.width = 'max-content'; el.style.setProperty('--aw', Math.ceil(sa.getBoundingClientRect().width) + 2 + 'px'); sa.style.width = ''; set(Number(p0) || 0) }
    aw(); document.fonts?.ready.then(() => { aw(); k.current.run() })
    set(0); const dh = el.offsetHeight - hc
    R.style.setProperty('--page-head-bottom', siteHeadH() - 1 + h1 + 'px')
    const top0 = el.getBoundingClientRect().top + window.scrollY
    // отступ снизу добирает только сжатие от прокрутки — сжатие вкладкой поднимает страницу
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
  // команда без цифр TI 2026 в базе — team() падает: имя и лого из базы, цифры — прочерком
  const T = (id: string) => { let t: ReturnType<typeof team> | null = null; try { t = team(id) } catch { /* нет цифр */ }
    const db = DB() as unknown as { team: (x: string) => { logo?: string } | null; url: (x?: string) => string | null }
    return { name: dbx().name(id), logo: t?.logo ?? db.url(db.team(id)?.logo) ?? undefined, t } }
  const A = T(m.a), B = T(m.b)
  const pre = state === 'pre0', post = state === 'post', live = !pre && !post
  const [sa, sb] = m.score ?? [0, 0]
  const lose = (t: typeof A) => post && (t === A ? sb > sa : sa > sb)
  const name = (t: typeof A) => <span className={'mcv-name' + (lose(t) ? ' is-lose' : '')}>{t.name}</span>
  const st = ST(), X = IDEAS[IDEA], c: Ctx = { st, a: A.name, b: B.name, score: [sa, sb], pre }
  const kick = X ? X.kick(c) : <Kick st={st} score={[sa, sb]} pre={pre} />
  const badge = (i: 0 | 1) => (X ? X.badge(c, i) : <TeamBadge st={st} i={i} />)
  const def = (<>
    <EntityTag kind="tour" id={m.tour} size="s" label={h.name} />
    <span className="pcv-chip"><span>{m.bo ? `Bo${m.bo}` : t('match:header.series')}</span></span>
    {m.stage && <span className="pcv-chip"><span>{tdb(m.stage)}</span></span>}
  </>)
  return (<>
    <Breadcrumbs className="ph-crumbs ph2-crumbs" items={[{ label: t('match:cover.tournaments') }, { label: h.name, href: href('tour', m.tour) }, { label: `${A.name} — ${B.name}` }]} />
    <section ref={ref} className={'pcv mcv mst mst--' + st + ' x' + IDEA + ' x' + IDEA + '--' + st}>
      <div className="pcv-card">
        <div className="pcv-blur mcv-blur">{A.logo && <img className="mcv-blur-a" src={A.logo} alt="" />}{B.logo && <img className="mcv-blur-b" src={B.logo} alt="" />}</div>
        {X?.bg?.(c)}
        <div className="mcv-row">
          <div className="mcv-side mcv-side--a">{A.logo && <img className="mcv-logo" src={A.logo} alt="" />}{name(A)}{badge(0)}</div>
          {kick}
          <div className="mcv-side mcv-side--b">{B.logo && <img className="mcv-logo" src={B.logo} alt="" />}{name(B)}{badge(1)}</div>
        </div>
        {X ? X.chips(c, def) : <div className="pcv-chips">{def}</div>}
        <div className="mcv-about">
          <Popover label={t('match:cover.aboutTour')} align="end" className="ph2-pop ph2-pop--about" trigger={<button type="button" className="ph2-btn"><PhIcon name="info" size={15} />{t('match:cover.aboutTour')}</button>}>
            <PhAbout title={h.name} logo={h.logo} rows={tourRows('ti')} format={tourFmt('ti')} /></Popover>
          {!post && st !== 'cancel' && <Streams live={live} />}
        </div>
      </div>
      {!X && <Notice st={st} a={A.name} b={B.name} />}
    </section>
  </>)
}

/** Трансляции — как кнопка PageHeader v6 (там Streams не экспортирована) */
function Streams({ live }: { live?: boolean }) {
  const list = EXAMPLE_STREAMS
  return (
    <Popover label={t('match:cover.streams')} align="end" className="ph2-pop ph2-pop--tv" trigger={
      <button type="button" className={'ph2-btn ph2-btn--tv' + (live ? ' ph2-btn--live' : '')} title={t('match:cover.streams')} aria-label={(live ? t('match:cover.liveDot') : '') + t('match:cover.streamsN', { n: list.length })}>
        {live && <span className="ph2-live"><i />{t('match:cover.live')}</span>}<PhIcon name="cast" size={15} /><small>{list.length}</small>
      </button>}>
      <b className="ph2-pop__t">{t('match:cover.streams')}</b>
      {list.map((s, i) => <a key={i} className="ph2-stream" href={s.url ?? '#'} target="_blank" rel="noreferrer">{PLATFORM[s.platform].logo}{PLATFORM[s.platform].name}<small>{s.lang}</small><PhIcon name="external" size={16} /></a>)}
    </Popover>)
}

/** Лаба cs-match: копия шапки матча движка (Header v4, 02.12 — вкладки «Map N») — у идущей карты счёт раундов CS вместо минуты Доты; ?tab=N — сразу вкладка N (разборы cs-table, cs-series). Было — копия v3 (до 02.12). */
import { useEffect, useState, type ReactNode } from 'react'
import { DB, img } from '@/data/db'
import { Icon } from '@/atoms/Icon'
import { Button } from '@/atoms/Button'
import { Segment, type SegmentOption } from '@/atoms/Segment'
import { Skeleton } from '@/atoms/Skeleton'
import { TeamLogo } from '@/atoms/TeamLogo'
import type { MatchCase, MatchState } from '@/match/state'
import { Loading, StatusError, type WidgetStatus } from '@/atoms/WidgetStatus'
import { SERIES_BY_STATE, SERIES_STAGE, SERIES_TIME, dbx, seriesMatch } from '@/match/data/series'
import '@/engine/match/Header/v3/Header.css'
import '@/engine/match/Header/v4/Header.css'
import { useCs } from './csStore'
import { R17, ROUNDS } from './csRound'
import { t } from '@/i18n'

export type HeaderProps = {
  state: MatchState
  /** Особый случай матча (лаба ?case=…): announce · delayed · cancel — при pre0; nodata · offline — при live12 и live */
  case?: MatchCase
  /** Открытая вкладка: 0 — «Статистика», 1…N — карта. Нет — как в лабе при входе (SERIES_BY_STATE) */
  value?: number
  onChange?: (v: number) => void
  onShare?: () => void
  /** Состояние данных: ready — как в лабе (по умолчанию) · loading — «назад» и полосы вместо турнира и вкладок · error — «Не удалось загрузить» и «Повторить» */
  status?: WidgetStatus
  /** Нажали «Повторить» (status = error) */
  onRetry?: () => void
  /** Справа от вкладок — кнопка настроек графика (страница матча движка v2, 57-43) */
  settings?: ReactNode
  /** Подпись вкладки 0. Нет — «Статистика» (лаба match-engine-fixes v13: «О серии», задача 49-35) */
  statLabel?: string
}

const LOCK_TIP = t('match:header.lockTip')
const lock = <Icon name="lock" />

/** v3 (18.11, задача 48-34): вместо «Map 1 / 2 / 3» — сыгранная карта: лого победителя и кубок; идущая — точка и минута; не начатая — замок
 *  (номер карты — в подсказке); справа от вкладок — слот настроек графика (57-43).
 *  v2 (18.11, Claude-A): турнир, время и Bo убраны — они в общей шапке страницы MatchPageHeader (лаба page-header); остались «поделиться» и вкладки «Статистика · Map N».
 *  v1: Шапка матча для движка — копия сайтовой (match/Header v1) без «назад» (дирижёр 17.11). Дальше — хлебные крошки.
 *  Шапка матча — верхняя полоса главной колонки (лаба .bw-bar: w-top «2 строки в одну» + w-series/w-header-3 вкладки серии).
 *  Слева «назад», игра, турнир с временем и Bo, «поделиться»; справа вкладки «Статистика · Map 1…N» с подвижной подложкой. */
export function Header({ state, case: kase = 'none', value, onChange, onShare, status = 'ready', onRetry, settings, statLabel = t('match:header.stats') }: HeaderProps) {
  const view = SERIES_BY_STATE[state]
  const [own, setOwn] = useState(view.cur)
  const cur = value ?? own
  const pick = (v: number) => { if (value === undefined) setOwn(v); onChange?.(v) }
  // разборы cs-table, cs-series: ?tab=N — открыть сразу вкладку N (после эффекта страницы, который ставит вкладку по состоянию)
  useEffect(() => { const n = new URLSearchParams(location.search).get('tab'); if (n) setTimeout(() => pick(+n), 50) }, [])
  // у идущей карты вместо минуты Доты — счёт раундов CS
  const cs = useCs(), over = R17.find((e) => e.kind === 'over' && e.t <= cs.liveT) as { score: [number, number] } | undefined
  const liveScore = (over?.score ?? ROUNDS[ROUNDS.length - 1].score).join(':')

  if (status === 'loading') return (
    <Loading className="match-header">
      <div className="match-header__info"><Skeleton width={240} /></div>
      <Skeleton shape="block" className="match-header__tabs" width={420} height={32} />
    </Loading>
  )
  if (status === 'error') return <div className="match-header"><div className="match-header__info"><StatusError inline onRetry={onRetry} /></div></div>

  const m = seriesMatch(state)
  const tour = dbx().tour(m.tour)
  const game = (DB().data.games as { id: string; logo: string }[] | undefined)?.find((g) => g.id === 'dota2')
  const live = m.state === 'live'
  // «Поделиться» в лабе нет у анонса, переноса, отмены и «нет данных и трансляции»
  const share = !['announce', 'delayed', 'cancel', 'offline'].includes(kase)

  const maps: SegmentOption<number>[] = Array.from({ length: m.bo }, (_, k) => {
    const i = k + 1, done = m.maps[k], mt = `Map ${i}`
    if (done) { const w = dbx().name(done.win, 'mid'); return { value: i, tip: t('match:header.mapWonTip', { map: mt, team: w }), label: <span className="match-header__won" aria-label={t('match:header.mapWonAria', { map: mt, team: w })}><span className="match-header__mt">{mt}</span><TeamLogo team={done.win} size={16} /></span> } }
    if (live && i === m.maps.length + 1) return { value: i, tip: t('match:header.mapLiveTip', { map: mt }), label: <span className="match-header__live" aria-label={t('match:header.mapLiveAria', { map: mt })}><i className="match-header__dot" /><span className="match-header__mt">{mt}</span><small className="match-header__min num">{kase === 'nodata' || kase === 'offline' ? t('match:header.live') : liveScore}</small></span> }
    if (kase === 'cancel') return { value: i, dimmed: true, label: <span>{mt}</span> }
    if (state === 'pre0' || i > 1) return { value: i, disabled: true, tip: `${mt} · ${LOCK_TIP.toLowerCase()}`, label: <span className="match-header__lk" aria-label={mt}><span className="match-header__mt">{mt}</span>{lock}</span> }
    return { value: i, label: <span>{mt}</span> }
  })
  const options: SegmentOption<number>[] = [{ value: 0, label: <span className="match-header__stat">{statLabel}</span> }, ...maps]

  return (
    <div className="match-header">
      {/* турнир, время и Bo — теперь в общей шапке страницы (engine/common/PageHeader); здесь — только «поделиться» и вкладки */}
      {share && <div className="match-header__info"><Button variant="ghost" size="xs" className="match-header__share" title={t('match:header.share')} aria-label={t('match:header.share')} onClick={onShare} icon="share" /></div>}
      <Segment className="match-header__tabs" aria-label={t('match:header.series')} width={112} options={options} value={cur} onChange={pick} />
      {/* настройки графика Доты (слои, события) в CS не нужны — справа «Карта · Таблица» */}
      {false && settings && <span className="match-header__set">{settings}</span>}
      {/* скрытая строка для скринридера: турнир, стадия, Bo и команды (лаба .bj-t.h3-sr) */}
      <span className="match-header__sr">
        <small>{tour?.name} · {SERIES_STAGE} · Bo{m.bo}</small>
        <b><span>{dbx().name(m.a)}</span> <span>{dbx().name(m.b)}</span></b>
      </span>
    </div>
  )
}

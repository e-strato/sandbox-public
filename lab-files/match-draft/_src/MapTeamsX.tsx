/** Лаба match-draft: копия MapTeams v6 (только чтение ui) — в v4 (?v=4) у игроков до драфта и в драфте видна позиция: ник известен — позиция известна (созвон 30.11, блок 13).
 *  Остальные версии — как в продукте. */
const VV = +(new URLSearchParams(location.search).get('v') ?? 0), V4 = VV >= 4, V10 = VV >= 10   // v10–v12: драфт готов — у игроков герои
import { useDraftDone } from './draftScript'
import { img } from '@/data/db'
import { TeamLogo } from '@/atoms/TeamLogo'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Kda } from '@/atoms/Kda'
import { LaneTag } from '@/atoms/LaneTag'
import type { MatchCase, MatchState } from '@/match/state'
import { kAbs as k, mmss } from '@/data/format'
import { MAP_OF_STATE, mapOf } from '@/match/data/gold'
import { EXPECTED_PICKS } from '@/match/data/lanes'
import { teamOf, nickOf } from '@/match/data/refs'
import { FORM, formTitle, LANE_TAG, kdaAt, scoreAt, teamGoldAt } from '@/match/data/teams'
import { useMapNow } from '@/match/data/clock'
import { Odometer } from '@/match/MapTeams/v6/Odometer'
import '@/match/MapTeams/v6/MapTeams.css'
import { EntityTag } from '@/atoms/EntityTag'  // v5: лаба entity-tags v15, дирижёр 20.11: теги (EntityTag)
import { t } from '@/i18n'

export type MapTeamsProps = {
  state: MatchState
  /** момент наведения на график — секунда игры; null — «сейчас» */
  moment?: number | null
  /** «сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6, как в лабе). Контейнер может передать ту же секунду, что у графика */
  now?: number | null
  /** номер карты серии 1…N (как value вкладки шапки); не задан — карта состояния. Сыгранная карта — её итог */
  map?: number | null
  /** особый случай (лаба ?case=…): nodata — идущая карта без хода времени и без «LIVE»; announce · offline · delayed · cancel — вкладки карты нет, блока нет */
  case?: MatchCase
}

const COIN = () => img('w-bottom-2/gold.png')

type Side = 'radiant' | 'dire'
type Cell = { key: string | number; hero: number | string | null; look: 'icon' | 'portrait'; pos: number | null; nick: string; title?: string; kda: { k: number | null; d: number | null; a: number | null } | null; lane: (typeof LANE_TAG)['radiant'][number] | null; slot: boolean }

/** Нижний блок вкладки карты: две команды (лого, имя, сторона, форма), золото команд, перевес, счёт, «LIVE», пятёрки игроков.
 *  Наведение на график (moment) — строка застывает на этом моменте: золото, перевес, K/D/A и счёт — на момент, мягкая подложка, тише герои и ники, вместо «LIVE» — время.
 *  Лаба: gs-match-2/_dr3.js (пятёрки) + w-bottom/_wb.js (шапки) + w-bottom-2/_wb2.js (табло, момент) + w-lane/_wl.js (до матча). */
/** v6 — см. комментарий у разметки (зеркально, шкала перевеса с монетой).
 *  v4 (движок, 18.11, лаба match-engine-fixes v3 — голосовое 16.11, 54-40): блок команд таблицей слева направо — две строки, одна команда над другой
 *  (не зеркалом): команда полноценным заголовком, пятёрка, фраги, перевес по золоту (у ведущей — «+N», у другой пусто); суммарного золота нет.
 *  Сверху строка колонок, слева в ней — время (момент наведения или «сейчас»). Герои — как v3.
 *  v3 (движок, 18.11, лаба match-engine-fixes v2 — голосовое 16.11, 55-41): при наведении на график герои не тише; погибший к этому моменту
 *  (за последние 30 с — как строка погибших над графиком) подсвечен; иконки героев меньше (26 вместо 34); номер позиции — слева. */
export function MapTeams({ state: st, moment = null, now: nowProp, map: mapN, case: mc = 'none' }: MapTeamsProps) {
  const draftDone = useDraftDone()   // v10: драфт готов — у игроков герои
  // «Нет данных»: в лаба при любом шаге хода матча — идущая карта (Live, на «Первых 12′» — её 8′), время стоит
  const state: MatchState = mc === 'nodata' ? (st === 'live12' ? 'live12' : 'live') : st
  const sel = mapOf(state, mapN)
  const map = sel.map
  const other = sel.map !== MAP_OF_STATE[state].map
  const clock = useMapNow(state, nowProp ?? (mc === 'nodata' ? MAP_OF_STATE[state].t : null))
  const now = other ? sel.t : clock
  const before = state === 'pre0' || state === 'draft' || state === 'pre'
  const noData = state === 'pre0' || state === 'draft'
  const done = sel.done
  const live = (state === 'live' || state === 'live12') && !other && mc !== 'nodata'
  if (mc !== 'none' && mc !== 'nodata') return null
  const at = !before && moment != null && moment < now ? moment : null
  const sec = at ?? now

  const sideOf = (rad: boolean): Side => (rad ? 'radiant' : 'dire')
  const cells = (side: Side): Cell[] => {
    if (before) return EXPECTED_PICKS[side].map((p) => ({ key: p.nick, hero: state === 'pre' || (V10 && draftDone) ? p.hero : null, look: 'icon', pos: V4 ? p.pos : null, nick: p.nick, title: t('match:teams.heroUnknown'), kda: noData ? null : { k: 0, d: 0, a: null }, lane: null, slot: true }))
    return map.players.filter((p) => sideOf(p.radiant) === side).sort((a, b) => a.pos - b.pos).map((p) => {
      const nick = nickOf(p.steam, p.hero)
      return { key: p.steam, hero: p.hero, look: 'icon', pos: p.pos, nick, kda: kdaAt(map, p.steam, sec, done && at == null), lane: LANE_TAG[side][p.pos], slot: false, title: undefined }
    })
  }

  // золото и перевес — на секунду t (момент или «сейчас»); до карты — 0
  const g = before ? { radiant: 0, dire: 0 } : teamGoldAt(map, sec)
  const diff = Math.abs(g.radiant - g.dire)
  const lead: Side | null = diff < 50 ? null : g.radiant > g.dire ? 'radiant' : 'dire'
  const sc = before ? { radiant: 0, dire: 0 } : scoreAt(map, sec)
  // после карты K/D/A — итог; на момент — по журналу (смерти и убийства), помощь — итог (как в лабе)
  const fixDone = (c: Cell) => (done && at != null && c.kda ? { ...c, kda: { ...c.kda, a: kdaAt(map, c.key as number, map.duration, true).a } } : c)

  const head = (side: Side) => {
    const od = side === 'radiant' ? map.radiant : map.dire, tm = teamOf(od), f = FORM[od] ?? ''
    return (
      <span className={`map-teams__tm map-teams__tm--${side}`} title={tm.name}>
        <span className="map-teams__tn">
          <EntityTag kind="team" id={od} label={<b>{tm.name}</b>} />
          <small>
            <span className={'map-teams__side' + (noData ? ' is-wait' : '')}>{noData ? t('match:teams.preDraft') : side === 'radiant' ? 'Radiant' : 'Dire'}</span>
            {f && <span className="map-teams__form" title={formTitle(f)}>{[...f].map((c, i) => <i key={i} className={c === 'w' ? 'is-w' : 'is-l'} />)}</span>}
          </small>
        </span>
      </span>
    )
  }
  // погибшие за последние 30 с до момента (или «сейчас») — подсветка героя
  const dead = new Set<number>(before ? [] : (map.deaths as { t: number; hero: number }[]).filter((d) => d.t <= sec && sec - d.t <= 30).map((d) => d.hero))
  const row = (side: Side) => (
    <div className={'mt4__row' + (lead === side ? ' is-lead' : '')}>
      {head(side)}
      <div className="mt4__hs">
        {cells(side).map(fixDone).map((c) => (
          <div key={c.key} className={'map-teams__h mt4__h' + (c.slot ? ' is-slot' : '') + (!c.slot && dead.has(c.hero as number) ? ' is-dead' : '')} title={c.title}>
            <HeroIcon hero={c.hero} look={c.look} pos={c.pos} size={26} title={c.slot ? '' : undefined} />
            <span className="mt4__hx">{!c.slot ? <EntityTag kind="player" id={c.nick} size="s" /> : <span className="map-teams__n">{c.nick}</span>}<Kda className="map-teams__k" {...(c.kda ?? {})} /></span>
          </div>
        ))}
      </div>
      <b className="mt4__k num">{noData ? '—' : sc[side]}</b>
      <b className={'mt4__adv num' + (lead === side ? ' is-' + side : '')}>{noData ? '—' : lead === side ? <Odometer text={'+' + k(diff)} value={diff} /> : ''}</b>
    </div>
  )
  // v6 (лаба team-block v28, дирижёр 20.11; созвон 20.11, 77-16 и 78-17): зеркально — 5 героев · фраги · перевес | фраги · 5 героев;
  // шапка: слева Radiant, справа Dire, по центру время плашкой (у идущей карты — мигающая точка); перевес — шкала в середине:
  // монета едет от центра к ведущей (15k — до края), над ней плашка с числом золотом — у края упирается, на фраги не залезает; фраги и перевес — 16 px моно
  const hero = (c: Cell, side: Side) => (
    <div key={c.key} className={'mtm__h mtm__h--' + side + (!c.slot && dead.has(c.hero as number) ? ' is-dead' : '')} title={c.title}>
      <HeroIcon hero={c.hero} look={c.look} pos={c.pos} size={34} title={c.slot ? '' : undefined} />
      <span className="mtm__hx">{!c.slot ? <EntityTag kind="player" id={c.nick} size="s" /> : <span className="map-teams__n">{c.nick}</span>}<Kda className="map-teams__k" {...(c.kda ?? {})} /></span>
    </div>
  )
  return (
    <div className={['map-teams mtm', at != null && 'is-at', noData && 'is-nodata'].filter(Boolean).join(' ')}>
      <div className="mtm__hd">
        <div className="mtm__tm mtm__tm--radiant">{head('radiant')}</div>
        <span className={'mtm__t num' + (at != null ? ' is-at' : '')}>{live && at == null && <i />}{noData ? '—' : mmss(sec)}</span>
        <div className="mtm__tm mtm__tm--dire">{head('dire')}</div>
      </div>
      <div className="mtm__cols"><span className="mtm__lb mtm__lb--hr">{t('match:teams.heroes')}</span><span className="mtm__lb">{t('match:teams.kills')}</span><span className="mtm__lb">{t('match:teams.advantage')}</span><span className="mtm__lb">{t('match:teams.kills')}</span><span className="mtm__lb mtm__lb--hd">{t('match:teams.heroes')}</span></div>
      <div className="mtm__row">
        {cells('radiant').map(fixDone).map((c) => hero(c, 'radiant'))}
        <b className="mtm__n num">{noData ? '—' : sc.radiant}</b>
        <div className={'mtm__bar' + (lead ? ' is-' + lead : '')} style={{ ['--adv' as string]: Math.min(diff / 15000, 1) }}>
          <span className="mtm__track" />
          {noData ? <span className="mtm__even">—</span> : !lead ? <span className="mtm__even">{t('match:teams.even')}</span> : <>
            <span className="mtm__cx"><span className="mtm__ml num"><Odometer text={'+' + k(diff)} value={diff} /></span></span>
            <img className="mtm__cm" src={COIN()} alt="" />
          </>}
        </div>
        <b className="mtm__n num">{noData ? '—' : sc.dire}</b>
        {cells('dire').map(fixDone).reverse().map((c) => hero(c, 'dire'))}
      </div>
    </div>
  )
}

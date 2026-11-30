import { useEffect, useState, type MouseEvent } from 'react'
import { HeroIcon } from '@/atoms/HeroIcon'
import { Kda } from '@/atoms/Kda'
import { Icon } from '@/atoms/Icon'
import { EntityTag } from '@/atoms/EntityTag'
import type { MatchCase, MatchState } from '@/match/state'
import { kAbs as k } from '@/data/format'
import { MAP_OF_STATE, mapOf } from '@/match/data/gold'
import { EXPECTED_PICKS } from '@/match/data/lanes'
import { teamOf, nickOf } from '@/match/data/refs'
import { FORM, formTitle, LANE_TAG, kdaAt, scoreAt, teamGoldAt } from '@/match/data/teams'
import { useMapNow } from '@/match/data/clock'
import { Odometer } from '@/match/MapTeams/v6/Odometer'
import '@/match/MapTeams/v6/MapTeams.css'
import './mt9.css'
import { useRazbor } from './Razbor'

/** Лаба match-adv v22 (как v13)–v15 (дирижёр 30.11 по v12): выбранный игрок — мягкий свет под иконкой, без плашки вокруг; наведение — только ярче ник;
 *  метки под героем (позиция, линия, ульта, возрождение) — общими функциями: их объясняет сайдбар. Остальное — как v12.
 *  v12 (дирижёр 30.11 по v11): 180-13 — клик по команде или игроку открывает сайдбар «Разбор» (Razbor.tsx) на месте правой колонки;
 *  все цифры блока — моноширинным (Geist Mono, цифры равной ширины): отсчёт возрождения, позиция, K/D/A, проценты, рейтинги — не прыгают. Остальное — как v11.
 *  v11 (дирижёр 30.11 по v10): перевес снова золотым; «U» чаще — у одного героя в каждой команде, переходит раз в ~1,5 мин. Остальное — как v10.
 *  v10 (дирижёр 30.11 по v9): «U» реже и справа; перевес по центру ячейки; ники крупнее; линии по-английски — Easy / Mid / Hard;
 *  у вкладок серии и кнопок графика — одинаковый отступ от краёв (12). Остальное — как v9.
 *  v9 (созвон 30.11, блоки 1, 3–9; задачи 171-4 … 178-11) — от v7 «Фраги счётом»:
 *  171-4 фраги по центру, перевес с краю · 172-5 позиция светофором, у команды «состав подтверждён / нет» · 173-6 под героем линия и процент
 *  · 174-7 время — на шкале графика (здесь его нет), «Герои» убрано, колонки Gold / Kills · 175-8 цифры одного размера, разделители,
 *  герои к краю, тик золота — фон перевеса пульсом, без рамок · 176-9 «U» — ульта готова · 177-10 до карты — два рейтинга вместо K/D/A
 *  · 178-11 погибший — иконка прозрачная, череп, вместо позиции — секунды до возрождения.
 *  ‼️ Пример данных: светофор позиций, ульта, рейтинги, время возрождения — выдуманы в лабе (в базе их нет). Тексты — без i18n (ключи — при переносе). */
export type MapTeamsProps = { state: MatchState; moment?: number | null; now?: number | null; map?: number | null; case?: MatchCase }

export type Side = 'radiant' | 'dire'
type Lane = (typeof LANE_TAG)['radiant'][number]
type Cell = { key: string | number; hero: number | string | null; pos: number | null; nick: string; title?: string; kda: { k: number | null; d: number | null; a: number | null } | null; lane: Lane | null; slot: boolean }

/** 172-5 (пример): насколько проверена позиция — ok база + лобби, warn расхождение (замена, не своя), bad по остатку */
export type Check = 'ok' | 'warn' | 'bad'
export const POS_CHECK: Record<Side, Record<number, Check>> = { radiant: { 1: 'ok', 2: 'ok', 3: 'ok', 4: 'ok', 5: 'ok' }, dire: { 1: 'ok', 2: 'ok', 3: 'ok', 4: 'warn', 5: 'bad' } }
export const CHECK_TITLE: Record<Check, string> = { ok: 'Позиция подтверждена: база и лобби', warn: 'Расхождение: замена или играет не свою позицию', bad: 'Позиция не известна — поставлена по остатку' }
export const LANE_NAME = { easy: 'Easy', mid: 'Mid', hard: 'Hard' } as const
/** 173-6: процент линии цветом — хуже краснее, лучше зеленее (30 % → 70 %) */
export const laneColor = (p: number) => `hsl(${Math.round(Math.min(Math.max((p - 30) / 40, 0), 1) * 120)} 70% 60%)`
/** 177-10 (пример): два рейтинга игрока, как в «Все игроки» — MMR (Про) и место Valve */
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
const ratings = (nick: string) => { const h = hash(nick); return { mmr: 7000 + (h % 4200), valve: 1 + (h % 900) } }
/** 178-11 (пример): время возрождения растёт с минутой карты, до 99 с */
/** 176-9 (пример): у кого в команде готова ульта — номер в пятёрке (0–4), переходит раз в ~1,5 мин */
export const ultIdx = (t: number, side: Side) => (Math.floor(t / 90) + (side === 'dire' ? 2 : 0)) % 5
export const respawnOf = (t: number) => Math.min(99, 8 + Math.floor(t / 60) * 2)

const Skull = () => (
  <svg className="mt9__skull" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C7 2 3.5 5.4 3.5 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1.5v-2h1.5v2h3v-2h1.5v2H16.5a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8C20.5 5.4 17 2 12 2Zm-3.5 7.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM12 13.5l1.2 2.2h-2.4L12 13.5Z" /></svg>
)

export function MapTeams({ state: st, moment = null, now: nowProp, map: mapN, case: mc = 'none' }: MapTeamsProps) {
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
  const at = !before && moment != null && moment < now ? moment : null
  const t = at ?? now

  const sideOf = (rad: boolean): Side => (rad ? 'radiant' : 'dire')
  const cells = (side: Side): Cell[] => {
    if (before) return EXPECTED_PICKS[side].map((p) => ({ key: p.nick, hero: state === 'pre' ? p.hero : null, pos: null, nick: p.nick, title: 'Кто на каком герое — станет известно, когда карта начнётся', kda: null, lane: null, slot: true }))
    return map.players.filter((p) => sideOf(p.radiant) === side).sort((a, b) => a.pos - b.pos).map((p) => ({
      key: p.steam, hero: p.hero, pos: p.pos, nick: nickOf(p.steam, p.hero), kda: kdaAt(map, p.steam, t, done && at == null), lane: LANE_TAG[side][p.pos], slot: false,
    }))
  }
  const g = before ? { radiant: 0, dire: 0 } : teamGoldAt(map, t)
  const diff = Math.abs(g.radiant - g.dire)
  const lead: Side | null = diff < 50 ? null : g.radiant > g.dire ? 'radiant' : 'dire'
  const sc = before ? { radiant: 0, dire: 0 } : scoreAt(map, t)
  const fixDone = (c: Cell) => (done && at != null && c.kda ? { ...c, kda: { ...c.kda, a: kdaAt(map, c.key as number, map.duration, true).a } } : c)

  // 178-11: погиб и ещё не возродился к секунде t → сколько секунд осталось
  const respawn = new Map<number, number>()
  if (!before) for (const d of map.deaths as { t: number; hero: number }[]) { const left = respawnOf(d.t) - (t - d.t); if (d.t <= t && left > 0) respawn.set(d.hero, Math.ceil(left)) }
  // 176-9 (пример): ульта готова — только у идущей карты, у живых; v11 — у одного героя в каждой команде, переходит раз в ~1,5 мин (в v10 почти не было)
  const ult = (hero: number | string | null, i: number, side: Side) => live && at == null && typeof hero === 'number' && !respawn.has(hero) && ultIdx(t, side) === i

  // 175-8: тик золота — фон перевеса вспыхивает и гаснет (пульс) при смене числа
  const advText = lead ? '+' + k(diff) : ''
  const [pulse, setPulse] = useState(0)
  useEffect(() => { if (live && advText) setPulse((n) => n + 1) }, [advText, live])

  // 180-13: вход в «Разбор» — команда или игрок; ссылка тега не уводит со страницы (на страницу — кнопкой внизу сайдбара)
  const rz = useRazbor()
  const cur = rz?.stack[0]
  const tap = (p: { kind: 'team' | 'player'; id: number }) => (e: MouseEvent) => { if (!rz || before) return; e.preventDefault(); e.stopPropagation(); rz.open(p) }
  const head = (side: Side) => {
    const od = side === 'radiant' ? map.radiant : map.dire, tm = teamOf(od), f = FORM[od] ?? ''
    const ok = Object.values(POS_CHECK[side]).every((c) => c === 'ok')
    return (
      <span className={`map-teams__tm map-teams__tm--${side}` + (before ? '' : ' rz-tap')} title={before ? tm.name : `${tm.name} — разбор`} onClickCapture={tap({ kind: 'team', id: od })}>
        <span className="map-teams__tn">
          <span className="mt9__tl">
            <EntityTag kind="team" id={od} label={<b>{tm.name}</b>} />
            {/* 172-5: у команды — состав подтверждён / нет */}
            <span className={'mt9__roster' + (ok ? ' is-ok' : ' is-no')} title={ok ? 'Состав подтверждён: база и лобби' : 'Состав не подтверждён — есть расхождения'}>{ok ? <Icon name="check" size={12} /> : '?'}</span>
          </span>
          <small>
            <span className={'map-teams__side' + (noData ? ' is-wait' : '')}>{noData ? 'до драфта' : side === 'radiant' ? 'Radiant' : 'Dire'}</span>
            {f && <span className="map-teams__form" title={formTitle(f)}>{[...f].map((c, i) => <i key={i} className={c === 'w' ? 'is-w' : 'is-l'} />)}</span>}
          </small>
        </span>
      </span>
    )
  }

  const hero = (c: Cell, side: Side, i: number) => {
    const dead = !c.slot && typeof c.hero === 'number' ? respawn.get(c.hero) : undefined
    const chk = c.pos ? POS_CHECK[side][c.pos] : null
    const r = c.slot ? ratings(c.nick) : null
    return (
      <div key={c.key} className={'mtm__h mt9__h' + (dead != null ? ' is-dead9' : '') + (c.slot ? '' : ' rz-tap') + (cur?.kind === 'player' && cur.id === c.key ? ' is-picked' : '')} title={c.title} onClickCapture={c.slot ? undefined : tap({ kind: 'player', id: c.key as number })}>
        <span className={'mt9__ic' + (chk ? ' is-' + chk : '') + (dead != null ? ' is-resp' : '')} title={dead != null ? `Возродится через ${dead} с` : chk ? CHECK_TITLE[chk] : undefined}>
          <HeroIcon hero={c.hero} look="icon" pos={dead ?? c.pos} size={34} title={c.slot ? '' : undefined} />
          {dead != null && <Skull />}
          {ult(c.hero, i, side) && <b className="mt9__ult" title="Ультимейт готов">U</b>}
        </span>
        <span className="mtm__hx mt9__hx">
          {!c.slot ? <EntityTag kind="player" id={c.nick} size="s" /> : <span className="map-teams__n">{c.nick}</span>}
          {/* 177-10: до карты — два рейтинга вместо K/D/A */}
          {r ? <span className="mt9__rt num"><span title="MMR (Про)">{r.mmr.toLocaleString('ru-RU')}</span><span title="Место в рейтинге Valve">#{r.valve}</span></span> : <Kda className="map-teams__k" {...(c.kda ?? {})} />}
          {/* 173-6: линия и процент (первые 12′) */}
          {c.lane && <span className="mt9__ln num" style={{ color: laneColor(c.lane.pct) }} title="Линия: итог первых 12 минут">{LANE_NAME[c.lane.line]} {c.lane.pct}%</span>}
        </span>
      </div>
    )
  }

  const R: Side = 'radiant', D: Side = 'dire'
  const K = (sd: Side) => <b key={'k' + sd} className={'mtm__n mt9__n num' + (sc[sd] > sc[sd === R ? D : R] ? ' is-more' : '')}>{noData || before ? '—' : sc[sd]}</b>
  const A = (sd: Side) => {
    const on = lead === sd
    return <b key={'a' + sd} className={'adv4 mt9__adv adv4--' + sd + ' num' + (on ? ' is-lead' : '')}>
      {on && live && <i key={pulse} className="mt9__pulse" />}
      <span className="adv4__v">{noData || before ? '—' : on ? <Odometer text={advText} value={diff} /> : ''}</span>
    </b>
  }
  if (mc !== 'none' && mc !== 'nodata') return null
  return (
    <div className={['map-teams mtm adv-score mt9 no-ava', at != null && 'is-at', noData && 'is-nodata'].filter(Boolean).join(' ')}>
      {/* 174-7: время карты — на шкале графика, здесь только команды */}
      <div className="mtm__hd mt9__hd">
        <div className="mtm__tm mtm__tm--radiant">{head(R)}</div>
        <div className="mtm__tm mtm__tm--dire">{head(D)}</div>
      </div>
      <div className="mtm__cols"><span className="mtm__lb mtm__lb--hr" /><span className="mtm__lb">Gold</span><span className="mtm__lb">Kills</span><span className="mtm__lb">Kills</span><span className="mtm__lb">Gold</span></div>
      <div className="mtm__row">
        {cells(R).map(fixDone).map((c, i) => hero(c, R, i))}
        {A(R)}{K(R)}{K(D)}{A(D)}
        {cells(D).map(fixDone).map((c, i) => hero(c, D, i)).reverse()}
      </div>
    </div>
  )
}

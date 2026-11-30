/** v4 «Микс v3 и v2» (лаба match-draft; задачи 181-14, 182-15, 183-16, 184-17, 194-27 — созвон 30.11, блоки 11–15). С нуля, из того, что начальник просил сохранить:
 *  — из v3 (Liquipedia): у каждой команды свой блок, пики крупно, баны ниже; номер хода у каждого слота — «с номерами сильно лучше», «важно, чтобы номера считались»;
 *  — из v2 (eS): большая строка перевеса по драфту — сверху, чуть меньше; у пика — на сколько сдвинул перевес (плюс-минус) — вниз, под карточку;
 *  — номер — в уголок карточки, без «#»; плашка под героем — его возможные позиции, с каждым пиком команды их меньше (183-16);
 *  — Radiant / Dire — у команд с самого начала, до драфта; время хода — в ячейке хода, кончилось — резерв команды (у команды в шапке), кончился резерв — героя назначает система (184-17);
 *  — снизу — все 127 героев значками: забаненные серым, пикнутые — рамкой цвета стороны (181-14);
 *  — драфт идёт сам и по шагам: этапы и шаги — в «Настройках примера» (194-27). */
import { useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { DB, img } from '@/data/db'
import { TeamLogo } from '@/atoms/TeamLogo'
import { HeroIcon } from '@/atoms/HeroIcon'
import { RoleIcon } from '@/atoms/RoleIcon'
import { MAP_OF_STATE } from '@/match/data/gold'
import { teamOf } from '@/match/data/refs'
import type { MapDraftProps } from '@/match/MapDraft/v2/MapDraft'
import { draftScript, phases, rolesAfter, hero, setDraftDone } from './draftScript'
import { useDraftX } from './useDraftX'
import './DraftX.css'

const ROLE = { 1: 'Керри', 2: 'Мид', 3: 'Оффлейн', 4: 'Саппорт 4', 5: 'Саппорт 5' } as const
const pct = (x: number) => x.toFixed(1).replace('.', ',')
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`
/** Перевес по драфту (пример, как в продукте — data/draft): сдвиг на ходе — из номера героя */
const chanceOf = (moves: { od: number; pick: boolean; team: 0 | 1; random?: boolean }[]) => { let v = 50; const a = [v]
  for (const x of moves) { const h = x.random ? -9 : ((x.od * 37) % 11) - 5, k = x.pick ? 1.6 : 0.5; v = Math.max(18, Math.min(82, v + (x.team ? -1 : 1) * h * k)); a.push(Math.round(v)) }
  return a }

/** v5 (дирижёр 30.11: «в списке героев — вспыхивать явнее»): герой, которого только что пикнули или забанили, вспыхивает в списке — крупнее, со светом цвета стороны (бан — белым), и гаснет в своё состояние */
const VER = new URLSearchParams(location.search).get('v') ?? ''
const FLASH = +VER >= 5
/** v6 (дирижёр 30.11): в списке все герои сначала серые; пик — становится цветным (рамка цвета стороны), бан — серый с красным крестом */
const GREY = +VER >= 6
/** v7 (дирижёр 30.11): номер хода — всегда чёрный с белым текстом; крест бана — фиолетовый (или чёрный — ?cross=black) */
const V7 = +VER >= 7, CROSS = +VER >= 8 ? 'white' : new URLSearchParams(location.search).get('cross') === 'black' ? 'black' : 'violet'
/** v8 (дирижёр 30.11): крест бана — белый; позиция ясна — одна иконка, без надписи */
const NO_LABEL = +VER >= 8
/** v9 (дирижёр 30.11: «сценарий — как на отелях, в настройках лабы»): под кадром одной строкой — что происходит на этом шаге; шлём панели лабы */
const CAPTION = +VER >= 9
/** v10 (дирижёр 30.11): график перевеса — сверху, неактивный; драфт под ним; драфт готов — игроки встают по позициям, драфт уходит вниз, вкладка «перелистывается» на карту */
const V10 = VER === '10'
/** v11 (дирижёр 30.11): графика во время драфта нет — сверху блок команд, под ним драфт; драфт готов — блок команд уезжает вниз на своё место,
 *  драфт уходит вниз и пропадает, график приезжает сверху (View Transitions) */
const V11 = VER === '11'
/** v12 (дирижёр 30.11): по очереди — плашка «Герои выбраны» (2,5 с) → у игроков заполняются герои → место под график раскрывается сверху,
 *  всё ниже (команды и драфт) одним куском опускается → график плавно проявляется, драфт внизу гаснет */
const V12 = +VER >= 12
/** v13 (дирижёр 30.11): «Герои выбраны» — большой плашкой на месте списка всех героев; без прокрутки страницы и без рывка в конце */
const V13 = +VER >= 13
type Ph = 'draft' | 'banner' | 'fill' | 'open' | 'graph' | 'end'
const PH_MS: [Ph, number][] = [['banner', 400], ['fill', 2500], ['open', 1000], ['graph', 900], ['end', 800]]

export function DraftX({ state, case: mc = 'none' }: MapDraftProps) {
  const pre = state === 'pre', on = (state === 'draft' || pre) && mc === 'none'
  const { map } = MAP_OF_STATE[state]
  const script = useMemo(() => draftScript(map.id), [map.id]), N = script.length
  const ph = useMemo(() => phases(script), [script])
  const auto = new URLSearchParams(location.search).get('case') === 'auto'
  const c = useDraftX(N, auto, (i) => script[i].team, ph)
  // сценарий «сгорел резерв»: на ходе c.rand.i героя дала система — подменяем героя хода, помечаем «случайный»
  const moves = useMemo(() => script.map((m, i) => c.rand && i === c.rand.i ? { ...m, key: c.rand.key, od: hero(c.rand.key)?.od ?? m.od, random: true } : { ...m, random: false }), [script, c.rand])
  const ch = useMemo(() => chanceOf(moves), [moves])   // случайный герой — сильный минус (пример)
  /** Что происходит на шаге — одна строка, по-человечески (как подписи шагов в сценариях отелей) */
  function captionOf() {
    const st = pre ? N : c.step, nm = (t: 0 | 1) => teamOf(t ? map.dire : map.radiant).name
    const roleWords = (t: 0 | 1, upto: number, key: string) => { const keys = moves.filter((m, i) => m.team === t && m.pick && i < upto).map((m) => m.key)
      const r = rolesAfter(keys)[keys.indexOf(key)] ?? []; return r.length === 1 || r[0]?.p >= 0.9 ? ROLE[r[0].pos].toLowerCase() : r.map((x) => ROLE[x.pos].toLowerCase()).join(', ').replace(/, ([^,]*)$/, ' или $1') }
    if (st < 0) return `До драфта · стороны уже известны: ${nm(0)} — Radiant, ${nm(1)} — Dire. Драфт начнётся через ${mmss(c.left)}`
    const last = st > 0 ? moves[st - 1] : null, h = last ? hero(last.key)?.name : ''
    const was = !last ? '' : last.pick
      ? `Только что: ${nm(last.team)} взяли ${h} — позиция: ${roleWords(last.team, st, last.key)}; перевес ${(ch[st] - ch[st - 1]) * (last.team ? -1 : 1) >= 0 ? '+' : '−'}${pct(Math.abs((ch[st] - ch[st - 1])))} %`
      : `Только что: ${nm(last.team)} забанили ${h} — его не возьмёт никто`
    const sys = c.auto && st === 16 ? ' · резерв кончился — героя назначила система' : ''
    if (st >= N) return `Драфт готов · перевес по драфту ${ch[N]} % — ${100 - ch[N]} %. Под каждым героем — его позиция`
    const m = moves[st], what = `Ход ${st + 1} из ${N} · ${m.pick ? 'пик' : 'бан'} ${nm(m.team)}`
    const time = c.inRes ? ' · 30 с на ход кончились — идёт резерв команды' : ''
    return `${what}${time}${was ? ' · ' + was : ''}${sys}`
  }
  const all = useMemo(() => Object.values((DB().data as unknown as { heroes: Record<string, { id: string; name: string }> }).heroes).sort((a, b) => a.name.localeCompare(b.name)), [])
  // v9: подпись шага для панели лабы — считаем до раннего return (хуки — всегда)
  const cap = CAPTION && on ? captionOf() : ''
  useEffect(() => { if (CAPTION) window.parent?.postMessage({ draftCaption: cap }, '*') }, [cap])
  // v10: драфт готов → через 1,2 с драфт сворачивается, игроки — по позициям, страница — к графику
  const finNow = on && (pre || c.step >= N)
  const [closed, setClosed] = useState(false)
  const [fx, setFx] = useState<Ph>('draft')
  useEffect(() => {
    if (V12) {
      if (!finNow) { setFx('draft'); setDraftDone(false); return }
      // шаги по очереди: каждый — через свою паузу после предыдущего
      let t = 0; const ids = PH_MS.map(([p, ms]) => { t += ms; return setTimeout(() => {
        setFx(p); if (p === 'fill') setDraftDone(true); if (p === 'open' && !V13) document.querySelector('.map')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, t) })
      return () => ids.forEach(clearTimeout)
    }
    if (!V10 && !V11) return
    if (!finNow) { setClosed(false); setDraftDone(false); return }
    const go = () => { setClosed(true); setDraftDone(true) }
    const vt = (document as Document & { startViewTransition?: (f: () => void) => unknown }).startViewTransition
    const t = setTimeout(() => {
      if (V11 && vt) vt.call(document, () => flushSync(go)); else go()
      document.querySelector('.map')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 1200)
    return () => clearTimeout(t)
  }, [finNow])
  if (!on) return null

  const step = pre ? N : c.step, fin = step >= N, now = step >= 0 && !fin ? moves[step] : null
  const chNow = ch[Math.max(0, Math.min(step, N))]
  const od = (t: 0 | 1) => t ? map.dire : map.radiant
  // позиции: у каждой команды — после её сделанных пиков
  const roles: Record<number, ReturnType<typeof rolesAfter>[number]> = {}
  for (const t of [0, 1] as const) { const idx = moves.map((m, i) => ({ m, i })).filter(({ m, i }) => m.team === t && m.pick && i < step)
    rolesAfter(idx.map(({ m }) => m.key)).forEach((r, j) => { roles[idx[j].i] = r }) }
  // состояние героя в списке: пик (сторона) или бан — по сделанным ходам
  const used = new Map<string, { pick: boolean; team: 0 | 1 }>()
  moves.forEach((m, i) => { if (i < step) used.set(m.key, { pick: m.pick, team: m.team }) })

  const timer = (t: 0 | 1) => c.inRes
    ? <span className="drx-tm is-res"><small>резерв</small><b className="num">{mmss(c.res[t])}</b></span>
    : <span className="drx-tm"><b className="num">{mmss(c.left)}</b></span>
  const slot = (m: (typeof moves)[number], i: number) => {
    const done = i < step, cur = i === step && !pre, t = m.team, d = (ch[i + 1] - ch[i]) * (t ? -1 : 1), r = roles[i]
    const sure = r && r[0].p >= 0.9
    return (
      <div key={i} className={'drx-s' + (m.pick ? ' drx-s--pk' : ' drx-s--bn') + (done ? ' is-in' : '') + (cur ? ' is-now' : '')}>
        <div className="drx-s__img" style={done ? { backgroundImage: `url(${img(hero(m.key)?.img)})` } : undefined} title={done ? hero(m.key)?.name : undefined}>
          <b className="drx-s__n num">{i + 1}</b>
          {cur && timer(t)}
          {done && m.random ? <em className="drx-s__auto">Случайный</em> : done && c.auto && i === 15 && <em className="drx-s__auto">Авто</em>}
        </div>
        {m.pick && <div className="drx-s__role" title={r ? r.map((x) => `${ROLE[x.pos]} ${Math.round(x.p * 100)} %`).join(' · ') : undefined}>
          {r && (sure
            ? <span className="drx-r is-sure"><RoleIcon pos={r[0].pos} size={12} />{!NO_LABEL && <span>{ROLE[r[0].pos]}</span>}</span>
            : r.slice(0, 4).map((x, j) => <span key={x.pos} className={'drx-r' + (j === 0 ? ' is-top' : '')}><RoleIcon pos={x.pos} size={12} color={j === 0 ? undefined : 'currentColor'} /></span>))}
        </div>}
        {m.pick && <div className="drx-s__d num">{done && d !== 0 ? <span className={d > 0 ? 'is-up' : 'is-down'}>{d > 0 ? '+' : '−'}{pct(Math.abs(d))} %</span> : null}</div>}
      </div>)
  }
  const team = (t: 0 | 1) => {
    const mine = moves.map((m, i) => ({ m, i })).filter(({ m }) => m.team === t)
    return (
      <section className={'drx-t drx-t--' + (t ? 'dire' : 'rad') + (now?.team === t ? ' is-on' : '')}>
        <header className="drx-t__hd">
          <TeamLogo team={od(t)} size={22} /><b>{teamOf(od(t)).name}</b><span className="drx-side">{t ? 'Dire' : 'Radiant'}</span>
          <span className={'drx-res num' + (c.inRes && now?.team === t ? ' is-on' : '')} title="Резерв времени на драфт">резерв {mmss(c.res[t])}</span>
        </header>
        <div className="drx-pk">{mine.filter(({ m }) => m.pick).map(({ m, i }) => slot(m, i))}</div>
        <div className="drx-bn">{mine.filter(({ m }) => !m.pick).map(({ m, i }) => slot(m, i))}</div>
      </section>)
  }
  const status = step < 0 ? <>Драфт начнётся через <b className="num">{mmss(c.left)}</b></>
    : fin ? <>Драфт готов</>
    : <><TeamLogo team={od(now!.team)} size={18} /><span>{teamOf(od(now!.team)).name}</span><b>{now!.pick ? 'пик' : 'бан'}</b><span className="num">ход {step + 1} из {N}</span></>
  return (
    <div data-ph={V12 ? fx : undefined} className={'drx' + (V7 ? ' drx--v7 drx--cross-' + CROSS : '') + (V10 ? ' drx--v10' : '') + (V11 ? ' drx--v11' : '') + (V12 ? ' drx--v12' : '') + (closed ? ' is-closed' : '')}>
      <div className="drx-in">
        <div className="drx-bar" aria-label={`Перевес по драфту ${chNow} % — ${100 - chNow} %`}>
          <i style={{ width: chNow + '%' }}><b className="num">{chNow} %</b></i><span><b className="num">{100 - chNow} %</b></span>
        </div>
        <p className="drx-st">{status}</p>
        <div className="drx-row">{team(0)}{team(1)}
          {V12 && !V13 && <div className={'drx-done' + (fx === 'banner' ? ' is-on' : '')} role="status" aria-live="polite"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9.5 16.2 5.3 12a1 1 0 1 0-1.4 1.4l4.9 4.9a1 1 0 0 0 1.4 0L20.1 8.4A1 1 0 0 0 18.7 7Z" /></svg>Герои выбраны</div>}
        </div>
        <div className={'drx-poolbox' + (V13 && fx !== 'draft' ? ' is-done' : '')}>
        {V13 && <div className="drx-ready" role="status" aria-live="polite"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M9.5 16.2 5.3 12a1 1 0 1 0-1.4 1.4l4.9 4.9a1 1 0 0 0 1.4 0L20.1 8.4A1 1 0 0 0 18.7 7Z" /></svg>Герои выбраны</div>}
        <div className={'drx-pool' + (GREY ? ' drx-pool--grey' : '')} aria-label="Все герои">
          {all.map((h) => { const u = used.get(h.id), fresh = FLASH && step > 0 && step <= N && moves[step - 1].key === h.id
            return <span key={h.id + (fresh ? '-' + step : '')} className={'drx-h' + (u ? (u.pick ? ' is-pk is-' + (u.team ? 'dire' : 'rad') : ' is-bn') : '') + (fresh ? ' is-new' : '')} title={h.name + (u ? (u.pick ? ' · пик' : ' · бан') : '')}>
              <HeroIcon hero={h.id} size={24} title="" ban={!!u && !u.pick} /></span> })}
        </div>
        </div>
      </div>
    </div>)
}

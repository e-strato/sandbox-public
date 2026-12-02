/** Лаба cs-match (186-19): центр вкладки карты CS2 вместо графика золота — счёт карты и время раунда, лента событий с иконками CS2, радар, игроки.
 *  v5–v7 — как HLTV Game log. v8–v10 (дирижёр 30.11 по v7: «карту получше, реальные аватарки, больше в нашей стилистике, аккуратнее; три версии от v7»):
 *  общее — радар Mirage из CS2 (текстуры, зоны спавна), настоящие составы и фото (Liquipedia), кнопки радара — наши Button, без тёмного квадрата под радаром;
 *  ?v=8 «Наш стиль» — всё на наших поверхностях и токенах: лента — плашки как наши строки, фото игроков нашим PlayerPhoto, без размытого фона;
 *  ?v=9 «HUD CS» — как трансляция CS2: игроки колонками слева (CT) и справа (T) у радара, киллфид поверх радара справа сверху, под центром — лента раундов;
 *  ?v=10 «HLTV» — v7, доведённый: фото на радаре и в строке игроков, радар CS2, фон — текстура карты, лента — плашки киллфида.
 *  ?v=11 (дирижёр 01.12 по v8–v10): Dust2; карта и события сверху, игроки снизу по командам (лого, сторона, живых N/5); ближе к нашему стилю — лента плашками v8 с фото,
 *  радар крупнее в нашем блоке с подписями A, B, CT, T; карточка игрока строкой — полоска HP скруглённая, деньги мельче.
 *  ?v=12 (дирижёр 01.12 по v11): карта и лента — две отдельные зоны сразу под вкладками; лента — как HLTV (копирует киллфид игры), без фото; радар без подложки;
 *  счёт карты и время раунда — вниз, над игроками. Остальное — как v11 (класс csg--v11 тоже стоит).
 *  ?v=13 (дирижёр 01.12 по v12): у игрока и команды снизу — наши теги (EntityTag: фото и ник, лого и название), K/D/A — наш атом Kda (как в Доте), оружие мельче.
 *  ?v=14 (дирижёр 01.12 по v13): радар песочный; без кнопок «В эфир» и пауза; игроки — как в Доте (вместо героя фото, под ним ник, K/D/A, HP, оружие и деньги), без подложки;
 *  без строки команд над игроками — команды уже в счёте над ними (слева FaZe, справа MongolZ, как в счёте).
 *  ?v=15 (дирижёр 01.12 по v14: «карта кривовато перекрашена — сделай несколько вариантов карт; не надо разделителя между картой и лентой»): ось «Карта» (?map=, MAPS) — 5 радаров; черты между лентой и радаром нет.
 *  ?v=16 (по v15: «вид карты стал хуже — ещё разные варианты»): ось «Карта» — MAPS16, свои радары из формы карты CS2 (силуэт, рельеф, тёмный, линии).
 *  ?v=17 (по v16: «в v13 карта поприкольнее — покрась её не топорно»): ось «Карта» — MAPS17, радар v13 в песке с сохранённой светотенью.
 *  ?v=18 (по v17: «погугли и сделай 4 разных, все классные»): ось «Карта» — MAPS18: радар игры в точку, с названиями мест, песок, серый.
 *  ?v=22–26 (дирижёр 01.12: «не красить одну карту — собрать совсем по-разному, посмотрев, как у кого»; разбор — figma-разбор/19-cs-раунды/карта.md): ?look=
 *    classic — радар игры, фото игроков с конусом взгляда (HLTV, op.gg) · simple — упрощённый радар simpleradar, точки с номером слота, бомба у кого, урон (Boltobserv)
 *    outline — карта контуром, круглые фото с ником (Valoplant) · places — места на карте подписями, место боя подсвечено (steamanalyst) · focus — автозум к живым игрокам (Noesis, Boltobserv)
 *  ?v=27 (дирижёр 01.12 по v26: «фокус на бое — прям хорошо; нужна настройка Бой / Карта целиком; карта не должна заезжать на счёт и игроков; карту — как фото сверху, по референсу, без подписей»):
 *    карта — обзор Dust2 «фото сверху» (референс дирижёра, подписи стёрты, совмещён с радаром CS2 — d2-photo-ref.png); зона карты — весь блок справа от ленты, всё лишнее обрезано;
 *    переключатель «Бой · Вся карта» в углу карты: бой — приближение к живым игрокам, вся карта — целиком по центру.
 *  ?v=28 (по v27: «карту не обрезать сверху — может заходить до края блока, там пусто; не класть в отдельную тёмную область — вырезана, с прозрачным фоном»):
 *    зона карты расширена вверх до края блока и вправо до его края (clip-path с отрицательным отступом), фона у зоны нет; «Бой · Вся карта» — в пустом месте справа от вкладок.
 *  ?v=29 (по v28: «пусть карта заходит и под ленту; лента — с мягким градиентом от фона до прозрачности; вкладки карт — поверх карты, как „Бой · Вся карта“»): зона карты — до левого края блока, лента и шапка с вкладками — поверх.
 *  ?v=30 (по v29: «градиент — у всей левой части, без резкого перехода; во „Вся карта“ — отступы хотя бы по 8»): один мягкий градиент на всю левую часть блока (и под шапкой с вкладками), у ленты своего фона нет; «Вся карта» — карта целиком с полями 8.
 *  ?v=31–34 (дирижёр 01.12: «перерисуй карту качественно, несколько версий — больше пикселей, меньше пикселей»): как v30, карта — ?img=: pix-128 / pix-192 / pix-256 — пиксель-арт из референса (сетка N×N, 16–24 тона, рисуется без сглаживания), flat — плоская (12 тонов, тёмный край стен).
 *  v35–36 (дирижёр 01.12 по v33: «256 нормально, можно и 512; дорисовать проходы — где их нет между центром и B; показать, что зона уходит под крышу, лестницы — как в v26»): ?img=pixd-256 / pixd-512 —
 *    тёмные и пустые места референса, где в CS2 есть проход, дорисованы по радару CS2 (ступени, ящики) тёмным песком, край у входа под крышу темнее.
 *  ?v=37 (дирижёр 01.12 по v36: «A и B не на месте — ставить на точке закладки; показать стартовые позиции; выделения как на радаре CS2 нужны»): поверх карты — слой зон из радара CS2 (d2-zones.png: точки закладки — оранжевые, спавны — зелёные, у CT штриховка), буквы A, B, CT, T — по центру своих зон.
 *  ?v=38 (по v37: «зоны закладки и спавна — штриховкой; слева у карты какая-то линия»): зоны — штриховка цветом зоны + тонкий контур, без картинки-слоя (маски по форме зон из радара CS2);
 *    линия слева была рамкой битой картинки слоя зон — в v38 слоя-картинки нет, при ошибке загрузки маски просто ничего не рисуется.
 *  ?v=39 (дирижёр 01.12: «штриховка — перебор, как в v13/v18/v19/v22 лучше; не попал в границы; выдели правила — по ним отрисуем все карты»): карта по правилам (figma-разбор/19-cs-раунды/карта-правила.md, сборка _map.py):
 *    силуэт — радар CS2, текстура — «фото сверху», пиксель 512, зоны — пиксели радара как есть; игроки — мировые координаты → % по описанию радара; подписи — из описания радара.
 *  ?v=40 (по v39: «зоны выходят за границы, кривые — упростить; все стены одной ширины — золотое правило; у CT — штриховка внутри, как в игре; игроки ходят вне карты; подготовимся к данным»):
 *    карта — _map.py (сетка 512, стены и контуры зон — 2 клетки, зоны — многоугольники по радару, CT под навесом — штриховка); игроки — кадры как из GSI (_frames.py), взгляд — из данных.
 *  ?v=41&alt=a…d (дирижёр 01.12 по v40: «внизу не нравится, как выделен раунд и счёт 9-7 — может, на плашки; у игроков большие поля слева и справа; справа — базовая информация, прогнозы; табло оставить, раунды — куда-то перенести; несколько кардинально разных версий»):
 *    общее — справа «Прогнозы» (CsPred) + «Табло», игроки с меньшими полями; a — счёт на плашках, раунды полосой под счётом; b — раунды шкалой поверх низа карты, счёт одним блоком;
 *    c — большое табло счёта, раунды поверх карты сверху; d — раунды внутри полосы счёта между командами, время раунда — поверх карты.
 *  ?v=45 (дирижёр 01.12 по v41–v44: «раунды — в низ ленты; ленту чуть левее — в линию с сегментом „О серии“; в ленте раундов непонятно, что команды меняются сторонами;
 *    табло — скрыть, или кнопкой, или совместить с блоком игроков внизу; правая колонка не должна прокручиваться»): раунды — внизу колонки ленты, у каждой половины — сторона команды (CT / T);
 *    лента — от края блока, как вкладки; справа — только «Прогнозы»; внизу «Игроки · Табло» — табло на месте карточек игроков, без прокрутки.
 *  ?v=46 (дирижёр 01.12 по v45: «переключалку „Игроки · Табло“ вынести; туда же спрятать раунды — сегментом над картой ровно посередине, полупрозрачный, при наведении обычный; справа — медиа»):
 *    над картой по центру сегмент «Игроки · Табло · Раунды» — что показывать под картой; лента без раундов; справа «Прогнозы» и «Медиа».
 *  ?v=47 (по v46: «сегмент — не сверху посередине карты, а внизу, над „Раунд 17“»): сегмент — у нижнего края карты по центру, над временем раунда.
 *  ?v=48 (дирижёр 01.12: «оставь только v47; добавь 1–2 карты, чтобы были другими — играют на трёх картах»): вкладки карт — Map 1 Mirage, Map 2 Inferno, Map 3 Dust2 (идёт); у каждой своя картинка по правилам, подписи и кадры игроков.
 *  ?v=49 (дирижёр 01.12 по v48: «на прошедшей карте карту показывать нет смысла — можем показать таблицу и моменты; нужен переключатель „Таблица · Карта“, а в карте — „Бой · Вся карта“ и „Игроки · Раунды“; раунды по высоте как игроки»):
 *    справа сверху «Карта · Таблица» (у сыгранных карт — только таблица, переключателя нет); в таблице — табло обеих команд на месте карты, слева лента — моменты; в карте — «Бой · Вся карта» и внизу «Игроки · Раунды», раунды по высоте как карточки игроков.
 *  ?v=50 (дирижёр 01.12 по v49: «переключателей слишком много; таблица — без событий, на всю ширину, события — только во время боя; таблица покрасивее; „Карта · Таблица“ — главный переключатель;
 *    „Бой · Вся карта“ убрать или придумать круче; таблица + график — как менялась расстановка сил»): «Карта · Таблица» — единственный переключатель сверху справа;
 *    «Бой · Вся карта» — одна кнопка-лупа в углу карты; «Таблица» (CsTable) — на весь блок: график «Расстановка сил» + табло двух команд, ленты событий нет.
 *  ?v=51 (по v50: «преемственность; снизу гигантский отступ; таблица шире, отступы нормальные; график покрасивее, посложнее»): «Таблица» — CsTable51: график как «Перевес» Доты + TableWidget на всю ширину; «Карта · Таблица» — по замеру, вровень с вкладками.
 *  ?v=52&tv=a…d (дирижёр 02.12 по v51: «расстановка сил нужна, но всё пережато; зачем раскрывать короткие таблицы; ещё варианты»): CsTable52 — a: график без экипировки (её — в подсказку), больше места; b: импульс раундов столбиками, как SofaScore; c: табло слева столбиком, график справа во всю высоту; d: график компактно + табло + три карточки «главное по карте».
 *  ?v=56&tt=a…d — разбор cs-table v7–v10: «Таблица» на основе v3 (cs-match v52): без тёмной подложки графика; над таблицами — общая полоса счёта (ScoreBar, та же, что под картой); таблицы без своих шапок; варианты подсказки раунда.
 *  ?v=58&gm=diff|race|kills — cs-table v12–v14: график без серых половин и без «шанса» — только факты: разница в счёте, счёт двумя линиями до 13, разница в убийствах (FactChart).
 *  ?v=59 — cs-table v15: от v12, в шапке графика «Разница в счёте · Убийства за раунд» (столбик на раунд).
 *  ?v=60 — cs-table v16: только «Убийства за раунд», без переключателя.
 *  ?v=61 — cs-table v17: без итога в шапке графика (он в полосе счёта); шкала справа — лого + «+5» в строку с чертой; подписи столбиков не налезают на значки; значки раундов проигравшей карту команды — бледно.
 *  ?v=62 — cs-table v18: заголовок графика с отступом от вкладок; середина полосы счёта — по центру; лого команд не дублируем на шкале графика (там — названия цветом).
 *  ?v=63&sv=a…d — разбор cs-series: «О серии» для CS (CsSeries) вместо дотовской.
 *  ?v=64 — концепт CS (02.12, «проверь на ошибки»): турнир — IEM Cologne 2026 вместо TI, игра в шапке — CS2, превью серии и медиа — факты CS, рейтинги плашкой одной ширины.
 *  Клики: событие → радар в этот момент, линия от убийцы к жертве; игрок → выделен везде; «В эфир» и пауза. ‼️ Цифры и события — пример (csRound.ts). */
import { useMemo, useState, useRef, useLayoutEffect, type CSSProperties, type ReactNode } from 'react'
import { Segment } from '@/atoms/Segment'
import { TeamLogo } from '@/atoms/TeamLogo'
import { PlayerPhoto } from '@/atoms/PlayerPhoto'
import { Button } from '@/atoms/Button'
import { EntityTag } from '@/atoms/EntityTag'
import { Kda } from '@/atoms/Kda'
import { frameAt, setMapNo, mapNo, curMap, NADES, PLAYERS, R17, ROUNDS, LIVE_ROUND, ROUND_LEN, BOMB_LEN, PLANT, TEAMS, MAP_NAME, MAP_IMG, MAPS, MAPS16, MAPS17, MAPS18, CALLOUTS, type MapLook, LABELS, ZONE_LABELS, RADAR_LABELS, REASON, WEAPON_NAME, STATS, sideOf, posAt, hpAt, pastRound, teamOfNick, type Ev, type Team, type Side } from './csRound'
import { useCs, setCs, goLive } from './csStore'
import './cs.css'
import { CsTable, CsTable51, CsTable52, CsTable7, CsTable12 } from './CsTable'

export const V = +(new URLSearchParams(location.search).get('v') ?? 8)
export const ALT = new URLSearchParams(location.search).get('alt') ?? 'a'
const MAPQ = new URLSearchParams(location.search).get('map')
export const LOOK = V >= 22 ? (new URLSearchParams(location.search).get('look') ?? 'classic') : ''
const LOOKS: Record<string, MapLook> = { classic: { img: '../img/map/dust2-cs2.png' }, simple: { img: '../img/map/d2-simpleradar.png' }, outline: { img: '../img/map/d2-outline.png' }, places: { img: '../img/map/d2-cs2-mono.png', callouts: true }, focus: { img: '../img/map/dust2-cs2.png' }, photo: { img: '../img/map/d2-photo-ref.png' } }
const IMG = new URLSearchParams(location.search).get('img')
const MAP: MapLook = V >= 39 ? { img: '../img/map/de_dust2-map.png' } : V >= 31 && IMG ? { img: `../img/map/d2-${IMG}.png` } : V >= 22 ? LOOKS[LOOK] ?? LOOKS.classic : V >= 18 ? MAPS18[MAPQ ?? 'game'] ?? MAPS18.game : V >= 17 ? MAPS17[MAPQ ?? 'soft'] ?? MAPS17.soft : V >= 16 ? MAPS16[MAPQ ?? 'silhouette-sand'] ?? MAPS16['silhouette-sand'] : V >= 15 ? MAPS[new URLSearchParams(location.search).get('map') ?? 'flat-sand'] ?? MAPS['flat-sand'] : { img: MAP_IMG, dark: V >= 14 }
export const TEAM_OD: Record<Team, number> = { a: 9572001, b: 7119388 }   // в базе лабы эти команды переименованы в FaZe Clan и The MongolZ (page.html)
export const ico = (path: string, size: number, w = size): CSSProperties => ({ width: w, height: size, WebkitMaskImage: `url(../img/${path}.svg)`, maskImage: `url(../img/${path}.svg)` })
export const Wpn = ({ w, h = 14 }: { w: string; h?: number }) => <i className="csi csi--w" style={ico('w/' + w, h, h * 2.6)} title={WEAPON_NAME[w]} />
/** Баланс иконок раундов (cs-table v11, дирижёр 02.12: «время вышло — гораздо меньше остальных, не балансно»): иконки игры разной «тяжести» —
 *  череп и секундомер — сплошные пятна (заливка ~0,6 поля), взрыв и кусачки — тонкие (0,15–0,27). Поле у всех одно (s × s), сам рисунок —
 *  с поправкой: сплошные меньше, тонкие во всё поле, чтобы на глаз весили одинаково (как ключевые формы Material: круг меньше квадрата). */
const OPTIC: Record<string, number> = { icon_skull_default: 0.84, icon_time_default: 0.84, icon_bomb_default: 0.94, icon_bomb_explosion_default: 1.06, icon_defuse_default: 1.08 }
export const Ic = ({ n, s = 14, title }: { n: string; s?: number; title?: string }) => <i className="csi" style={V >= 57 ? { ...ico('i/' + n, s), WebkitMaskSize: (OPTIC[n] ?? 1) * 100 + '%', maskSize: (OPTIC[n] ?? 1) * 100 + '%' } : ico('i/' + n, s)} title={title} />
export const Photo = ({ nick, size, radius = size / 2 }: { nick: string; size: number; radius?: number }) => <PlayerPhoto player={'cs-' + nick} size={size} radius={radius} />
/** радар показан с зумом 106 % (поля картинки Dust2 срезаны) — пересчёт % картинки в % блока */
const z = (v: number) => v * 1.06 - 3
const mmss = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`
const UP = (s: Side) => s.toUpperCase()

/** Раунд, который смотрим: события и где кто стоит в секунду t */
export function useRoundView() {
  const s = useCs()
  const live = s.round === LIVE_ROUND
  const past = useMemo(() => (live ? null : pastRound(s.round)), [s.round, live])
  const ev: Ev[] = live ? R17 : past!.ev
  const t = live ? (s.hover != null ? ev[s.hover].t : s.t) : s.hover != null ? ev[s.hover].t : 999
  const side = sideOf(s.round)
  const score: [number, number] = live ? (ev.find((e) => e.kind === 'over' && e.t <= t) as { score: [number, number] } | undefined)?.score ?? [9, 7] : ROUNDS[s.round - 1].score
  const hp = (nick: string) => past ? (past.ev.some((e) => e.kind === 'kill' && e.victim === nick) ? 0 : 100) : hpAt(nick, t, ev)
  const kills = (nick: string) => ev.filter((e) => e.kind === 'kill' && e.killer === nick && e.t <= t).length
  return { s, live, ev, t, side, score, past, hp, kills }
}
export const nickCls = (nick: string, side: Record<Team, Side>) => 'cs-' + side[teamOfNick(nick)]
type View = ReturnType<typeof useRoundView>

export function MapGraph({ map }: { map?: number } = {}) {
  if (V >= 48) setMapNo(map ?? 3)
  const v = useRoundView()
  const { s, live, ev, t, side, score } = v
  const over = ev.find((e) => e.kind === 'over' && e.t <= t)
  const planted = ev.find((e) => e.kind === 'plant' && e.t <= t)
  const clock = over ? null : planted ? Math.max(1, BOMB_LEN - (t - planted.t)) : ROUND_LEN - t
  const team = (x: Team, right?: boolean) => (
    <span className={'csg-hd__t cs-' + side[x] + (right ? ' is-r' : '')}><TeamLogo team={TEAM_OD[x]} size={22} /><b>{TEAMS[x].tag}</b><em className="num">{score[x === 'a' ? 0 : 1]}</em><i className="cs-side">{UP(side[x])}</i></span>)
  const ctl = (
    <div className="csg-ctl">
      {s.live ? <span className="csg-live">В эфире</span> : <Button size="xs" variant="secondary" onClick={goLive}>В эфир</Button>}
      {live && <Button size="xs" variant="secondary" iconOnly onClick={() => s.live ? setCs({ live: false }) : setCs({ live: true, t: s.liveT })} title={s.live ? 'Пауза' : 'Дальше'} aria-label={s.live ? 'Пауза' : 'Дальше'}>{s.live ? '❚❚' : '▶'}</Button>}
    </div>)
  const ct: Team = side.a === 'ct' ? 'a' : 'b', tt: Team = ct === 'a' ? 'b' : 'a'
  const hd = (
      <header className="csg-hd">
        {team('a')}
        <span className="csg-hd__mid">
          {clock == null ? <b>{REASON[(over as { reason: keyof typeof REASON }).reason]}</b>
            : <b className={'num' + (planted ? ' is-bomb' : '')}>{planted && <Ic n="icon_bomb_default" s={14} />}{mmss(clock)}</b>}
          <small>Раунд {s.round} · {V >= 48 ? curMap().name : MAP_NAME}</small>
        </span>
        {team('b', true)}
      </header>
  )
  // v41: варианты полосы счёта и места раундов
  const clk = clock == null ? <b className="csb-clk">{REASON[(over as { reason: keyof typeof REASON }).reason]}</b>
    : <b className={'csb-clk num' + (planted ? ' is-bomb' : '')}>{planted && <Ic n="icon_bomb_default" s={14} />}{mmss(clock)}</b>
  const sc = (x: Team) => <em className={'csb-sc num cs-' + side[x]}>{score[x === 'a' ? 0 : 1]}</em>
  const nm = (x: Team, r?: boolean) => <span className={'csb-tm cs-' + side[x] + (r ? ' is-r' : '')}><TeamLogo team={TEAM_OD[x]} size={22} /><b>{TEAMS[x].name}</b><i className="cs-side">{UP(side[x])}</i></span>
  const bar41 = ALT === 'a' ? <header className="csb csb--a">{nm('a')}{sc('a')}<span className="csb-mid"><small>Раунд {s.round}</small>{clk}</span>{sc('b')}{nm('b', true)}</header>
    : ALT === 'b' ? <header className="csb csb--b">{nm('a')}<span className="csb-mid">{sc('a')}<i className="csb-colon">:</i>{sc('b')}<span className="csb-rt"><small>Раунд {s.round}</small>{clk}</span></span>{nm('b', true)}</header>
    : ALT === 'c' ? <header className="csb csb--c">{nm('a')}<span className="csb-mid"><span className="csb-big">{sc('a')}<i>—</i>{sc('b')}</span><small>Раунд {s.round} · {clock == null ? REASON[(over as { reason: keyof typeof REASON }).reason] : mmss(clock)}</small></span>{nm('b', true)}</header>
    : <header className="csb csb--d">{nm('a')}{sc('a')}<span className="csb-strip"><RoundStrip size={12} /></span>{sc('b')}{nm('b', true)}</header>
  const tog = V >= 45 ? <Segment className="csb-tog" options={[{ value: 'p', label: 'Игроки' }, { value: 't', label: 'Табло' }]} value={s.board ? 't' : 'p'} onChange={(x) => setCs({ board: x === 't' })} aria-label="Под картой" /> : null
  const bar45 = <ScoreBar score={score} side={side} mid={<><small>Раунд {s.round}</small>{clk}</>} extra={V < 46 && tog} />
  const seg46 = <Segment className="csb-seg" options={V >= 49 ? [{ value: 'p', label: 'Игроки' }, { value: 'r', label: 'Раунды' }] : [{ value: 'p', label: 'Игроки' }, { value: 't', label: 'Табло' }, { value: 'r', label: 'Раунды' }]} value={s.under ?? 'p'} onChange={(x) => setCs({ under: x })} aria-label="Под картой" />
  const over41 = ALT === 'b' ? { pos: 'bottom', node: <RoundStrip size={13} /> } : ALT === 'c' ? { pos: 'top', node: <RoundStrip size={12} /> } : ALT === 'd' ? { pos: 'clock', node: <span className="csb-onmap"><small>Раунд {s.round}</small>{clk}</span> } : null
  if (V >= 50 && isTable(s)) return <TblView />
  return (
    <div className={'csg csg--v' + V + (V >= 41 ? ' csg--v41 csg--alt-' + ALT : '') + (V >= 45 ? ' csg--v45' : '') + (V >= 12 ? ' csg--v11 csg--v12' : '') + (V >= 14 ? ' csg--v14' : '') + (V >= 15 ? ' csg--v15' + (MAP.dark ? ' is-sand' : '') : '') + (MAP.grid ? ' is-grid' : '') + (V >= 22 ? ' csg--v22 csg--' + LOOK : '') + (V >= 28 ? ' csg--v28' : '') + (V >= 29 ? ' csg--v29' : '') + (V >= 30 ? ' csg--v30' : '') + (V >= 39 || (V >= 31 && IMG?.startsWith('pix')) ? ' is-pix' : '')}>
      {V < 12 && hd}
      {V === 9
        ? <div className="csg-body csg-body--hud">
            <PlayerCol v={v} x={ct} />
            <Radar v={v}>{ctl}<Feed v={v} max={6} /></Radar>
            <PlayerCol v={v} x={tt} />
          </div>
        : <div className="csg-body">
            {V >= 45 ? <div className="csg-left"><Feed v={v} />{V < 46 && <div className="csg-left__rounds"><RoundStrip size={12} /></div>}</div> : <Feed v={v} />}
            {V >= 49 && isTable(s) ? <div className="csg-tbl">{mapNo() === 3 && <div className="csg-mode csg-mode--tbl"><ViewSeg /></div>}<BottomBoard v={v} /></div>
              : V >= 27 ? <Radar27 v={v} over={V >= 47 ? { pos: 'segb', node: seg46 } : V >= 46 ? { pos: 'seg', node: seg46 } : V >= 41 && V < 45 ? over41 : null} /> : V >= 22 ? <Radar22 v={v} /> : <Radar v={v}>{V < 14 && ctl}</Radar>}
          </div>}
      {V >= 49 && isTable(s) ? bar45 : V >= 45 ? bar45 : V >= 41 ? bar41 : V >= 12 && hd}
      {V >= 41 && V < 45 && ALT === 'a' && <div className="csb-rounds"><RoundStrip size={13} /></div>}
    </div>)
}

function Feed({ v, max }: { v: View; max?: number }) {
  const { s, live, ev, t, side } = v
  let shown = ev.map((e, i) => ({ e, i })).filter(({ e }) => e.t <= t).reverse()
  if (max) shown = shown.filter(({ e }) => e.kind !== 'start').slice(0, max)
  return (
    <ol className="csg-feed" aria-label="События раунда">
      {shown.map(({ e, i }) => <FeedItem key={i} e={e} i={i} side={side} on={s.hover === i} focus={s.focus} />)}
      {live && !max && <li className="csg-ev csg-ev--prev" onClick={() => setCs({ round: 16, live: false, hover: null })}>Раунд 16 — {TEAMS.a.tag} · {REASON.elim} · 9:7 ›</li>}
    </ol>)
}

function Radar({ v, children }: { v: View; children?: ReactNode }) {
  const { s, live, ev, t, side, past, hp } = v
  const over = ev.find((e) => e.kind === 'over' && e.t <= t)
  const planted = ev.find((e) => e.kind === 'plant' && e.t <= t)
  const focusEv = s.hover != null ? ev[s.hover] : null
  const killer = focusEv?.kind === 'kill' ? focusEv : null
  const pos = (nick: string) => past ? past.pos[nick] : posAt(nick, t)
  return (
    <div className="csg-map" onMouseLeave={() => setCs({ hover: null })}>
      <img src={MAP.img} alt={'Радар ' + MAP_NAME} draggable={false} />
      {MAP.callouts && CALLOUTS.map(([l, [x, y]]) => <span key={l} className="csg-co" style={{ left: z(x) + '%', top: z(y) + '%' }}>{l}</span>)}
      {V >= 11 && LABELS.filter(([, , k]) => !(MAP.callouts && k !== 'site')).map(([l, [x, y], k]) => <span key={l} className={'csg-lbl csg-lbl--' + k} style={{ left: z(x) + '%', top: z(y) + '%' }}>{l}</span>)}
      {live && NADES.filter(([a, b]) => t >= a && t <= b).map(([a, , at, k]) => <span key={a + k} className={'csg-nade csg-nade--' + k} style={{ left: z(at[0]) + '%', top: z(at[1]) + '%' }} title={k === 'smoke' ? 'Дым' : 'Молотов'} />)}
      {planted && <span className="csg-bomb" style={{ left: z(PLANT.at[0]) + '%', top: z(PLANT.at[1]) + '%' }}><Ic n={over && (over as { reason: string }).reason === 'bomb' ? 'icon_bomb_explosion_default' : 'icon_bomb_default'} s={16} title="Бомба" /></span>}
      {killer && (() => { const a = pos(killer.killer), b = pos(killer.victim)
        return <svg className="csg-shot" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1={z(a[0])} y1={z(a[1])} x2={z(b[0])} y2={z(b[1])} /></svg> })()}
      {PLAYERS.map((p, i) => { const [x, y] = pos(p.nick), h = hp(p.nick)
        const hot = s.focus === p.nick || killer?.killer === p.nick || killer?.victim === p.nick
        return (
          <button key={p.nick} type="button" className={'csg-p cs-' + side[p.team] + (h ? '' : ' is-dead') + (hot ? ' is-hot' : '')} style={{ left: z(x) + '%', top: z(y) + '%' }}
            onClick={() => setCs({ focus: s.focus === p.nick ? null : p.nick })} title={`${p.nick} · ${h ? h + ' HP · ' + WEAPON_NAME[STATS[p.nick].weapon] : 'убит'}`}>
            {h ? (V === 9 ? <span className="csg-p__dot">{(i % 5) + 1}</span> : <span className="csg-p__ph"><Photo nick={p.nick} size={V >= 11 ? 26 : 22} /></span>) : <span className="csg-p__x" />}
            {(hot || V === 10) && h > 0 && <span className="csg-p__n">{p.nick}</span>}
          </button>)
      })}
      {children}
    </div>)
}

/** v22–26: карта по направлениям из разбора (LOOK). Координаты — % картинки радара через z() */
function Radar22({ v }: { v: View }) {
  const { s, live, ev, t, side, past, hp } = v
  const over = ev.find((e) => e.kind === 'over' && e.t <= t)
  const planted = ev.find((e) => e.kind === 'plant' && e.t <= t)
  const focusEv = s.hover != null ? ev[s.hover] : null
  const killer = focusEv?.kind === 'kill' ? focusEv : null
  const pos = (nick: string): [number, number] => past ? past.pos[nick] : posAt(nick, t)
  const lastKill = [...ev].reverse().find((e) => e.kind === 'kill' && e.t <= t) as Extract<Ev, { kind: 'kill' }> | undefined
  const hotSpot = killer ? pos(killer.victim) : lastKill ? pos(lastKill.victim) : null
  // места: ближайшее к последнему убийству — подсвечено
  const near = hotSpot ? CALLOUTS.reduce((b, c) => Math.hypot(c[1][0] - hotSpot[0], c[1][1] - hotSpot[1]) < Math.hypot(b[1][0] - hotSpot[0], b[1][1] - hotSpot[1]) ? c : b)[0] : null
  // фокус: живые игроки в кадре, зум до 2.2
  let zoom: CSSProperties | undefined
  if (LOOK === 'focus') {
    const alive = PLAYERS.filter((p) => hp(p.nick) > 0).map((p) => pos(p.nick).map(z) as [number, number])
    const xs = alive.map((a) => a[0]), ys = alive.map((a) => a[1])
    const x0 = Math.min(...xs) - 10, x1 = Math.max(...xs) + 10, y0 = Math.min(...ys) - 10, y1 = Math.max(...ys) + 10
    const k = Math.max(1, Math.min(2.2, 100 / Math.max(x1 - x0, y1 - y0, 1)))
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cl = (q: number) => Math.min(0, Math.max(100 - 100 * k, q))
    zoom = { transform: `translate(${cl(50 - cx * k)}%, ${cl(50 - cy * k)}%) scale(${k})` }
  }
  // конус взгляда: куда шёл последнюю секунду
  const dir = (nick: string) => { const a = posAt(nick, Math.max(0, t - 1.5)), b = posAt(nick, t); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI }
  const carrier = !planted ? 'JBOEN' : null
  const slot = (i: number) => { const p = PLAYERS[i]; const ct = side[p.team] === 'ct'; const n = PLAYERS.filter((q) => q.team === p.team).indexOf(p); return ct ? n + 1 : (n + 6) % 10 }
  return (
    <div className="csg-map" onMouseLeave={() => setCs({ hover: null })}>
      <div className="csg-zoom" style={zoom}>
        <img src={MAP.img} alt={'Радар ' + MAP_NAME} draggable={false} />
        {MAP.callouts && CALLOUTS.map(([l, [x, y]]) => <span key={l} className={'csg-co' + (l === near ? ' is-hot' : '')} style={{ left: z(x) + '%', top: z(y) + '%' }}>{l}</span>)}
        {LABELS.filter(([, , k]) => k === 'site').map(([l, [x, y], k]) => <span key={l} className={'csg-lbl csg-lbl--' + k} style={{ left: z(x) + '%', top: z(y) + '%' }}>{l}</span>)}
        {live && NADES.filter(([a, b]) => t >= a && t <= b).map(([a, , at, k]) => <span key={a + k} className={'csg-nade csg-nade--' + k} style={{ left: z(at[0]) + '%', top: z(at[1]) + '%' }} />)}
        {planted && <span className="csg-bomb" style={{ left: z(PLANT.at[0]) + '%', top: z(PLANT.at[1]) + '%' }}><Ic n={over && (over as { reason: string }).reason === 'bomb' ? 'icon_bomb_explosion_default' : 'icon_bomb_default'} s={16} title="Бомба" /></span>}
        {killer && (() => { const a = pos(killer.killer), b = pos(killer.victim)
          return <svg className="csg-shot" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1={z(a[0])} y1={z(a[1])} x2={z(b[0])} y2={z(b[1])} /></svg> })()}
        {PLAYERS.map((p, i) => { const [x, y] = pos(p.nick), h = hp(p.nick)
          const hot = s.focus === p.nick || killer?.killer === p.nick || killer?.victim === p.nick
          const hit = live && !past && ev.some((e) => e.kind === 'kill' && e.victim !== p.nick && e.t <= t && t - e.t < 1.2 && e.killer !== p.nick && false)
          return (
            <button key={p.nick} type="button" className={'csg-p cs-' + side[p.team] + (h ? '' : ' is-dead') + (hot ? ' is-hot' : '') + (h && h < 100 ? ' is-hurt' : '') + (hit ? ' is-hit' : '')} style={{ left: z(x) + '%', top: z(y) + '%' }}
              onClick={() => setCs({ focus: s.focus === p.nick ? null : p.nick })} title={`${p.nick} · ${h ? h + ' HP · ' + WEAPON_NAME[STATS[p.nick].weapon] : 'убит'}`}>
              {!h ? <span className="csg-p__x" />
                : LOOK === 'simple' ? <span className={'csg-p__dot' + (carrier === p.nick ? ' is-bomb' : '')}>{slot(i)}</span>
                : <>{LOOK === 'classic' || LOOK === 'focus' ? <i className="csg-p__cone" style={{ transform: `rotate(${dir(p.nick)}deg)` }} /> : null}<span className="csg-p__ph"><Photo nick={p.nick} size={LOOK === 'outline' ? 30 : 26} /></span></>}
              {h > 0 && (LOOK === 'outline' || hot) && <span className="csg-p__n">{p.nick}</span>}
            </button>)
        })}
      </div>
    </div>)
}

/** v27: зона карты — весь блок (не квадрат), карта внутри — квадрат стороной min(W, H); «Бой» — приближение к живым игрокам, «Вся карта» — целиком. Всё в px, лишнее обрезано */
function Radar27({ v, over: ov }: { v: View; over?: { pos: string; node: ReactNode } | null }) {
  const { s, ev, t, side, past, hp } = v
  const [mode, setMode] = useState<'fight' | 'all'>('fight')
  const box = useRef<HTMLDivElement>(null), [sz, setSz] = useState({ w: 0, h: 0, et: 0, er: 0, el: 0 })
  useLayoutEffect(() => { const el = box.current; if (!el) return
    // v28: свободное место над зоной (до верха блока) и справа (до края блока) — карта может туда заходить
    const m = () => { const b = el.getBoundingClientRect(), c = (el.closest('.mpage__main') as HTMLElement | null)?.getBoundingClientRect() ?? b
      setSz({ w: el.clientWidth, h: el.clientHeight, et: V >= 28 ? Math.max(0, b.top - c.top) : 0, er: V >= 28 ? Math.max(0, c.right - b.right) : 0, el: V >= 29 ? Math.max(0, b.left - c.left) : 0 }) }
    const ro = new ResizeObserver(m); ro.observe(el); m(); return () => ro.disconnect() }, [])
  const over = ev.find((e) => e.kind === 'over' && e.t <= t), planted = ev.find((e) => e.kind === 'plant' && e.t <= t)
  const focusEv = s.hover != null ? ev[s.hover] : null, killer = focusEv?.kind === 'kill' ? focusEv : null
  const pos = (nick: string): [number, number] => past ? past.pos[nick] : posAt(nick, t)
  const { et, er, el } = sz, W = sz.w + er, H = sz.h + et, oy = -et, side0 = Math.min(W, H) || 1
  let k = 1, tx = (W - side0) / 2, ty = oy + (H - side0) / 2
  // v30: «Вся карта» — поля 8; карта на картинке выходит за квадрат: по высоте −1.5 % … 101 %, по ширине 2.6 … 97.6 %
  let msz = side0
  if (V >= 30 && mode === 'all' && W) { msz = Math.min((H - 16) / 1.024, (W - 16) / 0.95); tx = (W - msz) / 2; ty = oy + 8 + 0.015 * msz + ((H - 16) - 1.024 * msz) / 2 }
  if (mode === 'fight' && W) {
    const pts = PLAYERS.filter((p) => hp(p.nick) > 0).map((p) => pos(p.nick).map((q) => z(q) / 100 * side0))
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), pad = side0 * 0.12
    const bw = Math.max(...xs) - Math.min(...xs) + 2 * pad, bh = Math.max(...ys) - Math.min(...ys) + 2 * pad
    k = Math.max(1, Math.min(2.6, W / bw, H / bh))
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2, S = side0 * k
    const cl = (q: number, view: number) => S >= view ? Math.min(0, Math.max(view - S, q)) : (view - S) / 2
    // v29: слева карта может уходить под ленту — до левого края блока (el)
    const clx = (q: number) => S >= W + el ? Math.min(-el, Math.max(W - S, q)) : S >= W ? Math.min(0, Math.max(W - S, q)) : (W - S) / 2
    tx = V >= 29 ? clx((W - er) / 2 - cx * k) : cl(W / 2 - cx * k, W); ty = oy + cl(H / 2 - cy * k, H)
  }
  const dir = (nick: string) => { if (V >= 40 && !past) { const [fx, fy] = frameAt(nick, t).fwd; return Math.atan2(-fy, fx) * 180 / Math.PI } const a = posAt(nick, Math.max(0, t - 1.5)), b = posAt(nick, t); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI }
  return (
    <div className="csg-map csg-map--fill" ref={box} onMouseLeave={() => setCs({ hover: null })} style={V >= 28 ? { clipPath: V >= 29 ? `inset(${-et}px ${-er}px 0 ${-el}px round 12px 12px 0 0)` : `inset(${-et}px ${-er}px 0 0 round 0 12px 0 0)` } : undefined}>
      <div className="csg-zoom" style={{ width: msz, height: msz, transform: `translate(${tx}px, ${ty}px) scale(${k})` }}>
        <img src={V >= 48 ? curMap().img : MAP.img} alt={'Карта ' + (V >= 48 ? curMap().name : MAP_NAME)} draggable={false} />
        {V === 37 && <img className="csg-zones" src="../img/map/d2-zones.png" alt="" draggable={false} />}
        {V === 38 && ['sites', 'spawns'].map((n) => <i key={n} className={'csg-zone csg-zone--' + n} style={{ '--m': `url(${new URL(`../img/map/d2-mask-${n}.png`, location.href).href})`, '--ml': `url(${new URL(`../img/map/d2-mask-${n}-line.png`, location.href).href})` } as CSSProperties}><b /></i>)}
        {(V >= 48 ? curMap().labels : V >= 39 ? RADAR_LABELS : V >= 37 ? ZONE_LABELS : LABELS.filter(([, , q]) => q === 'site')).map(([l, [x, y], q]) => <span key={l} className={'csg-lbl csg-lbl--' + q + (V >= 37 ? ' is-zone' : '')} style={{ left: z(x) + '%', top: z(y) + '%', fontSize: (q === 'site' ? 22 : 12) / k }}>{l}</span>)}
        {!past && (V < 48 || curMap().key === 'de_dust2') && NADES.filter(([a, b]) => t >= a && t <= b).map(([a, , at, q]) => <span key={a + q} className={'csg-nade csg-nade--' + q} style={{ left: z(at[0]) + '%', top: z(at[1]) + '%' }} />)}
        {planted && <span className="csg-bomb" style={{ left: z(PLANT.at[0]) + '%', top: z(PLANT.at[1]) + '%', transform: `translate(-50%, -50%) scale(${1 / k})` }}><Ic n={over && (over as { reason: string }).reason === 'bomb' ? 'icon_bomb_explosion_default' : 'icon_bomb_default'} s={16} title="Бомба" /></span>}
        {killer && (() => { const a = pos(killer.killer), b = pos(killer.victim)
          return <svg className="csg-shot" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1={z(a[0])} y1={z(a[1])} x2={z(b[0])} y2={z(b[1])} style={{ strokeWidth: 0.5 / k }} /></svg> })()}
        {PLAYERS.map((p) => { const [x, y] = pos(p.nick), h = hp(p.nick)
          const hot = s.focus === p.nick || killer?.killer === p.nick || killer?.victim === p.nick
          return (
            <button key={p.nick} type="button" className={'csg-p cs-' + side[p.team] + (h ? '' : ' is-dead') + (hot ? ' is-hot' : '') + (h && h < 100 ? ' is-hurt' : '')} style={{ left: z(x) + '%', top: z(y) + '%', transform: `translate(-50%, -50%) scale(${1 / k})` }}
              onClick={() => setCs({ focus: s.focus === p.nick ? null : p.nick })} title={`${p.nick} · ${h ? h + ' HP · ' + WEAPON_NAME[STATS[p.nick].weapon] : 'убит'}`}>
              {!h ? <span className="csg-p__x" /> : <><i className="csg-p__cone" style={{ transform: `rotate(${dir(p.nick)}deg)` }} /><span className="csg-p__ph"><Photo nick={p.nick} size={28} /></span></>}
              {h > 0 && hot && <span className="csg-p__n">{p.nick}</span>}
            </button>)
        })}
      </div>
      {V >= 30 && <i className="csg-fade" style={{ left: -el, top: -et, width: el + 140, height: sz.h + et }} />}
      {V >= 50 && <button type="button" className="csg-zoombtn" style={{ right: -er + 12 }} onClick={() => setMode(mode === 'fight' ? 'all' : 'fight')} title={mode === 'fight' ? 'Вся карта' : 'Ближе к бою'} aria-label={mode === 'fight' ? 'Вся карта' : 'Ближе к бою'}>
        {mode === 'fight' ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6" /></svg>
          : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5M11 8v6M8 11h6" /></svg>}
      </button>}
      {ov && <div className={'csb-over csb-over--' + ov.pos} style={ov.pos === 'segb' ? { left: (sz.w + er - el) / 2 } : ov.pos === 'bottom' ? undefined : { top: -et + 12 }}>{ov.node}</div>}
      <div className="csg-mode" style={V >= 28 ? { top: -et + 12, right: -er + 12 } : undefined}>{V < 50 && <Segment options={[{ value: 'fight', label: 'Бой' }, { value: 'all', label: 'Вся карта' }]} value={mode} onChange={setMode} aria-label="Карта" />}{V >= 49 && <ViewSeg />}</div>
    </div>)
}

function FeedItem({ e, i, side, on, focus }: { e: Ev; i: number; side: Record<Team, Side>; on: boolean; focus: string | null }) {
  const set = { onMouseEnter: () => setCs({ hover: i }), onClick: () => setCs({ hover: i, live: false }) }
  const nm = (n: string) => <b className={nickCls(n, side)}>{n}</b>
  if (e.kind === 'kill') {
    const mine = focus && (e.killer === focus || e.victim === focus)
    return (
      <li className={'csg-ev csg-ev--kill ' + nickCls(e.killer, side) + (on ? ' is-on' : '') + (focus && !mine ? ' is-dim' : '')} {...set}>
        {(V === 8 || V === 11) && <Photo nick={e.killer} size={20} radius={V >= 11 ? 10 : 5} />}
        {nm(e.killer)}{e.assist && <> + {nm(e.assist)}</>}
        {e.blind && <Ic n="icon_blind" title="Вслепую" />}
        <Wpn w={e.weapon} h={16} />
        {e.noscope && <Ic n="noscope" title="Без прицела" />}{e.smoke && <Ic n="smoke_kill" title="Через дым" />}{e.wall && <Ic n="wallbang" title="Прострел" />}{e.hs && <Ic n="headshot" title="В голову" />}
        {nm(e.victim)}
        {(V === 8 || V === 11) && <Photo nick={e.victim} size={20} radius={V >= 11 ? 10 : 5} />}
      </li>)
  }
  if (e.kind === 'over') return <li className={'csg-ev csg-ev--over cs-' + side[e.win] + (on ? ' is-on' : '')} {...set}>Раунд окончен — {TEAMS[e.win].tag} ({UP(side[e.win])}) <b className="num">{e.score[0]}:{e.score[1]}</b> · <em>{REASON[e.reason]}</em></li>
  if (e.kind === 'plant') return <li className={'csg-ev csg-ev--bomb' + (on ? ' is-on' : '')} {...set}><Ic n="icon_bomb_default" />{nm(e.who)} заложил бомбу</li>
  if (e.kind === 'defuse') return <li className={'csg-ev csg-ev--bomb' + (on ? ' is-on' : '')} {...set}><Ic n="icon_defuse_default" />{nm(e.who)} разминирует</li>
  if (e.kind === 'fact') return <li className="csg-ev csg-ev--fact">{e.text}</li>
  return <li className={'csg-ev csg-ev--start' + (on ? ' is-on' : '')} {...set}>Раунд начался</li>
}

/** Карточка игрока: фото, ник, полоска HP, оружие и деньги, K A D; мёртвый — серым */
function Card({ v, nick, col }: { v: View; nick: string; col?: boolean }) {
  const { s, hp, kills } = v, h = hp(nick), st = STATS[nick], k = kills(nick)
  if (V >= 14) return (
    <button type="button" className={'csg-dp' + (h ? '' : ' is-dead') + (s.focus === nick ? ' is-hot' : '')} onClick={() => setCs({ focus: s.focus === nick ? null : nick })}
      title={`${nick} · ${h ? h + ' HP · ' + WEAPON_NAME[st.weapon] : 'убит'} · $${st.money}`}>
      <span className="csg-pl__a"><Photo nick={nick} size={32} radius={8} />{!h && <Ic n="icon_skull_default" s={14} />}</span>
      <b className="csg-dp__n">{nick}</b>
      <Kda k={st.k + k} d={st.d + (h ? 0 : 1)} a={st.a} />
      <span className="csg-dp__hp"><i style={{ width: h + '%' }} className={h < 30 ? 'is-low' : ''} /></span>
      <span className="csg-dp__eq num">{h ? <Wpn w={st.weapon} h={8} /> : null}<small>${st.money.toLocaleString('ru-RU')}</small></span>
    </button>)
  if (V >= 13) return (
    <button type="button" className={'csg-pc csg-pc--tag' + (h ? '' : ' is-dead') + (s.focus === nick ? ' is-hot' : '')} onClick={() => setCs({ focus: s.focus === nick ? null : nick })}
      title={`${nick} · ${h ? h + ' HP · ' + WEAPON_NAME[st.weapon] : 'убит'} · $${st.money}`}>
      <EntityTag kind="player" id={'cs-' + nick} size="s" label={nick} plain muted={!h} />
      <span className="csg-pc__hp"><span><i style={{ width: h + '%' }} className={h < 30 ? 'is-low' : ''} /></span><em className="num">{h}</em></span>
      <span className="csg-pc__ft num">{h ? <Wpn w={st.weapon} h={8} /> : <small>убит</small>}<small>${st.money.toLocaleString('ru-RU')}</small></span>
      <Kda k={st.k + k} d={st.d + (h ? 0 : 1)} a={st.a} />
    </button>)
  if (V >= 11) return (
    <button type="button" className={'csg-pc' + (h ? '' : ' is-dead') + (s.focus === nick ? ' is-hot' : '')} onClick={() => setCs({ focus: s.focus === nick ? null : nick })}
      title={`${nick} · ${h ? h + ' HP · ' + WEAPON_NAME[st.weapon] : 'убит'} · $${st.money}`}>
      <span className="csg-pc__top">
        <span className="csg-pl__a"><Photo nick={nick} size={26} />{!h && <Ic n="icon_skull_default" s={12} />}</span>
        <span className="csg-pc__nm"><b>{nick}</b>{h ? <Wpn w={st.weapon} h={10} /> : <small>убит</small>}</span>
      </span>
      <span className="csg-pc__hp"><span><i style={{ width: h + '%' }} className={h < 30 ? 'is-low' : ''} /></span><em className="num">{h}</em></span>
      <span className="csg-pc__ft num"><small>${st.money.toLocaleString('ru-RU')}</small><span title="Убийства / Помощь / Смерти">{st.k + k}<i>/</i>{st.a}<i>/</i>{st.d + (h ? 0 : 1)}</span></span>
    </button>)
  return (
    <button type="button" className={'csg-pl__p' + (col ? ' is-col' : '') + (h ? '' : ' is-dead') + (s.focus === nick ? ' is-hot' : '')} onClick={() => setCs({ focus: s.focus === nick ? null : nick })}>
      <span className="csg-pl__a"><Photo nick={nick} size={col ? 40 : 32} radius={V === 8 ? 8 : (col ? 40 : 32) / 2} />{!h && <Ic n="icon_skull_default" s={14} />}</span>
      <span className="csg-pl__info">
        <b>{nick}</b>
        <span className="csg-pl__hp"><i style={{ width: h + '%' }} className={h < 30 ? 'is-low' : ''} /><em className="num">{h}</em></span>
        <span className="csg-pl__eq">{h ? <Wpn w={st.weapon} h={11} /> : null}<small className="num">${st.money.toLocaleString('ru-RU')}</small></span>
        <span className="csg-pl__kad num"><span>{st.k + k}<small>K</small></span><span>{st.a}<small>A</small></span><span>{st.d + (h ? 0 : 1)}<small>D</small></span></span>
      </span>
    </button>)
}
/** v9: колонка игроков команды у радара, как HUD трансляции CS2 */
function PlayerCol({ v, x }: { v: View; x: Team }) {
  return <div className={'csg-col cs-' + v.side[x]}>{PLAYERS.filter((p) => p.team === x).map((p) => <Card key={p.nick} v={v} nick={p.nick} col />)}</div>
}

/** Под центром (на месте строки команд Доты, MapTeams — алиас сборки): v8, v10 — строка игроков; v9 — лента раундов (игроки уже у радара) */
export function MapTeams() {
  const v = useRoundView()
  if (V === 9) return <RoundBar />
  const row = (x: Team) => { const ps = PLAYERS.filter((p) => p.team === x)
    if (V >= 14) return <div className={'csg-dt cs-' + v.side[x]}>{ps.map((p) => <Card key={p.nick} v={v} nick={p.nick} />)}</div>
    return V >= 11
      ? <div className={'csg-tm cs-' + v.side[x]}>
          <div className="csg-tm__hd">{V >= 13 ? <EntityTag kind="team" id={TEAM_OD[x]} label={<b>{TEAMS[x].name}</b>} plain /> : <><TeamLogo team={TEAM_OD[x]} size={18} /><b>{TEAMS[x].name}</b></>}<i className="cs-side">{UP(v.side[x])}</i><span className="num">Живых {ps.filter((p) => v.hp(p.nick) > 0).length} / 5</span></div>
          <div className="csg-pl">{ps.map((p) => <Card key={p.nick} v={v} nick={p.nick} />)}</div>
        </div>
      : <div className={'csg-pl cs-' + v.side[x]}>{ps.map((p) => <Card key={p.nick} v={v} nick={p.nick} />)}</div> }
  if (V >= 49 && isTable(v.s)) return null
  if (V >= 46 && v.s.under === 't' && V < 49) return <BottomBoard v={v} />
  if (V >= 46 && v.s.under === 'r') return <div className={'csg-pls csg-under-r' + (V >= 49 ? ' csg-under-r--v49' : '')}><RoundStrip size={V >= 49 ? 22 : 18} /></div>
  if (V >= 45 && V < 46 && v.s.board) return <BottomBoard v={v} />
  if (V >= 14) return <div className={'csg-pls csg-pls--v14' + (V >= 41 ? ' csg-pls--v41' : '')}>{row('a')}{row('b')}</div>
  return <div className={'csg-pls csg-pls--v' + V}>{row(v.side.a === 'ct' ? 'a' : 'b')}{row(v.side.a === 'ct' ? 'b' : 'a')}</div>
}

/** v45: табло на месте карточек игроков — две команды рядом, как у карточек (слева FaZe, справа MongolZ), без прокрутки */
function BottomBoard({ v }: { v: View }) {
  const team = (x: Team) => {
    const ps = PLAYERS.filter((p) => p.team === x).sort((a, b) => STATS[b.nick].k - STATS[a.nick].k)
    return (
      <table className={'csbd cs-' + v.side[x]}>
        <thead><tr><th>Игрок</th><th title="Убийства">K</th><th title="Смерти">D</th><th title="Помощь">A</th><th title="Средний урон за раунд">ADR</th><th title="% раундов с убийством, помощью, выживанием или разменом">KAST</th><th>$</th></tr></thead>
        <tbody>{ps.map((p) => { const st = STATS[p.nick], h = v.hp(p.nick), k = v.kills(p.nick)
          return (
            <tr key={p.nick} className={(h ? '' : 'is-dead') + (v.s.focus === p.nick ? ' is-hot' : '')} onClick={() => setCs({ focus: v.s.focus === p.nick ? null : p.nick })}>
              <td><span className="csbd__p"><Photo nick={p.nick} size={18} radius={5} /><b>{p.nick}</b></span></td>
              <td className="num"><b>{st.k + k}</b></td><td className="num">{st.d + (h ? 0 : 1)}</td><td className="num">{st.a}</td><td className="num">{Math.round(st.adr)}</td><td className="num">{Math.round(st.kast)}%</td><td className="num csbd__m">${st.money.toLocaleString('ru-RU')}</td>
            </tr>)
        })}</tbody>
      </table>)
  }
  return <div className={'csg-pls csg-pls--v14 csg-pls--v41 csbd-wrap' + (V >= 49 ? ' csbd-wrap--v49' : '')}>{team('a')}{team('b')}</div>
}

/** v49: карта или таблица; у сыгранной карты — только таблица */
const isTable = (s: { view?: string }) => mapNo() !== 3 || s.view === 'table'
function ViewSeg() {
  const s = useCs()
  return <Segment options={[{ value: 'map', label: 'Карта' }, { value: 'table', label: 'Таблица' }]} value={s.view ?? 'map'} onChange={(x) => setCs({ view: x })} aria-label="Что в центре" />
}

/** «Таблица» на весь блок; «Карта · Таблица» — вровень с вкладками карт (замер от верха страницы матча, как у карты) */
function TblView() {
  const ref = useRef<HTMLDivElement>(null), [et, setEt] = useState(36)
  useLayoutEffect(() => { const el = ref.current; if (!el || V < 51) return; const m = () => { const c = (el.closest('.mpage__main') as HTMLElement | null)?.getBoundingClientRect(); if (c) setEt(el.getBoundingClientRect().top - c.top) }; m(); const ro = new ResizeObserver(m); ro.observe(el); return () => ro.disconnect() }, [])
  return <div ref={ref} className={'csg csg--v50 csg--tblv' + (V >= 51 ? ' csg--v51' : '')}>{mapNo() === 3 && <div className="csg-mode csg-mode--tbl" style={V >= 51 ? { top: -et + 12 } : undefined}><ViewSeg /></div>}{V >= 58 ? <CsTable12 /> : V >= 56 ? <CsTable7 /> : V >= 52 ? <CsTable52 /> : V >= 51 ? <CsTable51 /> : <CsTable />}</div>
}

/** Полоса счёта — один компонент на «Карту» и «Таблицу» (дирижёр 02.12, cs-table v7): команда, сторона, счёт плашкой; посередине — раунд и время или итог */
export function ScoreBar({ score, side, mid, extra }: { score: [number, number]; side: Record<Team, Side>; mid: ReactNode; extra?: ReactNode }) {
  const sc = (x: Team) => <em className={'csb-sc num cs-' + side[x]}>{score[x === 'a' ? 0 : 1]}</em>
  const nm = (x: Team, r?: boolean) => <span className={'csb-tm cs-' + side[x] + (r ? ' is-r' : '')}><TeamLogo team={TEAM_OD[x]} size={22} /><b>{TEAMS[x].name}</b><i className="cs-side">{UP(side[x])}</i></span>
  // v62 (cs-table v18): середина — ровно по центру полосы, а не между счётами (длинное «The MongolZ» + CT не сдвигает)
  if (V >= 62) return <header className="csb csb--a csb--e csb--ctr"><span className="csb-half">{nm('a')}{sc('a')}</span><span className="csb-mid">{mid}</span><span className="csb-half is-r">{sc('b')}{nm('b', true)}</span>{extra}</header>
  return <header className="csb csb--a csb--e">{nm('a')}{sc('a')}<span className="csb-mid">{mid}</span>{sc('b')}{nm('b', true)}{extra}</header>
}

const RICON = { elim: 'icon_skull_default', bomb: 'icon_bomb_explosion_default', defuse: 'icon_defuse_default', time: '' } as const
/** Значок «как взят раунд» — одним атомом; с v57 «время вышло» — секундомер своим файлом (img/i/icon_time_default.svg), в том же поле и с той же поправкой, что остальные */
export const RoundIc = ({ reason, s }: { reason: keyof typeof RICON; s: number }) => V >= 57 ? <Ic n={reason === 'time' ? 'icon_time_default' : RICON[reason]} s={s} /> : reason === 'time' ? <Clock s={s} /> : <Ic n={RICON[reason]} s={s} />
const Clock = ({ s = 12 }: { s?: number }) => <svg viewBox="0 0 24 24" width={s} height={s} fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v5.4l3.6 2.1-1 1.7L11 13.5V7Z" /></svg>
/** Лента раундов: строка на команду, иконка — в строке победителя цветом его стороны; клик — центр показывает раунд */
export function RoundStrip({ size = 14 }: { size?: number }) {
  const s = useCs()
  const row = (x: Team) => (
    <div className="csr-row">
      <span className="csr-team"><TeamLogo team={TEAM_OD[x]} size={16} /></span>
      {Array.from({ length: 24 }, (_, i) => { const r = ROUNDS[i], n = i + 1, live = n === LIVE_ROUND
        const tag = V >= 45 && (i === 0 || i === 12) ? <i key={'s' + i} className={'csr-side cs-' + sideOf(n)[x]}>{UP(sideOf(n)[x])}</i> : null
        return (<>{tag}
          <button key={n} type="button" disabled={!r && !live} className={'csr-c' + (i === 12 ? ' is-half' : '') + (n === s.round ? ' is-sel' : '') + (live ? ' is-live' : '')}
            onClick={() => live ? goLive() : setCs({ round: n, live: false, hover: null })} title={r ? `Раунд ${n} · ${TEAMS[r.win].tag} · ${REASON[r.reason]} · ${r.score[0]}:${r.score[1]}` : live ? `Раунд ${n} · идёт` : `Раунд ${n}`}>
            {r && r.win === x && <span className={'cs-' + sideOf(n)[x]}><RoundIc reason={r.reason} s={size} /></span>}
          </button></>)
      })}
    </div>)
  return <div className={'csr' + (V >= 45 ? ' csr--sides' : '')} role="group" aria-label="Раунды карты">{row('a')}{row('b')}</div>
}
function RoundBar() { return <div className="csg-rbar"><RoundStrip size={16} /></div> }

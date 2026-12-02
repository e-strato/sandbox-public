/** Лаба cover-tiles v17+ (Claude-B): обёртка над продуктовой PageCover v2. Обложка — как в продукте (без плиток), плюс:
 *   · «… в цифрах» — виджет в начале правой колонки: те же цифры, что были плитками (tiles страницы), строками «подпись — значение», главная — первой и крупнее;
 *   · «Интересный факт» — отдельный блок под обложкой, со своим фоном и отступом 12, его не спутать с обложкой и соседями.
 *  ?f=card — факт фразой; ?f=num — факт с главной цифрой слева. ‼️ Факты для команды, игрока и паба — пример (в базе их нет). */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { PageCover as Cover, type PageCoverProps } from '@/engine/common/PageCover/v2/PageCover'
import { Widget } from '@/atoms/Widget'
import './lab.css'
export * from '@/engine/common/PageCover/v2/PageCover'

const Q = new URLSearchParams(location.search)
export const PAGE = Q.get('p') ?? 'tournament'
const F = Q.get('f') ?? 'card'
/** v20 «Кольца»: [подпись, %, как показать] — два кольца, второе — с чем сравнить */
const RING: Record<string, [string, number, string][]> = {
  tournament: [['Серии в плей-офф', 100, '4 из 4'], ['Карты в плей-офф', 80, '12 из 15']],
  team: [['Проиграно на решающей карте', 67, '4 из 6'], ['Выиграно карт за сезон', 63, '63%']],
  player: [['KDA Yatoro', 76, '6,1'], ['Средний керри TI', 52, '4,2']],
  pub: [['Три любимых героя', 70, '70%'], ['Все остальные', 30, '30%']],
  hero: [['TI 2026 · пик или бан', 89, '89%'], ['Паблики · берут', 2.7, '2,7%']],
}
/** числа во фразе — выделить (v21 «Цитатой») */
const marks = (t: string): ReactNode[] => t.split(/((?<!TI )(?<!\d)(?:\d[\d\s,.:]*\d|\d)%?(?!\d))/).map((x, i) => (i % 2 ? <mark key={i}>{x}</mark> : x))   // год в «TI 2026» не подсвечиваем
const TITLE: Record<string, string> = { tournament: 'Турнир в цифрах', team: 'Команда в цифрах', player: 'Игрок в цифрах', pub: 'Игрок в цифрах', hero: 'Герой в цифрах' }
/** [главная цифра, к чему она, фраза, пример?] */
const FACT: Record<string, [string, string, string, boolean]> = {
  tournament: ['3:1', 'гранд-финал', 'HEROIC прошли весь плей-офф без проигранной серии и забрали гранд-финал у MOUZ — 3:1.', false],
  team: ['4 из 6', 'проигранных серий', 'Team Spirit выигрывает 63% карт, но на TI 2026 только 4-е место: серии уходят на решающей карте.', true],
  player: ['6,1', 'KDA', 'Лучший KDA среди керри TI 2026 — за 17 карт ни одной с отрицательным счётом.', true],
  pub: ['70%', 'матчей', 'За три года и 1 284 матча — почти всегда одни и те же три героя.', true],
  hero: ['89%', 'пиков и банов на TI', 'В пабликах Earth Spirit берут всего в 2,7% игр — а на TI 2026 его пикают или банят почти в каждом матче.', false],
}

function Numbers({ tiles }: { tiles: NonNullable<PageCoverProps['tiles']> }) {
  // баг v17 (дирижёр 02.12: «баг с правой колонкой»): виджет стоял последним в DOM и поднимался наверх order:-1 — липкая правая колонка считала его внизу и при прокрутке он уезжал;
  // теперь — свой контейнер первым ребёнком колонки, порядок в DOM = порядок на экране
  const [aside, setAside] = useState<Element | null>(null)
  useLayoutEffect(() => { const put = () => { const a = document.querySelector('aside.etpage__r'); if (!a) return false
      let box = a.querySelector(':scope > .lcv-num-box'); if (!box) { box = document.createElement('div'); box.className = 'lcv-num-box'; a.prepend(box) } setAside(box); return true }
    if (!put()) { const t = setInterval(() => put() && clearInterval(t), 100); return () => clearInterval(t) } }, [])
  if (!aside || !tiles.length) return null
  const [main, ...rest] = tiles
  return createPortal(
    <div className="lcv-num">
      <Widget head="line" icon="wd-chart" tone="cyan" fluid title={TITLE[PAGE]}>
        <div className="lcv-num__main"><small>{main.k}</small><b className="num">{main.v}</b></div>
        {rest.map((t) => <div key={t.k} className="lcv-num__r"><small>{t.k}</small><b className="num">{t.v}</b></div>)}
      </Widget>
    </div>, aside, 'lcv-num')
}

function Fact({ pic }: { pic?: string }) {
  const [n, nk, txt, ex] = FACT[PAGE] ?? FACT.tournament
  const head = <span className="lcv-fact__k">✦ Интересный факт{ex && <em>пример</em>}</span>
  // v19 — «Большая цифра» (как итоги года у Spotify: одна цифра огромная, градиентом; за ней — картинка страницы, размытая; тень-цифра контуром на весь блок)
  if (F === 'ban') return (
    <section className="lcv-ban">
      {pic && <img className="lcv-ban__bg" src={pic} alt="" />}
      <span className="lcv-ban__ghost" aria-hidden>{n}</span>
      <span className="lcv-ban__l">{head}<span className="lcv-ban__t">{txt}</span></span>
      <span className="lcv-ban__n"><b className="num">{n}</b><small>{nk}</small></span>
    </section>)
  // v20 — «Кольца» (как кольца активности Apple): два кольца заполняются при появлении, в центре — главная цифра; справа фраза и легенда
  if (F === 'ring') { const R = RING[PAGE] ?? RING.tournament
    return (
      <section className="lcv-ring">
        <Rings r={R} />
        <span className="lcv-ring__b">{head}<span className="lcv-ring__t">{txt}</span>
          <span className="lcv-ring__lg">{R.map(([l, , v], i) => <span key={l}><i className={'is-' + i} />{l}<b className="num">{v}</b></span>)}</span></span>
      </section>) }
  // v21 — «Цитатой» (как врезка в спортивной статье): огромная кавычка, фраза крупно, цифры подсвечены маркером; внизу подпись источника
  if (F === 'quote') return (
    <section className="lcv-q">
      <span className="lcv-q__mark" aria-hidden>“</span>
      <span className="lcv-q__b">{head}<span className="lcv-q__t">{marks(txt)}</span>
        <span className="lcv-q__src">{pic && <img src={pic} alt="" />}GoatScout · по данным TI 2026</span></span>
    </section>)
  // v23–v25 (дирижёр 02.12: «большая цифра лучше, но компактно и красиво; цифры не главное — главное расположение текста, центровать, фон взять у большой цифры; одна страница»)
  const bg = <>{pic && <img className="lcv-c__bg" src={pic} alt="" />}<span className="lcv-c__ghost" aria-hidden>{n}</span></>
  // v23 «По центру» — фраза по центру, над ней подпись; цифра — только тенью-контуром за текстом
  if (F === 'c1') return <section className="lcv-c lcv-c--1">{bg}{head}<span className="lcv-c__t">{txt}</span></section>
  // v24 «Строкой» — одна строка по центру: подпись · фраза, высота 56
  if (F === 'c2') return <section className="lcv-c lcv-c--2">{bg}{head}<span className="lcv-c__sep" /><span className="lcv-c__t">{txt}</span></section>
  // v25 «Цифры в тексте» — фраза по центру, цифры внутри фразы градиентом как у большой цифры; тени-цифры нет
  if (F === 'c3') return <section className="lcv-c lcv-c--3">{pic && <img className="lcv-c__bg" src={pic} alt="" />}{head}<span className="lcv-c__t">{marks(txt)}</span></section>
  // v44 (дирижёр 02.12: «всегда в две строки; у обложки и факта один общий фон, у факта светлее; убери „пример“»)
  if (F === 'u') return <FactU txt={txt} pic={pic} />
  // v45–v46 (дирижёр 02.12: «общий фон везде скучный — интересный фон для всего, и для главного баннера»): цвета берём из картинки страницы → «меш» из 4 цветных пятен на обложку и факт вместе, с зерном; m2 — пятна медленно плывут
  if (F === 'm1' || F === 'm2') return <FactM txt={txt} pic={pic} anim={F === 'm2'} />
  // v37–v40 (дирижёр 02.12: «выделение цифр не нравится — наклонное, как у героев; не размером»): v36 (молния залитая), цифра того же размера, выделена наклоном: s1 — плашка-параллелограмм, s2 — косой маркер снизу, s3 — курсив цветом, s4 — косая рамка
  if (/^s[1-6]$/.test(F)) return <section className={'lcv-c lcv-c--3 lcv-e lcv-e--1 lcv-s lcv-s--' + (F === 's5' ? '1 lcv-s--sm' : F === 's6' ? '1 lcv-s--sm lcv-s--brand' : F[1])}>{pic && <img className="lcv-c__bg" src={pic} alt="" />}<span className="lcv-e__ic lcv-e__svg" aria-hidden>{ICON.i5}</span><span className="lcv-c__t">{marks(txt)}</span>{ex && <em className="lcv-d__ex">пример</em>}</section>
  // v32–v35 (дирижёр 02.12: «v30 норм, но иконку другую»): v30, иконка — лампочка / искры / молния / «i» в кружке (Material Symbols, заливка)
  if (/^i[1-5]$/.test(F)) return <section className="lcv-c lcv-c--3 lcv-e lcv-e--1">{pic && <img className="lcv-c__bg" src={pic} alt="" />}<span className="lcv-e__ic lcv-e__svg" aria-hidden>{ICON[F]}</span><span className="lcv-c__t">{marks(txt)}</span>{ex && <em className="lcv-d__ex">пример</em>}</section>
  // v30–v31 (дирижёр 02.12: «v26–v29 с перебором; v25 была лучше — поспокойнее»): v25 как есть, только вместо подписи — тихая иконка ✦ (e1 — над фразой, e2 — в начале фразы)
  if (F === 'e1' || F === 'e2') { const ic = <span className="lcv-e__ic" aria-hidden>✦</span>
    return <section className={'lcv-c lcv-c--3 lcv-e lcv-e--' + F[1]}>{pic && <img className="lcv-c__bg" src={pic} alt="" />}{F === 'e1' && ic}<span className="lcv-c__t">{F === 'e2' && ic}{marks(txt)}</span>{ex && <em className="lcv-d__ex">пример</em>}</section> }
  // v26–v29 (дирижёр 02.12: «v25 без надписи „интересный факт“ — просто иконка, и по-другому выделять процент; несколько версий»)
  if (/^d[1-4]$/.test(F)) { const ic = <span className="lcv-d__ic" aria-hidden>✦</span>
    return (
      <section className={'lcv-c lcv-d lcv-d--' + F[1]}>
        {pic && <img className="lcv-c__bg" src={pic} alt="" />}
        {(F === 'd1' || F === 'd3') && ic}
        <span className="lcv-c__t">{(F === 'd2' || F === 'd4') && ic}{marks(txt)}</span>
        {ex && <em className="lcv-d__ex">пример</em>}
      </section>) }
  // v22 — «Голограмма» (как коллекционная карточка): блик-голограмма бежит за мышью, карточка чуть наклоняется
  if (F === 'foil') return <Foil n={n} nk={nk} txt={txt} head={head} pic={pic} />
  return (
    <section className={'lcv-fact lcv-fact--' + F}>
      {F === 'num' ? <span className="lcv-fact__n"><b className="num">{n}</b><small>{nk}</small></span> : <span className="lcv-fact__ic" aria-hidden>✦</span>}
      <span className="lcv-fact__b">
        <span className="lcv-fact__k">Интересный факт{ex && <em>пример</em>}</span>
        <span className="lcv-fact__t">{txt}</span>
      </span>
    </section>)
}

/** иконки v32–v35 — Material Symbols Rounded (заливка), 24 → 16 px */
const svg = (d: string) => <svg width="16" height="16" viewBox="0 -960 960 960" fill="currentColor"><path d={d} /></svg>
const ICON: Record<string, ReactNode> = {
  i1: svg('M480-80q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM360-200q-17 0-28.5-11.5T320-240q0-17 11.5-28.5T360-280h240q17 0 28.5 11.5T640-240q0 17-11.5 28.5T600-200H360Zm-30-120q-69-41-109.5-110T180-580q0-125 87.5-212.5T480-880q125 0 212.5 87.5T780-580q0 81-40.5 150T630-320H330Z'),
  i2: svg('m744-576-42-92-92-42 92-42 42-92 42 92 92 42-92 42-42 92ZM744-96l-42-92-92-42 92-42 42-92 42 92 92 42-92 42-42 92ZM336-216l-87-189-189-87 189-87 87-189 87 189 189 87-189 87-87 189Z'),
  i3: svg('m422-232 207-248H469l29-227-185 267h139l-30 208ZM320-80l40-280H160l360-520h80l-40 320h240L400-80h-80Z'),
  i5: svg('M320-80l40-280H160l360-520h80l-40 320h240L400-80h-80Z'),   // v36: молния залитая (дирижёр 02.12)
  i4: svg('M480-280q17 0 28.5-11.5T520-320v-160q0-17-11.5-28.5T480-520q-17 0-28.5 11.5T440-480v160q0 17 11.5 28.5T480-280Zm0-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z'),
}

/** v44: один размытый фон на обложку и факт — картинка растянута на общий прямоугольник «обложка + отступ + факт» (как в обложке: 260 %, сдвиг −80 %),
 *  у обложки — её верхняя часть (затемнение обложки как было), у факта — нижняя, светлее. Фраза всегда в две строки: ширина = половина длины строки + запас, перенос — balance. */
function FactU({ txt, pic }: { txt: string; pic?: string }) {
  const ref = useRef<HTMLElement>(null), tref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const fit = () => { const el = ref.current, t = tref.current; if (!el || !t) return
      t.style.maxWidth = 'none'; t.style.whiteSpace = 'nowrap'; const w = t.scrollWidth; t.style.whiteSpace = ''; t.style.maxWidth = Math.ceil(w / 2 + 40) + 'px'
      const card = document.querySelector<HTMLElement>('.pcv-card'), cimg = document.querySelector<HTMLImageElement>('.pcv-blur img'), fimg = el.querySelector<HTMLImageElement>('.lcv-u__bg')
      if (!card || !fimg) return
      const c = card.getBoundingClientRect(), f = el.getBoundingClientRect(), H = f.bottom - c.top, W = c.width
      const geo = (img: HTMLImageElement, dy: number) => Object.assign(img.style, { inset: 'auto', left: -0.8 * W + 'px', top: -0.8 * H - dy + 'px', width: 2.6 * W + 'px', height: 2.6 * H + 'px' })
      geo(fimg, f.top - c.top); if (cimg && !card.closest('.pcv')?.classList.contains('is-stuck')) geo(cimg, 0) }
    fit(); const t = setTimeout(fit, 400); addEventListener('resize', fit); return () => { clearTimeout(t); removeEventListener('resize', fit) }
  }, [])
  return (
    <section className="lcv-c lcv-u" ref={ref}>
      {pic && <span className="lcv-u__blur"><img className="lcv-u__bg" src={pic} alt="" /></span>}
      <span className="lcv-e__ic lcv-e__svg" aria-hidden>{ICON.i5}</span>
      <span className="lcv-c__t lcv-s lcv-s--1 lcv-s--sm lcv-s--brand" ref={tref}>{marks(txt)}</span>
    </section>)
}

/** v45: 4 самых ярких оттенка картинки (холст 40×40, пиксели по 12 корзинам оттенка, вес — насыщенность); мало цвета (белое лого) — добираем цветом бренда */
function palette(img: HTMLImageElement): string[] {
  const BR = ['#5b3fd1', '#3f238b', '#8b5cf6', '#2a1a66']
  try { const c = document.createElement('canvas'); c.width = c.height = 40; const x = c.getContext('2d')!; x.drawImage(img, 0, 0, 40, 40)
    const d = x.getImageData(0, 0, 40, 40).data, B: { w: number; r: number; g: number; b: number }[] = Array.from({ length: 12 }, () => ({ w: 0, r: 0, g: 0, b: 0 }))
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dl = mx - mn
      if (dl < 0.12 || l < 0.12 || l > 0.9) continue
      const sat = dl / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / dl) % 6 : mx === g ? (b - r) / dl + 2 : (r - g) / dl + 4; h = (h * 60 + 360) % 360
      const k = B[Math.floor(h / 30)]; k.w += sat; k.r += d[i] * sat; k.g += d[i + 1] * sat; k.b += d[i + 2] * sat }
    const top = B.filter((k) => k.w > 1.5).sort((a, b) => b.w - a.w).slice(0, 4).map((k) => `rgb(${Math.round(k.r / k.w)} ${Math.round(k.g / k.w)} ${Math.round(k.b / k.w)})`)
    return [...top, ...BR].slice(0, 4) } catch { return BR }
}
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`

/** v45–v46: один «меш» на обложку и факт — фон размером с общий прямоугольник, у каждого блока свой сдвиг; у обложки слой ставим поверх её размытой картинки */
function FactM({ txt, pic, anim }: { txt: string; pic?: string; anim: boolean }) {
  const ref = useRef<HTMLElement>(null), tref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    let cols: string[] | null = null
    const fit = () => { const el = ref.current, t = tref.current; if (!el || !t) return
      t.style.maxWidth = 'none'; t.style.whiteSpace = 'nowrap'; const w = t.scrollWidth; t.style.whiteSpace = ''; t.style.maxWidth = Math.ceil(w / 2 + 40) + 'px'
      const card = document.querySelector<HTMLElement>('.pcv-card'); if (!card || !cols) return
      let cl = card.querySelector<HTMLElement>(':scope > .lcv-m'); if (!cl) { cl = document.createElement('div'); cl.className = 'lcv-m' + (anim ? ' is-anim' : ''); card.prepend(cl) }
      const fl = el.querySelector<HTMLElement>('.lcv-m')!, c = card.getBoundingClientRect(), f = el.getBoundingClientRect(), H = f.bottom - c.top, W = c.width
      const [a, b, d, e] = cols
      const bg = `radial-gradient(38% 55% at 12% 18%, ${a}, transparent 70%), radial-gradient(34% 60% at 88% 12%, ${b}, transparent 70%), radial-gradient(42% 50% at 70% 88%, ${d}, transparent 70%), radial-gradient(30% 45% at 28% 82%, ${e}, transparent 70%)`
      for (const [x, dy] of [[cl, 0], [fl, f.top - c.top]] as const) Object.entries({ '--mesh': bg, '--mw': W + 'px', '--mh': H + 'px', '--my': -dy + 'px', '--grain': GRAIN }).forEach(([k, v]) => x.style.setProperty(k, v)) }
    const img = new Image(); img.onload = () => { cols = palette(img); fit() }; img.onerror = () => { cols = palette(img); fit() }; if (pic) img.src = pic; else { cols = palette(img); }
    fit(); const t = setTimeout(fit, 500); addEventListener('resize', fit); return () => { clearTimeout(t); removeEventListener('resize', fit) }
  }, [pic, anim])
  return (
    <section className="lcv-c lcv-mf" ref={ref}>
      <span className={'lcv-m' + (anim ? ' is-anim' : '')} />
      <span className="lcv-e__ic lcv-e__svg" aria-hidden>{ICON.i5}</span>
      <span className="lcv-c__t lcv-s lcv-s--1 lcv-s--sm lcv-s--brand" ref={tref}>{marks(txt)}</span>
    </section>)
}

function Rings({ r }: { r: [string, number, string][] }) {
  const [on, setOn] = useState(false)
  useEffect(() => { const t = setTimeout(() => setOn(true), 200); return () => clearTimeout(t) }, [])
  const S = 132, C = S / 2
  return (
    <span className="lcv-ring__svg">
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`}>
        {r.map(([, pct], i) => { const rad = 56 - i * 18, L = 2 * Math.PI * rad
          return <g key={i}><circle cx={C} cy={C} r={rad} className={'lcv-ring__tr is-' + i} /><circle cx={C} cy={C} r={rad} className={'lcv-ring__v is-' + i} style={{ strokeDasharray: L, strokeDashoffset: on ? L * (1 - pct / 100) : L, transitionDelay: i * 150 + 'ms' }} transform={`rotate(-90 ${C} ${C})`} /></g> })}
      </svg>
      <b className="num">{r[0][2]}</b>
    </span>)
}

function Foil({ n, nk, txt, head, pic }: { n: string; nk: string; txt: string; head: ReactNode; pic?: string }) {
  const ref = useRef<HTMLElement>(null)
  const move = (e: PointerEvent<HTMLElement>) => { const el = ref.current; if (!el) return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%'); el.style.setProperty('--rx', (0.5 - y) * 6 + 'deg'); el.style.setProperty('--ry', (x - 0.5) * 8 + 'deg') }
  const leave = () => { const el = ref.current; if (!el) return; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') }
  return (
    <div className="lcv-foil-w">
      <section className="lcv-foil" ref={ref} onPointerMove={move} onPointerLeave={leave} style={{ '--mx': '30%', '--my': '20%' } as CSSProperties}>
        {pic && <span className="lcv-foil__pic"><img src={pic} alt="" /></span>}
        <span className="lcv-foil__b">{head}<span className="lcv-foil__t">{txt}</span></span>
        <span className="lcv-foil__n"><b className="num">{n}</b><small>{nk}</small></span>
        <i className="lcv-foil__holo" aria-hidden />
      </section>
    </div>)
}

export function PageCover(p: PageCoverProps) {
  return <><Cover {...p} />{p.tiles && <Numbers tiles={p.tiles} />}<Fact pic={p.pic} /></>
}

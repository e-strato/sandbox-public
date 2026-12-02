/* Оболочка v6–v8 лабы «(A) Отступы внутри блоков» (170-3): два кадра одной страницы движка — «До» (как сейчас) и «После» (поля подогнаны _pads.js __padsFix),
   кадры лежат друг на друге, прокрутка общая. <body data-way="…">:
   swipe — шторка: слева «До», справа «После», палку между ними тянуть мышью;
   blue  — фон страницы ярко-синий (блоки видны силуэтом), «До / После» — в настройках;
   data-blue="1" — синий фон и в шторке (v9); data-radius="1" — в «После» ещё и скругления по уровням (v10); data-radius="2" — только виджеты и карточки, кнопки и сегменты как есть (v11);
   only  — только «После», чистая страница (v12); data-surface="1" — фон и обводка блоков, «Форма» по центру (v13); data-crumbs="1" — крошки вплотную под шапкой сайта, липнут и бледнеют (v14); data-def top:"1" — клик по текущей крошке — вверх (v15); col:"1" — общая линия прилипания под крошками: обложка, правая колонка, таблицы (v16); data-fade="1" — полоса под прилипшей обложкой градиентом (v17); ease — мягкий спад кривой (v18); sbg — прилипла — фон светлее (v19); wide — и шире на 4 (v20); how: sync — вместе со сжатием (v21), after — после сжатия (v22);
   blink — кадры сменяются сами каждые 1–2 с, что сдвинулось — «прыгает».
   Настройки примера: страница, вид, поле больших и маленьких блоков (16 / 14 / 12 / 10), закрашивать ли поля. Шапка виджета — 48. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, WAY = b.dataset.way || 'swipe', BLUEBG = WAY === 'blue' || b.dataset.blue === '1', RAD = b.dataset.radius === '1', RAD2 = b.dataset.radius === '2', SURF = b.dataset.surface === '1', CRUMBS = b.dataset.crumbs === '1', FADE = b.dataset.fade === '1', SRC = b.dataset.pages || '../ui-pages/'
  const PAGES = [['schedule-engine', 'Матчи (расписание)'], ['match-engine?state=pre0', 'Матч · до начала'], ['match-engine?state=draft', 'Матч · драфт'], ['match-engine?state=live', 'Матч · идёт'], ['match-engine?state=post', 'Матч · завершён'],
    ['tournaments-engine', 'Турниры'], ['tournament-engine', 'Турнир'], ['teams-list-engine', 'Команды'], ['team-engine', 'Команда'], ['players-list-engine', 'Игроки'], ['player-engine', 'Игрок · про'], ['player-engine?who=pub', 'Игрок · паб'],
    ['heroes-list-engine', 'Герои'], ['hero-engine', 'Герой'], ['profile-engine', 'Профиль']]
  const S = { page: 'match-engine?state=pre0', view: 'desk', big: '16', small: '12', marks: '0', mode: 'after', blink: '1000', rad: '4-10-16', rw: '16', rc: 'now', bg: '#0f0f0f', line: '0', cr: '0.7', top: '0', col: '0', fade: '12', ease: '0', wide: '0', sbg: '0', how: 'toggle' }
  Object.assign(S, JSON.parse(b.dataset.def || '{}'))   // свои значения по умолчанию у версии (v11: data-def)
  const BLUE = '#0050ff'

  b.style.cssText = 'margin:0;background:#171717;overflow:hidden;font:600 12px/1 -apple-system,system-ui,sans-serif'
  const stack = document.createElement('div'); stack.style.cssText = 'position:relative;margin:0 auto;height:100vh;overflow:hidden'
  const mk = (t) => { const f = document.createElement('iframe'); f.title = t; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#000'; stack.append(f); return f }
  const A = mk('До'), B = mk('После')
  const badge = (txt, css) => { const s = document.createElement('span'); s.textContent = txt; s.style.cssText = 'position:absolute;bottom:12px;z-index:5;padding:6px 10px;border-radius:8px;background:rgba(0,0,0,.75);color:#fff;pointer-events:none;' + css; stack.append(s); return s }
  b.append(stack)

  // шторка: палка с ручкой; правее палки — «После» (B обрезан слева)
  let x = 0.5, bar, bA, bB
  if (WAY === 'swipe') {
    bA = badge('До', 'left:12px'); bB = badge('После', 'right:12px')
    bar = document.createElement('div'); bar.style.cssText = 'position:absolute;top:0;bottom:0;z-index:6;width:24px;margin-left:-12px;cursor:ew-resize;touch-action:none'
    bar.innerHTML = '<i style="position:absolute;left:11px;top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.5)"></i><b style="position:absolute;left:0;top:50%;width:24px;height:40px;margin-top:-20px;border-radius:12px;background:#fff;color:#000;display:grid;place-items:center;font-size:11px;box-shadow:0 2px 8px rgba(0,0,0,.5)">⇆</b>'
    stack.append(bar)
    const shield = document.createElement('div'); shield.style.cssText = 'position:absolute;inset:0;z-index:7;cursor:ew-resize;display:none'; stack.append(shield)
    const move = (e) => { const r = stack.getBoundingClientRect(); x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); place() }
    bar.addEventListener('pointerdown', (e) => { shield.style.display = 'block'; shield.setPointerCapture(e.pointerId); move(e) })
    shield.addEventListener('pointermove', move); shield.addEventListener('pointerup', () => { shield.style.display = 'none' })
  }
  const place = () => { if (WAY !== 'swipe') return; const w = stack.clientWidth * x; bar.style.left = w + 'px'; B.style.clipPath = `inset(0 0 0 ${w}px)` }

  // мигание и «До / После»: B сверху, показываем или прячем
  let tick, on = true, bMode
  if (WAY !== 'swipe' && WAY !== 'only') bMode = badge('', 'left:12px;font-size:14px')
  if (WAY === 'only') A.style.display = 'none'   // v12: только «После» — без шторки и подписей, для комментариев в Лабе 2
  const show = (after) => { on = after; B.style.visibility = after ? '' : 'hidden'; if (bMode) bMode.textContent = after ? 'После' : 'До' }
  const runBlink = () => { clearInterval(tick); if (WAY === 'blink') { if (+S.blink) tick = setInterval(() => show(!on), +S.blink); else show(S.mode === 'after') } else if (WAY === 'blue') show(S.mode === 'after') }

  // общая прокрутка
  let lock = false, keep = 0
  const sync = (from, to) => { try { from.contentWindow.addEventListener('scroll', () => { if (lock) return; lock = true; try { to.contentWindow.scrollTo(0, from.contentWindow.scrollY) } catch {} requestAnimationFrame(() => { lock = false }) }) } catch {} }

  // синий фон: всё, что красится фоном страницы (body, страница, полосы под шапкой), — синим; плашки со скруглением (подсказки, ярлыки) не трогаем
  const blue = (d) => { const pg = getComputedStyle(d.body).backgroundColor; d.documentElement.style.background = BLUE; d.documentElement.style.setProperty('--w-page', BLUE)   // v23: и всё, что красится цветом страницы токеном (крошки, полоса под шапкой)
    for (const e of [d.body, ...d.body.querySelectorAll('*')]) { const c = getComputedStyle(e); if (c.backgroundColor === pg && (e === d.body || (parseFloat(c.borderRadius) < 6 && e.getBoundingClientRect().width > 200))) e.style.backgroundColor = BLUE } }

  // v13 (пачка 01.12-1): фон блоков светлее страницы — блок видно; по желанию тонкая обводка. «Форма» на плитке обложки — по центру строки с цифрами, кружками.
  const surface = (d, w) => { const st = d.createElement('style')
    st.textContent = `.eng-surface { --eng-surface: ${S.bg} !important }
      .mcv-tile b { min-height: 1.1em }   /* строка «Формы» той же высоты, что строка с цифрами у соседних плиток (24 px × 1.1) */
      .mcv-tile b > span:has(.mcv-form) { display: flex; align-items: center; align-self: stretch }
      .mcv-form i { border-radius: 50% !important }`; d.head.append(st)
    for (const p of w.__pads()) { if (p.el.matches('.pcv-card, .tsl-cv, .tcv')) continue; p.el.style.background = S.bg; p.el.style.boxShadow = S.line === '1' ? 'inset 0 0 0 1px rgba(255,255,255,.08)' : '' } }
  // v14 (дирижёр 01.12): крошки вплотную под шапкой сайта и всегда на месте — при прокрутке не прячутся, а бледнеют (S.cr); под ними с тем же отступом липнет шапка-обложка, отступ не меняется
  const crumbs = (d, w) => { const c = d.querySelector('.ph2-crumbs'); if (!c) return
    const H = parseFloat(getComputedStyle(d.documentElement).getPropertyValue('--site-head-h')) || 52, cv = d.querySelector('section.pcv')
    const gap = cv ? Math.max(0, cv.getBoundingClientRect().top - c.getBoundingClientRect().bottom) : 4, ch = c.getBoundingClientRect().height
    const shift = c.getBoundingClientRect().top + w.scrollY - H   // сколько было между шапкой сайта и крошками
    const wrap = c.parentElement.classList.contains('ph2-wrap') ? c.parentElement : null
    const st = d.createElement('style'); st.textContent = `
      .ph2-crumbs { position: sticky !important; top: ${H}px !important; z-index: 1001; background: var(--w-page); box-shadow: 0 ${gap}px 0 var(--w-page); pointer-events: auto !important; transition: opacity .2s; }   /* тенью цвета страницы закрыт и зазор до обложки — под ним не просвечивает прокрутка */
      .ph2-wrap { top: ${H}px !important } .ph2-wrap > .ph2-crumbs { position: relative !important; top: auto !important }
      ${S.col === '1' ? '' : `section.pcv { top: ${H + ch + gap}px !important }`}`; d.head.append(st)
    // v16: линия прилипания одна для всех — низ шапки сайта + крошки + 4 (--site-head-h, по ней липнут обложка, правая колонка, фильтры, шапки таблиц); у самой шапки сайта высота своя
    if (S.col === '1') d.documentElement.style.setProperty('--site-head-h', H + ch + gap + 1 + 'px', 'important')
    const first = wrap || c; first.style.marginTop = (parseFloat(getComputedStyle(first).marginTop) || 0) - shift + 'px'
    // v16: правая колонка — вверх на столько же, верх первого виджета вровень с обложкой и до прокрутки
    if (S.col === '1') for (const a of d.querySelectorAll('aside.mpage__side, aside.etpage__r')) { a.style.marginTop = (parseFloat(getComputedStyle(a).marginTop) || 0) - shift + 'px'
      // правая колонка не короче окна: от линии прилипания до низа окна − 16 (как главная колонка на карте); последний виджет добирает высоту — не поджимается при смене вкладки
      let fw = a.firstElementChild; while (fw && getComputedStyle(fw).display === 'contents') fw = fw.firstElementChild
      const off = fw ? fw.getBoundingClientRect().top - a.getBoundingClientRect().top : 0   // свой отступ колонки до первого виджета
      a.style.minHeight = `calc(100vh - ${H + ch + gap}px - 16px + ${off}px)`; const last = [...a.querySelectorAll(':scope > *, :scope > .mpage34-keep > *')].filter((e) => getComputedStyle(e).display !== 'contents').pop(); if (last) last.style.flexGrow = '1' }
    // высоту вкладки карты («до низа окна») страница считает по своему положению — после сдвига крошек пересчитать
    w.dispatchEvent(new Event('resize'))
    // липкие шапки таблиц — ниже на высоту крошек
    if (S.col !== '1') for (const e of d.querySelectorAll('thead')) { const t = parseFloat(getComputedStyle(e).top); if (getComputedStyle(e).position === 'sticky' && t) e.style.top = t + ch + gap + 1 + 'px' }
    c.style.setProperty('opacity', '1', 'important')   // фон крошек всегда плотный — под ними не просвечивает страница; бледнеет только текст
    const upd = () => [...c.children].forEach((k) => { k.style.transition = 'opacity .2s'; k.style.opacity = w.scrollY > 0 ? S.cr : '1' }); w.addEventListener('scroll', upd, { passive: true }); upd()
    // v15: текущая (последняя, без ссылки) — по клику страница плавно вверх
    if (S.top === '1') { const cur = c.lastElementChild; if (cur) { cur.style.cursor = 'pointer'; cur.title = 'Наверх'; cur.addEventListener('click', () => w.scrollTo({ top: 0, behavior: 'smooth' })) } } }
  // v17 (дирижёр 01.12): полоса под прилипшей обложкой — не сплошная, а градиентом: у края обложки цвет страницы, вниз — до прозрачного (S.fade — длина спада)
  const fade = (d) => { const st = d.createElement('style');
    // v18: «мягкий» спад — не две точки, а кривая (scrim-градиент: прозрачность по ease-out, 13 точек) — без резкой границы у конца
    const EASE = [[0, 1], [.19, .738], [.34, .541], [.47, .382], [.565, .278], [.65, .194], [.73, .126], [.802, .075], [.861, .042], [.91, .021], [.952, .008], [.982, .002], [1, 0]]
    const stops = S.ease === '1' ? EASE.map(([p, a]) => `color-mix(in srgb, var(--w-page) ${(a * 100).toFixed(1)}%, transparent) calc(100% - ${S.fade}px + ${(p * +S.fade).toFixed(2)}px)`).join(', ') : `transparent`
    const bg = S.ease === '1' ? `linear-gradient(to bottom, var(--w-page) calc(100% - ${S.fade}px), ${stops})` : `linear-gradient(to bottom, var(--w-page) calc(100% - ${S.fade}px), transparent)`
    // v19–v20: прилипла — фон обложки светлее (S.sbg), плавно, без пружины (ease, 0,25 с); вверху — фон блоков
    const tone = S.sbg !== '0' ? `
      .pcv .pcv-card { transition: background-color .25s ease, margin .25s ease, border-width .25s ease !important }
      .pcv:not(.is-stuck) .pcv-card { background: ${S.bg} !important }
      .pcv.is-stuck .pcv-card { background: ${S.sbg} !important }` : ''
    const wide = S.wide === '1' ? `
      .pcv .pcv-card { transition: margin .25s ease, border-width .25s ease, background-color .25s ease }
      .pcv.is-stuck .pcv-card { margin-inline: -4px; border-inline: 4px solid transparent; background-clip: border-box }
      .pcv.is-stuck::before { left: -4px !important; right: -4px !important }` : ''
    let css = `${tone} ${wide}`
    // v21: ширина и цвет — вместе с высотой, по прокрутке (--p от 0 до 1, как сжатие), без своего перехода
    if (S.how === 'sync') css = `
      .pcv .pcv-card { transition: none !important; background: color-mix(in srgb, ${S.sbg} calc(var(--p) * 100%), ${S.bg}) !important }
      ${S.wide === '1' ? `.pcv .pcv-card { margin-inline: calc(var(--p) * -4px); border-inline: calc(var(--p) * 4px) solid transparent; background-clip: border-box }
      .pcv.is-stuck::before { left: calc(var(--p) * -4px) !important; right: calc(var(--p) * -4px) !important }` : ''}`
    // v22: сначала сжимается, а когда стала маленькой (--p = 1, класс is-full) — за 0,25 с шире и светлее
    if (S.how === 'after') css = (tone + wide).replaceAll('.pcv.is-stuck .pcv-card', '.pcv.is-full .pcv-card').replaceAll('.pcv:not(.is-stuck) .pcv-card', '.pcv:not(.is-full) .pcv-card').replaceAll('.pcv.is-stuck::before { left', '.pcv.is-full::before { left')
    st.textContent = `@media (min-width: 800px) { .pcv.is-stuck::before { height: calc(100% + ${S.fade}px) !important; background: ${bg} !important } ${css} }`; d.head.append(st)
    if (S.how === 'after') { const w = d.defaultView, upd = () => d.querySelectorAll('section.pcv').forEach((v) => v.classList.toggle('is-full', parseFloat(getComputedStyle(v).getPropertyValue('--p')) >= 0.999)); w.addEventListener('scroll', upd, { passive: true }); upd() } }
  let ready = 0; const NEED = WAY === 'only' ? 1 : 2   // v12+: «До» не грузим — скрытый кадр сыпал ошибки холстов
  const prep = (f, after) => f.addEventListener('load', () => { try { const d = f.contentDocument, w = f.contentWindow
    const s = d.createElement('script'); s.src = HERE + '_pads.js'; s.onerror = () => { if (++ready === NEED) stack.style.visibility = '' }   // страница не собралась / нет скрипта — всё равно показываем
    s.onload = () => setTimeout(() => { try { const F = { big: +S.big, small: +S.small, hd: 48 }
      if (SURF) surface(d, w)   // до подгонки полей: подгонка мерит уже новую «Форму»
      if (after) { w.__padsFix(F); w.__padsFix(F); w.__padsFix(F) }   // три прохода: после сдвига блока поля карточек и дробные пиксели доводятся
      if (SURF) { const T = [...d.querySelectorAll('.mcv-tile')]   // плитки обложки — одни поля на все: подгонка мерила «Форму» по точкам и сдвигала её строку ниже соседних
        if (T.length > 1) for (const t of T.slice(1)) { t.style.padding = getComputedStyle(T[0]).padding; t.querySelectorAll(':scope > *').forEach((k) => { k.style.marginTop = ''; k.style.marginBottom = '' }) } }
      if (after && RAD2) w.__padsRadius({ ctl: null, card: S.rc === 'now' ? null : +S.rc, widget: +S.rw })
      if (after && RAD && S.rad !== 'now') { const [c, k, g] = S.rad.split('-').map(Number); w.__padsRadius({ ctl: c, card: k, widget: g }) }
      if (CRUMBS) crumbs(d, w)
      if (FADE && S.fade !== '0') fade(d)
      if (S.marks === '1') w.__padsZones(F, after)
      if (BLUEBG) { blue(d); setTimeout(() => blue(d), 1200) }
      w.scrollTo(0, keep) } catch (e) { console.warn('лаба block-pads:', e) }   // ошибка подгонки (страницу пересобирают и т. п.) — кадр не остаётся скрытым
      if (++ready === NEED) { stack.style.visibility = ''; if (NEED === 2) { sync(A, B); sync(B, A) } } }, 700); d.body.append(s) } catch (e) { console.warn(e); if (++ready === NEED) stack.style.visibility = '' } })
  prep(A, false); prep(B, true)

  const apply = (resetScroll) => { try { keep = resetScroll ? 0 : (WAY === 'only' ? B : A).contentWindow?.scrollY || 0 } catch { keep = 0 }
    ready = 0; stack.style.visibility = 'hidden'; stack.style.width = S.view === 'phone' ? '390px' : '100%'
    const [p, q] = S.page.split('?'), u = new URL(SRC + p + '.html' + (q ? '?' + q : ''), HERE).href
    for (const f of NEED === 2 ? [A, B] : [B]) { if (f.getAttribute('src') !== u) f.src = u; else f.contentWindow?.location.reload() }
    requestAnimationFrame(place); runBlink() }
  addEventListener('resize', place)

  const opt = (a) => a.map(([v, label]) => ({ v, label }))
  const PX = opt([['16', '16'], ['14', '14'], ['12', '12'], ['10', '10']])
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'page', name: 'Страница', value: S.page, options: opt(PAGES) },
      { key: 'view', name: 'Вид', value: S.view, options: opt([['desk', 'Компьютер 1440'], ['phone', 'Телефон 390']]) },
      { key: 'big', name: 'Поле больших блоков', value: S.big, options: PX },
      { key: 'small', name: 'Поле маленьких блоков', value: S.small, options: PX },
      ...(WAY === 'blue' ? [{ key: 'mode', name: 'До / После', value: S.mode, options: opt([['before', 'До'], ['after', 'После']]) }] : []),
      ...(WAY === 'blink' ? [{ key: 'blink', name: 'Смена', value: S.blink, options: opt([['1000', 'Каждую 1 с'], ['2000', 'Каждые 2 с'], ['0', 'Стоп']]) },
        ...(S.blink === '0' ? [{ key: 'mode', name: 'Стоп на', value: S.mode, options: opt([['before', 'До'], ['after', 'После']]) }] : [])] : []),
      ...(RAD ? [{ key: 'rad', name: 'Скругление: элементы · карточки · виджеты', value: S.rad, options: opt([['now', 'Как сейчас'], ['4-8-12', '4 · 8 · 12'], ['4-10-16', '4 · 10 · 16'], ['4-12-20', '4 · 12 · 20'], ['4-16-28', '4 · 16 · 28 — строго + поле 12']]) }] : []),
      ...(RAD2 ? [{ key: 'rw', name: 'Скругление виджетов', value: S.rw, options: opt([['12', '12'], ['16', '16'], ['20', '20'], ['24', '24']]) },
        { key: 'rc', name: 'Скругление карточек внутри', value: S.rc, options: opt([['now', 'Как сейчас'], ['8', '8'], ['10', '10'], ['12', '12']]) }] : []),
      ...(SURF ? [{ key: 'bg', name: 'Фон блоков', value: S.bg, options: opt([['#09090b', '#09090B — сейчас (токены Claude-C)'], ['#0f0f0f', '#0F0F0F — было до 01.12'], ['#141416', '#141416'], ['#18181b', '#18181B'], ['#1c1c1f', '#1C1C1F']]) },
        { key: 'line', name: 'Обводка блоков', value: S.line, options: opt([['0', 'Нет'], ['1', '1 px, белый 8%']]) }] : []),
      ...(CRUMBS ? [{ key: 'cr', name: 'Крошки при прокрутке', value: S.cr, options: opt([['0.7', '70%'], ['0.5', '50%'], ['0.4', '40%'], ['0.3', '30%'], ['1', 'Как есть']]) }] : []),
      ...(FADE ? [{ key: 'fade', name: 'Полоса под шапкой', value: S.fade, options: opt([['0', 'Сплошная, как сейчас'], ['12', 'Градиент 12'], ['16', 'Градиент 16'], ['24', 'Градиент 24']]) },
        { key: 'ease', name: 'Спад', value: S.ease, options: opt([['1', 'Мягкий (кривая)'], ['0', 'Прямой (2 точки)']]) },
        { key: 'sbg', name: 'Цвет прилипшей шапки', value: S.sbg, options: opt([['0', 'Как сейчас (почти не меняется)'], ['#1c1c1f', '#1C1C1F'], ['#202023', '#202023'], ['#26262a', '#26262A']]) },
        { key: 'how', name: 'Когда шире и светлее', value: S.how, options: opt([['toggle', 'Сразу при прилипании, 0,25 с'], ['sync', 'Вместе со сжатием, по прокрутке'], ['after', 'После сжатия, 0,25 с']]) },
        { key: 'wide', name: 'Прилипшая шапка', value: S.wide, options: opt([['0', 'Вровень с колонкой'], ['1', 'Шире на 4 с каждой стороны']]) }] : []),
      { key: 'marks', name: 'Поля', value: S.marks, options: opt([['0', 'Не закрашивать'], ['1', 'Закрашивать']]) }],
    set(k, v) { S[k] = v; if (k === 'mode' || k === 'blink') return runBlink(); apply(k === 'page') }, toggles: () => [], toggle() {}, caption: () => '' }
  apply(true)
})()

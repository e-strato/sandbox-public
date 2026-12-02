/* Оболочка лабы «(A) Отступы внутри блоков» (170-3): страницы движка из продукта (lab/ui-pages) во фрейме, поверх — поля блоков (_pads.js):
   у каждого блока ↑ ← → ↓ — от края до содержимого; зелёным — 16 (±1), красным — иначе (↑ не проверяем: у виджетов там шапка). <body data-pages="папка сборки страниц">. Оси: «Страница» (все страницы движка, матч — по состояниям), «Вид» — компьютер 1440 / телефон 390. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  const PAGES = [['schedule-engine', 'Матчи (расписание)'], ['match-engine?state=pre0', 'Матч · до начала'], ['match-engine?state=draft', 'Матч · драфт'], ['match-engine?state=live', 'Матч · идёт'], ['match-engine?state=post', 'Матч · завершён'],
    ['tournaments-engine', 'Турниры'], ['tournament-engine', 'Турнир'], ['teams-list-engine', 'Команды'], ['team-engine', 'Команда'], ['players-list-engine', 'Игроки'], ['player-engine', 'Игрок · про'], ['player-engine?who=pub', 'Игрок · паб'],
    ['heroes-list-engine', 'Герои'], ['hero-engine', 'Герой'], ['profile-engine', 'Профиль']]
  const BAD = !!b.dataset.bad   // v24: продукт как есть, закрашено только то, что не по правилу (поле ≠ 12)
  const ASIS = !!b.dataset.asis   // v24: только как есть, без «До / После»
  let view = 'desk', page = PAGES[0][0], mode = ASIS ? 'before' : 'after', keep = 0
  const CSS = b.dataset.css || ''   // v26: точечные правки поверх подгонки (только «После»)
  const SRC = b.dataset.pages || '../ui-pages/', G = b.dataset.gap
  f.addEventListener('load', () => { try { const d = f.contentDocument, w = f.contentWindow
    if (G) { const st = d.createElement('style'); st.textContent = `:root { --layout-widget-gap: ${G}px; --layout-col-gap: ${G}px }`; d.head.append(st); w.__pgOK = +G }
    // «До / После»: страница скрыта, пока поля не подогнаны и не закрашены — ничего не меняется на глазах; прокрутка сохраняется
    const s = d.createElement('script'); s.src = HERE + '_pads.js'; s.onload = () => setTimeout(() => { w.__padsOkB = b.dataset.okb || ''; w.__padsOkT = b.dataset.okt || '' /* v27: низ этих блоков задан намеренно — не красим */; const F = b.dataset.fix && JSON.parse(b.dataset.fix)
      if (F) { if (mode === 'after') { w.__padsFix(F); w.__padsFix(F); w.__padsFix(F); w.__padsFix(F); if (CSS) { const c = d.createElement('style'); c.textContent = CSS; d.head.append(c) } } w.__padsZones(F, mode === 'after', BAD) } else w.__padsMark({ l: 16, r: 16, b: 16 })
      w.scrollTo(0, keep); f.style.visibility = '' }, 700); d.body.append(s) } catch (e) { console.warn(e); f.style.visibility = '' } })
  const apply = () => { if (keep !== -1) { try { keep = f.contentWindow?.scrollY || 0 } catch { keep = 0 } } else keep = 0; f.style.visibility = 'hidden'; f.style.width = view === 'phone' ? '390px' : '100%'; const [p, q] = page.split('?'); const s = new URL(SRC + p + '.html' + (q ? '?' + q : ''), HERE).href; if (f.getAttribute('src') !== s) f.src = s; else f.contentWindow?.location.reload() }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'page', name: 'Страница', value: page, options: PAGES.map(([v, label]) => ({ v, label })) },
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] },
      ...(b.dataset.fix && !ASIS ? [{ key: 'mode', name: 'До / После', value: mode, options: [{ v: 'before', label: 'До' }, { v: 'after', label: 'После' }] }] : [])],
    set(k, x) { if (k === 'view') view = x; if (k === 'page') { page = x; keep = -1 } if (k === 'mode') mode = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

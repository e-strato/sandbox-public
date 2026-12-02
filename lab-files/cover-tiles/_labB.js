/* Лаба «(B) Обложки без плиток» v17+ (Claude-B, 02.12): своя сборка _vN/page.html — настоящие страницы движка, обложка без плиток, цифры виджетом справа, факт блоком.
   <body data-src="_v17/page.html?f=card">; оси «Страница» (турнир, команда, игрок про / паб, герой) и «Вид» (компьютер 1440 / телефон 390). */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  const PAGES = [['tournament', 'Турнир'], ['team', 'Команда'], ['player', 'Игрок · про'], ['pub', 'Игрок · паб'], ['hero', 'Герой']]
  let page = b.dataset.page || 'tournament', view = 'desk'   // data-page — одна страница (v23+: «давай для одной страницы»), ось «Страница» скрыта
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const u = new URL(b.dataset.src, HERE); u.searchParams.set('p', page); if (f.getAttribute('src') !== u.href) f.src = u.href }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [...(b.dataset.page ? [] : [{ key: 'page', name: 'Страница', value: page, options: PAGES.map(([v, label]) => ({ v, label })) }]),
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'page') page = x; if (k === 'view') view = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

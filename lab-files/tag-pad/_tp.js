/* Оболочка лабы «(C) Тег: отступ справа» (дирижёр 01.12): готовая страница турнира (lab/ui-pages) во фрейме, прокручена к «Участникам».
   <body data-tp="6|r">: подложить _tp.css с вариантом отступа. Нет data-tp — как сейчас.
   Оси: «Плашка» — только при наведении / у всех тегов сразу (чтобы сравнить края без мыши), «Вид» — компьютер 1440 / телефон 390. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  let view = 'desk', bg = 'all'
  const sync = () => { const d = f.contentDocument; if (d && d.documentElement) d.documentElement.dataset.tpbg = bg }
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const s = new URL('../ui-pages/tournament-engine.html?tour=ti', HERE).href; if (f.getAttribute('src') !== s) f.src = s; sync() }
  f.addEventListener('load', () => {
    const d = f.contentDocument; if (!d) return
    if (b.dataset.tp) d.documentElement.dataset.tp = b.dataset.tp
    const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = HERE + '_tp.css'; d.head.append(l); sync()
    const go = (n = 0) => { const r = d.querySelector('.rost'); if (r) r.scrollIntoView({ block: 'start' }); else if (n < 40) setTimeout(() => go(n + 1), 150) }
    go()
  })
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [
      { key: 'bg', name: 'Плашка', value: bg, options: [{ v: 'all', label: 'У всех тегов сразу' }, { v: 'hover', label: 'Только при наведении (как в продукте)' }] },
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'view') view = x; if (k === 'bg') bg = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

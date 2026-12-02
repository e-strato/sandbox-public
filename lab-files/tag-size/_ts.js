/* Оболочка лабы «(C) Участники: размер тега игрока» (дирижёр 01.12): готовая страница турнира (lab/ui-pages) во фрейме, прокручена к «Участникам».
   <body data-ts="l|s">: подложить _ts.css — тег игрока в «Участниках» штатным размером L или S, без подмен «Участников» (фото 24, отступ справа 6). Нет data-ts — как сейчас.
   Оси: «Вид» — компьютер 1440 / телефон 390. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  let view = 'desk'
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const s = new URL('../ui-pages/tournament-engine.html?tour=ti', HERE).href; if (f.getAttribute('src') !== s) f.src = s }
  f.addEventListener('load', () => {
    const d = f.contentDocument; if (!d) return
    if (b.dataset.ts) { d.documentElement.dataset.ts = b.dataset.ts; const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = HERE + '_ts.css'; d.head.append(l) }
    const go = (n = 0) => { const r = d.querySelector('.rost'); if (r) r.scrollIntoView({ block: 'start' }); else if (n < 40) setTimeout(() => go(n + 1), 150) }
    go()
  })
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'view') view = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

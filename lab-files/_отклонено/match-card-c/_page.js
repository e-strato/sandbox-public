/* Оболочка лабы «(C) Карточка матча — состояния» (195-1): собранная страница (_vN/page.html) во фрейме. <body data-build="_vN">.
   Оси: «Игра» — Dota 2 / CS2 / LoL (все состояния по порядку) / Вперемешку (лента дня), «Вид» — компьютер 1440 / телефон 390. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  let view = 'desk', g = 'dota'
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const s = HERE + `${b.dataset.build || '_v1'}/page.html?g=${g}`; if (f.getAttribute('src') !== s) f.src = s }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [
      { key: 'g', name: 'Игра', value: g, options: [{ v: 'dota', label: 'Dota 2' }, { v: 'cs', label: 'CS2' }, { v: 'lol', label: 'LoL' }, { v: 'mix', label: 'Вперемешку' }] },
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'view') view = x; if (k === 'g') g = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

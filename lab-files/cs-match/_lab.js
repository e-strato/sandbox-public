/* Оболочка лабы «(B) Матч CS2: раунды вместо золота» (186-19): страница во фрейме, <body data-src="_v1/page.html?v=N">. Ось «Вид» — компьютер 1440 / телефон 390. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  let view = 'desk'
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const s = new URL(b.dataset.src, HERE).href; if (f.getAttribute('src') !== s) f.src = s }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'view') { view = x; apply() } }, toggles: () => [], toggle() {} }
  apply()
})()

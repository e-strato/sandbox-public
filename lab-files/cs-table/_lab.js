/* Оболочка лабы «(B) Матч CS2: таблица карты» (186-19, разбор вынесен из cs-match 02.12): страница во фрейме, <body data-src="_v1/page.html?v=N">. Ось «Вид» — компьютер 1440 / телефон 390. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  let view = 'desk'
  // v15+: своя ось варианта — <body data-axis='{"key","name","options":[{v,label}]}'>, значение уходит в адрес страницы (?key=v)
  const ax = b.dataset.axis ? JSON.parse(b.dataset.axis) : null; let axv = ax ? ax.options[0].v : null
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const u = new URL(b.dataset.src, HERE); if (ax) u.searchParams.set(ax.key, axv); const s = u.href; if (f.getAttribute('src') !== s) f.src = s }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }, ...(ax ? [{ key: ax.key, name: ax.name, value: axv, options: ax.options }] : [])],
    set(k, x) { if (k === 'view') { view = x; apply() } else if (ax && k === ax.key) { axv = x; apply() } }, toggles: () => [], toggle() {} }
  apply()
})()

/* Оболочка лабы «(C) Большая работа над экраном матча» (136-15): собранная страница (_v1/page.html, у v9 — data-build="_v9") во фрейме. <body data-adv="bar|cols|diff|table">.
   Оси: «Матч» — идёт / прошёл, «Вид» — компьютер 1440 / телефон 390. Страница открыта на карте (вкладка с минутой). */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  let view = 'desk', state = 'live', pg = 'match'   // v32: «Страница» — матч / турниры (сайдбар один — SidePanel)
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const s = pg === 'tours' ? HERE + `${b.dataset.build}/tours.html` : HERE + `${b.dataset.build || '_v1'}/page.html?adv=${b.dataset.adv}&state=${state}&ava=${b.dataset.ava || ''}&rz=${b.dataset.rz || ''}&rzbg=${b.dataset.rzbg || ''}&rzln=${b.dataset.rzln || ''}&map=2`; if (f.getAttribute('src') !== s) f.src = s }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [
      ...(b.dataset.tours ? [{ key: 'pg', name: 'Страница', value: pg, options: [{ v: 'match', label: 'Матч' }, { v: 'tours', label: 'Турниры' }] }] : []),
      { key: 'state', name: 'Матч', value: state, options: [...(b.dataset.build && b.dataset.build !== '_v1' ? [{ v: 'pre', label: 'До начала' }] : []), { v: 'live', label: 'Идёт' }, { v: 'post', label: 'Прошёл' }] },
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'pg') pg = x; if (k === 'view') view = x; if (k === 'state') state = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

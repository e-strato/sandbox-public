/* Лаба «(A) Матч без плиток» (дирижёр 02.12: «показать, как будет, если убрать блоки „Место на TI · Серии · Винрейт карт · Форма“ под обложкой матча — как будто не супер важная инфа»).
   Страница матча из продукта (lab/ui-pages) во фрейме; <body data-tiles="1|0"> — плитки есть / нет. Оси: «Матч» (состояние), «Вид» — компьютер 1440 / телефон 390. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, f = document.createElement('iframe'), TILES = b.dataset.tiles !== '0'
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  const STATES = [['pre0', 'До начала'], ['draft', 'Драфт'], ['live', 'Идёт'], ['post', 'Завершён']]
  let st = 'pre0', view = 'desk', keep = 0
  f.addEventListener('load', () => { try { const d = f.contentDocument
    if (!TILES) { const s = d.createElement('style'); s.textContent = '.pcv-tiles { display: none !important } section.pcv { gap: 0 !important }'; d.head.append(s) }   /* без плиток — и без отступа обложки до них (gap 0): до блока ниже — отступ раскладки 12 */
    f.contentWindow.scrollTo(0, keep) } catch (e) { console.warn(e) } f.style.visibility = '' })
  const apply = () => { try { keep = f.contentWindow?.scrollY || 0 } catch { keep = 0 } f.style.visibility = 'hidden'; f.style.width = view === 'phone' ? '390px' : '100%'
    const s = new URL('../ui-pages/match-engine.html?state=' + st, HERE).href; if (f.getAttribute('src') !== s) f.src = s; else f.contentWindow?.location.reload() }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'st', name: 'Матч', value: st, options: STATES.map(([v, label]) => ({ v, label })) },
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'st') { st = x; keep = 0 } if (k === 'view') view = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

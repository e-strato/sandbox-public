/* Оболочка лабы «(C) Матч — состояния» (195-1): собранная страница матча (_vN-dota / _vN-cs) во фрейме. <body data-build="_vN" data-idea="2|3|4"> (v2–v4 — одна сборка _v2, идея — ?idea).
   Оси: «Игра» — Dota 2 / CS2, «Состояние» — идёт (с v2) и до начала: скоро, задержка, перенос, отмена, замена на матч, новый состав на турнир, вето карт (только CS), выбор стороны.
   Только компьютер: на телефоне у страницы матча прежняя шапка (MatchPageHeader), обложки нет. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;width:100%;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  let game = 'dota', st = b.dataset.idea ? 'live' : 'delay'
  const ST = [...(b.dataset.idea ? [['live', 'Идёт']] : []), ['soon', 'Скоро'], ['delay', 'Задержка'], ['moved', 'Перенос'], ['cancel', 'Отмена'], ['standin', 'Замена на матч'], ['roster', 'Новый состав на турнир'], ['veto', 'Вето карт'], ['side', 'Выбор стороны']]
  const apply = () => { if (game === 'dota' && st === 'veto') st = 'side'; const v = b.dataset.build || '_v1', s = HERE + `${v}-${game}/page-${game}.html?game=${game}&st=${st}&idea=${b.dataset.idea || 1}`; if (f.getAttribute('src') !== s) f.src = s }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [
      { key: 'game', name: 'Игра', value: game, options: [{ v: 'dota', label: 'Dota 2' }, { v: 'cs', label: 'CS2' }] },
      { key: 'st', name: 'Состояние', value: st, options: ST.filter(([v]) => !(game === 'dota' && v === 'veto')).map(([v, label]) => ({ v, label })) }],
    set(k, x) { if (k === 'game') game = x; if (k === 'st') st = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

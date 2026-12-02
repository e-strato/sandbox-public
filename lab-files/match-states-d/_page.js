/* Оболочка лабы «(D) Матч — состояния»: страница матча во фрейме. Оси в «Настройках примера» (window.LAB): Игра · Состояние · Вид.
   <body data-look="cover | block | board | rail | badges" data-d="_d1" data-c="_c1">. Вето — только у CS; выбрал вето в Доте — показываем выбор стороны. Компьютер — по умолчанию. */
(() => {
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'   /* вне-токенов: обвязка лабы */
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)   /* вне-токенов: обвязка лабы */
  const NEW = !!b.dataset.d && b.dataset.d !== '_d1'
  const ST = [...(NEW ? [['pre', 'Обычное: до матча'], ['live', 'Обычное: идёт'], ['post', 'Обычное: завершён']] : []), ['delay', 'Задержка ~1,5 ч'], ['late', 'Время прошло, не начали'], ['moved', 'Перенос'], ['cancel', 'Отмена'], ['sub', 'Замена на матч'], ['stand', 'Замена на турнир'], ['veto', NEW ? 'Вето карт (CS) · драфт (Dota)' : 'Вето карт (CS)'], ['side', 'Выбор стороны']]
  let game = 'dota', st = NEW ? 'live' : 'delay', view = 'desk'
  const apply = () => {
    const s = !NEW && game === 'dota' && st === 'veto' ? 'side' : st
    const d = b.dataset.d || '_d1', c = b.dataset.c || '_c1'
    const src = (game === 'cs' ? c + '/cs.html?game=cs&still=1&' : d + '/page.html?') + 'st=' + s + '&look=' + b.dataset.look
    f.style.width = view === 'phone' ? '390px' : '100%'; if (f.getAttribute('src') !== src) f.src = src
  }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [
      { key: 'game', name: 'Игра', value: game, options: [{ v: 'dota', label: 'Dota 2' }, { v: 'cs', label: 'Counter-Strike 2' }] },
      { key: 'st', name: 'Состояние', value: st, options: ST.map(([v, label]) => ({ v, label })) },
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] },
    ],
    set(k, x) { if (k === 'game') game = x; if (k === 'st') st = x; if (k === 'view') view = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

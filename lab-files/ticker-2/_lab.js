/* Оболочка лабы «(B) Бегущая строка — скрыть, итог, игра» (168-1, 169-2; созвон 30.11, блоки 18 и 22).
   Готовая страница движка (lab/ui-pages, шапка сайта v5 со строкой) во фрейме; v1+ — поверх правки строки (_tk.js, _tk.css).
   <body data-tk="vN">. Оси в «Настройках примера»: Страница, Вид, «Серия завершилась» (значок / мелко), «Скрывать результаты». */
(() => {
  const HERE = new URL('.', document.currentScript.src).href
  const b = document.body, f = document.createElement('iframe'), V = b.dataset.tk
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  const PAGES = { schedule: 'schedule-engine.html', match: 'match-engine.html?state=live', tour: 'tournament-engine.html', tours: 'tournaments-engine.html', player: 'player-engine.html?who=pro', team: 'team-engine.html', profile: 'profile-engine.html' }
  const st = { page: 'schedule', view: 'desk', fin: 'icon', spoil: 'off' }
  const push = () => { const w = f.contentWindow; if (w && w.TK) w.TK.set({ fin: st.fin, spoil: st.spoil === 'on' }) }
  const apply = () => { f.style.width = st.view === 'phone' ? '390px' : '100%'; const s = new URL('../ui-pages/' + PAGES[st.page], HERE).href; if (f.getAttribute('src') !== s) f.src = s; else push() }
  f.addEventListener('load', () => {
    const d = f.contentDocument; if (!d || V === 'v0') return
    d.documentElement.dataset.tk = V
    f.contentWindow.TK_INIT = { fin: st.fin, spoil: st.spoil === 'on', games: new URL('../schedule-engine/games/', HERE).href }
    const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = HERE + '_tk.css'; d.head.append(l)
    const s = d.createElement('script'); s.src = HERE + '_tk.js'; d.head.append(s)
  })
  const axes = [
    { key: 'page', name: 'Страница', options: [['schedule', 'Расписание'], ['match', 'Матч'], ['tour', 'Турнир'], ['tours', 'Список турниров'], ['player', 'Игрок'], ['team', 'Команда'], ['profile', 'Профиль']] },
    { key: 'view', name: 'Вид', options: [['desk', 'Компьютер 1440'], ['phone', 'Телефон 390']] },
  ]
  if (V !== 'v0') axes.push(
    { key: 'fin', name: 'Серия завершилась', options: [['icon', 'Значком'], ['text', 'Мелким текстом']] },
    { key: 'spoil', name: 'Скрывать результаты', options: [['off', 'Нет'], ['on', 'Да']] })
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => axes.map((a) => ({ key: a.key, name: a.name, value: st[a.key], options: a.options.map(([v, label]) => ({ v, label })) })),
    set(k, x) { st[k] = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

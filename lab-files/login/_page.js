/* Оболочка лабы «(C) Страница логина» (193-26): страница _src/login.html во фрейме. <body data-v="led|glass|pass|waves">.
   Оси «Шаг» (вход · код приглашения · готово — по кнопкам формы тоже) и «Вид» (компьютер 1440 / телефон 390). */
(() => {
  const b = document.body, f = document.createElement('iframe')
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  const base = b.dataset.base || ''
  let view = 'desk', step = '1'
  const apply = () => { f.style.width = view === 'phone' ? '390px' : '100%'; const s = base + '_src/login.html?v=' + b.dataset.v + (b.dataset.f ? '&f=' + b.dataset.f : ''); if (f.getAttribute('src') !== s) f.src = s + '&step=' + step; else f.contentWindow?.postMessage({ setStep: step }, '*') }
  addEventListener('message', (e) => { if (e.data && e.data.loginStep) step = String(e.data.loginStep) })
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [
      { key: 'step', name: 'Шаг', value: step, options: [{ v: '1', label: 'Вход' }, { v: '2', label: (b.dataset.f || '').startsWith('std') || b.dataset.f === 'tg-waves' ? 'Регистрация: код' : 'Код приглашения' }, { v: '3', label: b.dataset.f === 'tg-waves' ? 'Регистрация: Telegram' : (b.dataset.f || '').startsWith('std') ? 'Регистрация: логин и пароль' : ['reg', 'clean'].includes(b.dataset.f || '') ? 'Логин и пароль' : 'Готово' }] },
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'view') view = x; if (k === 'step') step = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

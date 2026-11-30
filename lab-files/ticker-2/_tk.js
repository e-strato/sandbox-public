/* Лаба ticker-2, v1 — правки бегущей строки шапки сайта (MatchTicker, SiteHeader v5) поверх готовой страницы.
   168-1 (созвон 30.11, блок 18): строку можно скрыть (кнопка справа в строке) и вернуть (меню аватара); идёт медленнее — 10 с на матч вместо 6;
          в меню аватара «Скрывать результаты» — счёт в строке закрыт точками, проигравший не серый, итог не зелёный.
   169-2 (блок 22): «Серия завершилась» — значком (флажок) или мелким текстом; перед матчем — значок игры.
   ‼️ Выдумка лабы: в базе только Dota 2 — у матчей Spirit и PARIVISION из прошедших стоит CS2 (у команд составы в нескольких играх). */
(() => {
  const R = document.documentElement, I = window.TK_INIT || {}, V = R.dataset.tk
  // v1 — кнопка в строке, вернуть — меню аватара · v2 — без кнопки, только меню аватара · v3 — кнопка, у скрытой строки — язычок под шапкой
  const BTN = V === 'v1' || V === 'v3', TAB = V === 'v3'
  // вид меню аватара: v1–v3 — переключатели (база) · v4 — карточка профиля · v5 — значки слева · v6 — сегменты · v7 — галочки, как меню игры и языка
  const LOOK = { v4: 'card', v5: 'icons', v6: 'seg', v7: 'check', v8: 'groups', v9: 'ios', v10: 'iosList', v11: 'iosNote', v12: 'iosHead', v13: 'iosSmall', v14: 'iosSmall', v15: 'iosSmall', v16: 'iosSmall', v17: 'iosSmall', v18: 'iosSmall' }[V] || 'base'
  const S = { fin: I.fin || 'icon', spoil: !!I.spoil, off: false }
  const GAME = { dota2: ['dota.svg', 'Dota 2'], cs2: ['cs.svg', 'CS2'] }
  const FLAG = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M3 1.5a.75.75 0 0 1 .75.75V3h9.5a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-.75.75h-9.5v3.25a.75.75 0 0 1-1.5 0V2.25A.75.75 0 0 1 3 1.5Zm.75 3v2h2.5v-2Zm2.5 2v2h2.5v-2Zm2.5-2v2h2.5v-2Zm2.5 2v2h1.75v-2Zm-7.5 2v1h2.5v-1Zm5 0v1h2.5v-1Z"/></svg>'
  const UP = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 9.4 7.1 14.3a1 1 0 0 1-1.4-1.4l5.6-5.6a1 1 0 0 1 1.4 0l5.6 5.6a1 1 0 0 1-1.4 1.4Z"/></svg>'
  const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M9.5 16.2 5.3 12a1 1 0 1 0-1.4 1.4l4.9 4.9a1 1 0 0 0 1.4 0L20.1 8.4A1 1 0 0 0 18.7 7Z"/></svg>'

  const gameOf = (m) => m.classList.contains('is-done') && /Spirit|PARIVISION/i.test(m.title) ? 'cs2' : 'dota2'

  /* строка: скорость, значок игры, итог */
  const fix = () => {
    const nav = document.querySelector('.mtk'); if (!nav) return
    if (!nav.dataset.tk2) { nav.dataset.tk2 = '1'
      const n = nav.querySelectorAll('.mtk__m').length / 2
      nav.style.setProperty('--d', Math.round(n * 10) + 's') }
    nav.querySelectorAll('.mtk__m').forEach((m) => {
      if (!m.dataset.g) { const g = gameOf(m); m.dataset.g = g
        const ic = document.createElement('span'); ic.className = 'tk2-g'; ic.setAttribute('role', 'img'); ic.setAttribute('aria-label', GAME[g][1]); ic.title = GAME[g][1]
        ic.style.setProperty('--ic', `url("${(I.games || '') + GAME[g][0]}")`); m.prepend(ic) }
      if (!FLIP && !CHIP && m.classList.contains('is-done')) { const st = m.querySelector('.mtk__st'); if (st && st.dataset.fin !== S.fin) { st.dataset.fin = S.fin
        st.classList.add('tk2-fin'); st.title = 'Серия завершилась'
        st.innerHTML = S.fin === 'icon' ? FLAG : 'завершилась' } }
    })
    flip(); chip()
    const sh = document.querySelector('.sh4')
    if (sh && TAB && !sh.querySelector('.tk2-tab')) { const t = document.createElement('button'); t.type = 'button'; t.className = 'tk2-tab'; t.title = 'Показать строку матчей'; t.setAttribute('aria-label', 'Показать строку матчей'); t.innerHTML = UP
      t.onclick = () => set({ off: false }); sh.append(t) }
    if (sh && BTN && !sh.querySelector('.tk2-x')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'tk2-x'; b.title = 'Скрыть строку матчей'; b.setAttribute('aria-label', 'Скрыть строку матчей'); b.innerHTML = UP
      b.onclick = () => set({ off: true }); sh.append(b) }
  }
  /* v14–v16: по центру вместо счёта — перекидные цифры (как часы обложки матча): счёт, а у «скоро» — время; «Серия завершилась» не показываем */
  const FLIP = { v14: 'dark', v15: 'state', v16: 'light' }[V]
  if (FLIP) R.dataset.flip = FLIP
  /* v17, v18: счёт как был (серая плашка); у «скоро» время — по центру такой же серой плашкой (v18 — со значком часов); «завершилась» не показываем */
  const CHIP = { v17: 'plain', v18: 'clock' }[V]
  if (CHIP) R.dataset.chip = CHIP
  const CLOCK = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'
  const chip = () => { if (!CHIP) return
    document.querySelectorAll('.mtk__m').forEach((m) => {
      const sc = m.querySelector('.mtk__s'), st = m.querySelector('.mtk__st'); if (!sc) return
      if (m.classList.contains('is-done')) st?.remove()
      if (m.classList.contains('is-soon') && !sc.dataset.time) { sc.dataset.time = st?.textContent || ''; st?.remove()
        sc.classList.add('tk5-time'); sc.innerHTML = (CHIP === 'clock' ? CLOCK : '') + sc.dataset.time } }) }
  const tiles = (txt) => [...txt].map((c) => /[0-9•]/.test(c) ? `<span>${c}</span>` : `<i>${c}</i>`).join('')
  const flip = () => { if (!FLIP) return
    document.querySelectorAll('.mtk__m').forEach((m) => {
      const sc = m.querySelector('.mtk__s'), st = m.querySelector('.mtk__st'); if (!sc) return
      const soon = m.classList.contains('is-soon')
      if (!sc.dataset.txt) sc.dataset.txt = soon ? (st?.textContent || '') : sc.textContent
      if (soon || m.classList.contains('is-done')) st?.remove()
      const want = soon ? sc.dataset.txt : S.spoil ? '•:•' : sc.dataset.txt
      if (sc.dataset.shown === want) return
      sc.dataset.shown = want; sc.classList.add('tk4-f'); sc.innerHTML = tiles(want) }) }
  const set = (p) => { Object.assign(S, p)
    R.classList.toggle('tk2-spoil', S.spoil); R.classList.toggle('tk2-off', S.off)
    document.querySelectorAll('.mtk__st[data-fin]').forEach((x) => delete x.dataset.fin); fix(); draw() }

  /* меню аватара: профиль · строка матчей · скрывать результаты */
  let menu = null
  const row = (k, label, hint, on) => `<button type="button" class="sh3-menu__i tk2-sw" data-k="${k}" role="menuitemcheckbox" aria-checked="${on}"><span class="tk2-sw__t">${label}${hint ? `<small>${hint}</small>` : ''}</span><i class="tk2-sw__s${on ? ' is-on' : ''}"></i></button>`
  const svg = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
  const IC = {
    user: svg('<circle cx="12" cy="8" r="3.5"/><path d="M5 19.5c1.2-3.3 3.9-5 7-5s5.8 1.7 7 5"/>'),
    strip: svg('<rect x="3" y="7" width="18" height="10" rx="2.5"/><path d="M7 12h6M16 10.5 17.5 12 16 13.5"/>'),
    eye: svg('<path d="M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6Z"/><circle cx="12" cy="12" r="2.5"/><path d="m4 4 16 16"/>'),
    next: svg('<path d="m10 7 5 5-5 5"/>'),
  }
  const HINT = 'Счёт не виден, пока не откроешь матч'
  const prof = () => `<a class="sh3-menu__i" href="${menu.dataset.href}" role="menuitem"><span>Профиль</span></a>`
  const seg = (k, label, opts, cur) => `<div class="tk2-seg"><span class="tk2-seg__l">${label}</span><div class="tk2-seg__r" role="radiogroup" aria-label="${label}">${opts.map(([v, t]) => `<button type="button" role="radio" data-k="${k}" data-v="${v}" aria-checked="${v === cur}" class="tk2-seg__b${v === cur ? ' is-on' : ''}">${t}</button>`).join('')}</div></div>`
  const chk = (k, label, hint, on) => `<button type="button" class="sh3-menu__i tk2-chk" data-k="${k}" role="menuitemcheckbox" aria-checked="${on}"><span class="tk2-sw__t">${label}${hint ? `<small>${hint}</small>` : ''}</span>${on ? CHECK : '<i class="tk2-chk__0"></i>'}</button>`
  const ico = (k, icon, label, hint, on) => `<button type="button" class="sh3-menu__i tk2-sw tk2-ico" data-k="${k}" role="menuitemcheckbox" aria-checked="${on}"><b class="tk2-ico__i">${icon}</b><span class="tk2-sw__t">${label}${hint ? `<small>${hint}</small>` : ''}</span><i class="tk2-sw__s${on ? ' is-on' : ''}"></i></button>`
  /* v9–v11 — как меню iOS: без значков и подписей, ряды 44, переключатели 44×26 */
  const CHEV = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>'
  // v13: на странице профиля ряд «Профиль» выделен (aria-current), стрелки нет
  const onProfile = () => /profile/.test(location.pathname + location.search + location.hash)
  // v17, v18: у «Профиля» — число непрочитанного, как на аватаре
  const badge = () => CHIP && menu.dataset.n ? `<b class="tk3-n">${menu.dataset.n}</b>` : ''
  const link3 = () => LOOK === 'iosSmall' && onProfile()
    ? `<a class="tk3-row is-cur" href="${menu.dataset.href}" role="menuitem" aria-current="page"><span>Профиль</span>${badge()}${CHECK}</a>`
    : `<a class="tk3-row" href="${menu.dataset.href}" role="menuitem"><span>Профиль</span>${badge()}${CHEV}</a>`
  const sw3 = (k, label, on) => `<button type="button" class="tk3-row" data-k="${k}" role="menuitemcheckbox" aria-checked="${on}"><span>${label}</span><i class="tk3-sw${on ? ' is-on' : ''}"></i></button>`
  const draw = () => { if (!menu) return
    menu.dataset.look = LOOK
    // iOS: переключатели не перерисовываем — только класс, чтобы ползунок ехал
    if (LOOK.startsWith('ios') && menu.querySelector('.tk3-in')) { menu.querySelectorAll('.tk3-row[data-k]').forEach((r) => { const on = r.dataset.k === 'tk' ? !S.off : S.spoil
      r.setAttribute('aria-checked', on); r.querySelector('.tk3-sw').classList.toggle('is-on', on) }); return }
    const body = {
      base: () => `${prof()}<hr class="tk2-hr">${row('tk', 'Строка матчей', '', !S.off)}${row('spoil', 'Скрывать результаты', HINT, S.spoil)}`,
      card: () => `<a class="tk2-card" href="${menu.dataset.href}" role="menuitem"><img src="${menu.dataset.ava}" alt=""><span class="tk2-card__t">Мой профиль<small>Прогнозы, кошелёк, настройки</small></span>${IC.next}</a>
        <div class="tk2-cap">Шапка сайта</div>${row('tk', 'Строка матчей', 'Идущие и ближайшие матчи над меню', !S.off)}${row('spoil', 'Скрывать результаты', HINT, S.spoil)}`,
      icons: () => `<a class="sh3-menu__i tk2-ico" href="${menu.dataset.href}" role="menuitem"><b class="tk2-ico__i">${IC.user}</b><span>Профиль</span></a><hr class="tk2-hr">
        ${ico('tk', IC.strip, 'Строка матчей', '', !S.off)}${ico('spoil', IC.eye, 'Скрывать результаты', HINT, S.spoil)}`,
      seg: () => `${prof()}<hr class="tk2-hr">${seg('tk', 'Строка матчей', [['on', 'Показать'], ['off', 'Скрыть']], S.off ? 'off' : 'on')}${seg('spoil', 'Результаты', [['off', 'Показать'], ['on', 'Скрыть']], S.spoil ? 'on' : 'off')}<p class="tk2-note">Скрытые результаты — счёт виден, только когда откроешь матч</p>`,
      groups: () => `<a class="sh3-menu__i tk2-ico" href="${menu.dataset.href}" role="menuitem"><b class="tk2-ico__i">${IC.user}</b><span class="tk2-sw__t">Профиль<small>Прогнозы, кошелёк, настройки</small></span>${IC.next}</a>
        <div class="tk2-cap">Настройки отображения</div>
        ${ico('tk', IC.strip, 'Строка матчей', 'Идущие и ближайшие матчи над меню', !S.off)}${ico('spoil', IC.eye, 'Скрывать результаты', HINT, S.spoil)}`,
      ios: () => `<div class="tk3-g">${link3()}</div><div class="tk3-g">${sw3('tk', 'Строка матчей', !S.off)}${sw3('spoil', 'Скрывать счёт', S.spoil)}</div>`,
      iosHead: () => `<div class="tk3-g">${link3()}</div><div class="tk3-h">Отображение</div><div class="tk3-g">${sw3('tk', 'Строка матчей', !S.off)}${sw3('spoil', 'Скрывать счёт', S.spoil)}</div>`,
      iosSmall: () => `<div class="tk3-g">${link3()}</div><div class="tk3-h">Отображение</div><div class="tk3-g">${sw3('tk', 'Строка матчей', !S.off)}${sw3('spoil', 'Скрывать счёт', S.spoil)}</div>`,
      iosList: () => `${link3()}<div class="tk3-band"></div>${sw3('tk', 'Строка матчей', !S.off)}${sw3('spoil', 'Скрывать счёт', S.spoil)}`,
      iosNote: () => `<div class="tk3-g">${link3()}</div><div class="tk3-h">Отображение</div><div class="tk3-g">${sw3('tk', 'Строка матчей', !S.off)}${sw3('spoil', 'Скрывать счёт', S.spoil)}</div><div class="tk3-f">Счёт откроется на странице матча</div>`,
      check: () => `${prof()}<hr class="tk2-hr">${chk('tk', 'Строка матчей', '', !S.off)}${chk('spoil', 'Скрывать результаты', HINT, S.spoil)}`,
    }[LOOK]
    menu.innerHTML = LOOK.startsWith('ios') ? `<div class="tk3-in" role="menu">${body()}</div>` : `<div class="sh3-menu" role="menu">${body()}</div>` }
  const close = () => { menu?.remove(); menu = null }
  document.addEventListener('click', (e) => {
    const ava = e.target.closest('.sh3-ava')
    if (ava) { e.preventDefault(); e.stopPropagation(); if (menu) return close()
      const r = ava.getBoundingClientRect()
      menu = document.createElement('div'); menu.className = LOOK.startsWith('ios') ? 'tk2-menu tk3' : 'popover sh3-pop tk2-menu'; menu.dataset.href = ava.getAttribute('href') || '#'; menu.dataset.ava = ava.querySelector('img')?.src || ''; menu.dataset.n = ava.querySelector('.sh3-ava__n')?.textContent || ''
      menu.style.top = r.bottom + 6 + 'px'; menu.style.right = Math.max(8, innerWidth - r.right) + 'px'
      document.body.append(menu); draw(); return }
    const sw = e.target.closest('.tk2-menu [data-k]')
    if (sw) { e.preventDefault(); e.stopPropagation(); const k = sw.dataset.k, v = sw.dataset.v
      if (k === 'tk') set({ off: v ? v === 'off' : !S.off }); else set({ spoil: v ? v === 'on' : !S.spoil }); return }
    if (menu && !e.target.closest('.tk2-menu')) close()
  }, true)
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close() })
  addEventListener('scroll', close, { passive: true })

  window.TK = { set: (p) => set(p) }
  set({})
  new MutationObserver(fix).observe(document.body, { childList: true, subtree: true })
})()

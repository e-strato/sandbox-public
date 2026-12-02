/* Лаба «(A) Обложки без плиток» (дирижёр 02.12: «покажи, если везде уберём плитки под шапкой — и вариант, где вместо статистики блок исключительной информации: интересный факт»).
   Страницы из продукта (lab/ui-pages) во фрейме — турнир, команда, игрок (про / паб), герой. <body data-mode="now | none | fact">:
   now — как сейчас; none — плиток нет; fact — карточка «Интересный факт» (v2, снят); side — цифры виджетом в правой колонке (v3); fact2 — факт с главной цифрой (v4). Оси: «Страница», «Вид» — компьютер 1440 / телефон 390. */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, f = document.createElement('iframe'), MODE = b.dataset.mode || 'now'
  f.title = document.title; f.style.cssText = 'display:block;border:0;margin:0 auto;height:100vh;background:#000'
  b.style.cssText = 'margin:0;background:#171717'; b.append(f)
  const PAGES = [['tournament-engine', 'Турнир'], ['team-engine', 'Команда'], ['player-engine', 'Игрок · про'], ['player-engine?who=pub', 'Игрок · паб'], ['hero-engine', 'Герой']]
  // факты: где цифры со страницы — без пометки; где додумано для примера — «пример» (данных в базе нет)
  const FACT = {
    'tournament-engine': ['HEROIC прошли весь плей-офф без проигранной серии и забрали гранд-финал у MOUZ — 3:1.', false],
    'team-engine': ['Team Spirit выигрывает 63% карт, но на TI 2026 только 4-е место: из шести проигранных серий четыре — на решающей карте.', true],
    'player-engine': ['У Yatoro лучший KDA среди керри TI 2026 — 6,1 за 17 карт, и ни одной карты с отрицательным счётом.', true],
    'player-engine?who=pub': ['Rasmus_= за три года сыграл 1 284 матча — и 70% из них на трёх героях.', true],
    'hero-engine': ['В пабликах Earth Spirit берут всего в 2,7% игр, а на TI 2026 его пикают или банят почти в каждом матче — 89%.', false],
  }
  // v4: факт с главной цифрой — крупно слева
  const FACT2 = {
    'tournament-engine': ['3:1', 'гранд-финал', 'HEROIC прошли весь плей-офф без проигранной серии и в финале обыграли MOUZ.', false],
    'team-engine': ['4 из 6', 'проигранных серий', 'Team Spirit выигрывает 63% карт, но на TI 2026 только 4-е место: серии уходят на решающей карте.', true],
    'player-engine': ['6,1', 'KDA', 'Лучший KDA среди керри TI 2026 — за 17 карт ни одной с отрицательным счётом.', true],
    'player-engine?who=pub': ['70%', 'матчей', 'За три года и 1 284 матча Rasmus_= почти всегда играет одних и тех же трёх героев.', true],
    'hero-engine': ['89%', 'пиков и банов на TI', 'В пабликах Earth Spirit берут всего в 2,7% игр — а на TI 2026 его пикают или банят почти в каждом матче.', false],
  }
  const TITLE = { 'tournament-engine': 'Турнир в цифрах', 'team-engine': 'Команда в цифрах', 'player-engine': 'Игрок в цифрах', 'player-engine?who=pub': 'Игрок в цифрах', 'hero-engine': 'Герой в цифрах' }
  const CHART = '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4" y="11" width="4" height="9" rx="1"/><rect x="10" y="5" width="4" height="15" rx="1"/><rect x="16" y="14" width="4" height="6" rx="1"/></svg>'
  // v5–v8 (дирижёр 02.12: «v3 и v4 некрасиво — аккуратную компактную штуку, всё в одном месте, 4 варианта, где то и то рядом»): цифры — виджет справа, факт — коротко
  const FACT3 = {
    'tournament-engine': ['HEROIC прошли плей-офф без проигранной серии', false],
    'team-engine': ['Из шести проигранных серий четыре — на решающей карте', true],
    'player-engine': ['Лучший KDA среди керри TI 2026 — 6,1', true],
    'player-engine?who=pub': ['70% матчей — на трёх героях', true],
    'hero-engine': ['В пабликах берут в 2,7% игр, на TI пикают или банят в 89%', false],
  }
  // v13–v16 (дирижёр 02.12: «ты всё одно и то же показываешь — нужны кардинально разные идеи»): по 3 факта на страницу, сравнение двумя полосками
  const FACTS = {
    'tournament-engine': [['HEROIC прошли плей-офф без проигранной серии', false], ['Финал HEROIC — MOUZ закончился 3:1', false], ['$250 000 на 14 команд — за 8 дней, с 05.10 по 12.10', false]],
    'team-engine': [['Из шести проигранных серий четыре — на решающей карте', true], ['Выигрывают 63% карт, но на TI 2026 — только 4-е место', false], ['Средняя карта — 46 минут, одна из самых долгих на TI', true]],
    'player-engine': [['Лучший KDA среди керри TI 2026 — 6,1', true], ['GPM 850 — выше всех на турнире', true], ['Призовые за карьеру — $6,2M', false]],
    'player-engine?who=pub': [['70% матчей — на трёх героях', true], ['1 284 матча за три года — больше одного в день', false], ['KDA 3,4 при винрейте 52%', false]],
    'hero-engine': [['В пабликах берут в 2,7% игр, на TI пикают или банят в 89%', false], ['На TI банят чаще, чем берут: 74 бана и 39 пиков', false], ['Винрейт на TI — 67%, в пабликах — 46,8%', false]],
  }
  const CMP = {
    'tournament-engine': ['Серии HEROIC в плей-офф', [['Выиграли', 4, '4'], ['Проиграли', 0, '0']], false],
    'team-engine': ['Проигранные серии Team Spirit', [['На решающей карте', 4, '4'], ['Остальные', 2, '2']], true],
    'player-engine': ['KDA на TI 2026', [['Yatoro', 6.1, '6,1'], ['Средний керри', 4.2, '4,2']], true],
    'player-engine?who=pub': ['Матчи Rasmus_=', [['Три любимых героя', 70, '70%'], ['Все остальные', 30, '30%']], true],
    'hero-engine': ['Как часто встречается Earth Spirit', [['TI 2026 · пик или бан', 89, '89%'], ['Паблики · берут', 2.7, '2,7%']], false],
  }
  const [SM, FM] = (b.dataset.mode || '').startsWith('s=') ? b.dataset.mode.split(';').map((x) => x.split('=')[1]) : ['', '']
  let page = PAGES[0][0], view = 'desk', keep = 0
  const CSS3 = `section.pcv:not(:has(.pcv-tiles-w .cvk)) { gap: 0 !important } .pcv-tiles { display: none !important }
      .pcv-tiles-w:not(:has(.cvk)) { display: none !important }
      .cvw__r { display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 36px; border-top: 1px solid color-mix(in srgb, var(--c-text) 7%, transparent); }
      .cvw__r:first-child { border-top: 0; }
      .cvw__r small { font: 400 13px/1.2 var(--font-sans); color: var(--c-text-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cvw__r b, .cvw__g b { display: inline-flex; align-items: center; gap: 6px; } .cvw__r b > *, .cvw__g b > * { display: inline-flex; align-items: center; gap: 6px; }
      .cvw__r b { font: 600 14px/1 var(--font-mono); color: var(--c-text); white-space: nowrap; }
      .cvw__g { display: grid; grid-template-columns: 1fr 1fr; }
      .cvw__g > div { display: flex; flex-direction: column; gap: 6px; padding: 10px 0; min-width: 0; border-top: 1px solid color-mix(in srgb, var(--c-text) 7%, transparent); }
      .cvw__g > div:nth-child(-n+2) { border-top: 0; padding-top: 0; }
      .cvw__g > div:nth-child(even) { padding-left: 12px; border-left: 1px solid color-mix(in srgb, var(--c-text) 7%, transparent); }
      .cvw__g small { font: 400 12px/1.2 var(--font-sans); color: var(--c-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cvw__g b { font: 600 18px/1.1 var(--font-mono); color: var(--c-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cvk { display: flex; align-items: center; gap: 8px; min-width: 0; font: 400 13px/1.35 var(--font-sans); color: var(--c-text-2); }
      .cvk i { flex: none; font-style: normal; font-size: 12px; color: #a78bfa; }
      .cvk em { flex: none; font-style: normal; padding: 1px 5px; border-radius: 4px; background: color-mix(in srgb, var(--c-text) 8%, transparent); color: var(--c-text-3); font-size: 11px; }
      .cvk--ft { margin-top: 12px; padding-top: 12px; border-top: 1px solid color-mix(in srgb, var(--c-text) 7%, transparent); align-items: flex-start; }
      .cvk--ft i { line-height: 18px; }
      .pcv-chips > .cvk--chip { box-sizing: border-box; height: 26px; padding: 0 10px; border-radius: 6px; background: color-mix(in srgb, #a78bfa 14%, transparent); color: var(--c-text); white-space: nowrap; }
      .cvk--line { margin-top: 8px; overflow: hidden; max-height: calc((1 - var(--p)) * 20px); opacity: calc(1 - var(--p) * 1.6); white-space: nowrap; }
      .cvf2 { display: flex; align-items: center; gap: 12px; min-width: 0; padding: var(--pad-block, 12px); border-radius: var(--radius-widget, 12px); background: var(--c-surface-widget); }
      .cvf2__ic { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 6px; background: color-mix(in srgb, #a78bfa 18%, transparent); color: #c4b5fd; font-size: 12px; font-style: normal; }
      .cvf2__b { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
      .cvf2__k { display: flex; align-items: center; gap: 6px; font: 400 12px/1.2 var(--font-sans); color: var(--c-text-3); }
      .cvf2__k em, .cvf3 em { font-style: normal; padding: 1px 5px; border-radius: 4px; background: color-mix(in srgb, var(--c-text) 8%, transparent); color: var(--c-text-3); font-size: 11px; }
      .cvf2__t { font: 400 14px/1.35 var(--font-sans); color: var(--c-text); }
      .cvf2__n { flex: none; min-width: 64px; padding-right: 12px; border-right: 1px solid color-mix(in srgb, var(--c-text) 8%, transparent); font: 600 20px/1 var(--font-mono); color: var(--c-text); white-space: nowrap; }
      .cvf3 { display: flex; flex-direction: column; gap: 6px; }
      .cvf3 b { font: 600 24px/1.1 var(--font-mono); color: var(--c-text); }
      .cvf3 small { font: 400 12px/1.2 var(--font-sans); color: var(--c-text-3); }
      .cvf3 p { margin: 4px 0 0; font: 400 13px/1.4 var(--font-sans); color: var(--c-text-2); }
      .pcv-tiles-w > .cvk { box-sizing: border-box; width: 100%; text-align: left; justify-content: flex-start; } .pcv-tiles-w > .cvk:is(.cvc, .cvs2) { align-items: stretch; }
      .cvc { display: flex; flex-direction: column; gap: 10px; padding: var(--pad-block, 12px); border-radius: var(--radius-widget, 12px); background: var(--c-surface-widget); }
      .cvc__hd { display: flex; align-items: center; gap: 8px; font: 400 12px/1.2 var(--font-sans); color: var(--c-text-3); }
      .cvc__hd i { font-style: normal; color: #a78bfa; } .cvc__hd span { flex: 1; } .cvc__hd em { font-style: normal; padding: 1px 5px; border-radius: 4px; background: color-mix(in srgb, var(--c-text) 8%, transparent); font-size: 11px; }
      .cvc__t { font: 500 15px/1.35 var(--font-sans); color: var(--c-text); min-height: 20px; transition: opacity .25s; }
      .cvc__dots { display: flex; gap: 4px; } .cvc__dots b { width: 14px; height: 3px; border-radius: 2px; background: color-mix(in srgb, var(--c-text) 15%, transparent); cursor: pointer; } .cvc__dots b.is-on { background: var(--c-text); }
      .cvc__hd .cvc__nav { flex: none; display: flex; gap: 4px; } .cvc__nav button { width: 24px; height: 24px; border: 0; border-radius: 6px; background: color-mix(in srgb, var(--c-text) 7%, transparent); color: var(--c-text-2); cursor: pointer; font: 400 14px/1 var(--font-sans); }
      .cvp { position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 6px; min-height: 168px; padding: var(--pad-block, 12px); border-radius: var(--radius-widget, 12px); overflow: hidden; background: #111; isolation: isolate; }
      .cvp img { position: absolute; inset: -20%; width: 140%; height: 140%; object-fit: cover; filter: blur(18px) saturate(1.3); opacity: .55; z-index: -2; }
      .cvp::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgb(0 0 0 / .85), rgb(0 0 0 / .1) 75%); z-index: -1; }
      .cvp__b { align-self: flex-start; padding: 2px 6px; border-radius: 4px; background: #f59e0b; color: #000; font: 700 10px/1.3 var(--font-sans); letter-spacing: .04em; }
      .cvp__t { font: 600 16px/1.3 var(--font-sans); color: #fff; }
      .cvp__s { font: 400 12px/1.2 var(--font-sans); color: rgb(255 255 255 / .6); }
      .cvb { position: relative; } .cvb .ph2-btn i { font-style: normal; color: #a78bfa; }
      .cvb { margin-right: 8px; } .cvb__pop { position: fixed; z-index: 2000; width: 300px; display: none; flex-direction: column; gap: 10px; padding: 12px; border-radius: 12px; background: #1c1c1f; box-shadow: 0 12px 32px rgb(0 0 0 / .5), inset 0 0 0 1px rgb(255 255 255 / .06); }
      .cvb.is-open .cvb__pop { display: flex; }
      .cvb__pop p { margin: 0; display: flex; gap: 8px; font: 400 13px/1.4 var(--font-sans); color: var(--c-text); } .cvb__pop p i { font-style: normal; color: #a78bfa; }
      .cvb__pop p em { font-style: normal; color: var(--c-text-3); font-size: 11px; }
      .cvs2 { display: flex; flex-direction: column; gap: 10px; padding: var(--pad-block, 12px); border-radius: var(--radius-widget, 12px); background: var(--c-surface-widget); }
      .cvs2__r { display: grid; grid-template-columns: 180px 1fr 56px; align-items: center; gap: 12px; font: 400 13px/1.2 var(--font-sans); color: var(--c-text-2); }
      .cvs2__bar { height: 8px; border-radius: 4px; background: color-mix(in srgb, var(--c-text) 6%, transparent); overflow: hidden; } .cvs2__bar i { display: block; height: 100%; border-radius: 4px; background: #a78bfa; }
      .cvs2__r:nth-child(n+3) .cvs2__bar i { background: color-mix(in srgb, var(--c-text) 30%, transparent); }
      .cvs2__r b { font: 600 14px/1 var(--font-mono); color: var(--c-text); text-align: right; }
      .cvk--strip { box-sizing: border-box; height: 40px; padding: 0 var(--pad-block, 12px); border-radius: var(--radius-widget, 12px); background: var(--c-surface-widget); }`
  const CSS = {
    side: `.pcv-tiles-w { display: none !important } section.pcv { gap: 0 !important }
      .cvs__g { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .cvs__c { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: var(--pad-card, 12px); border-radius: var(--radius-card, 8px); background: color-mix(in srgb, var(--c-text) 5%, transparent); }
      .cvs__c.is-wide { grid-column: 1 / -1; }
      .cvs__c small { font: 400 12px/1.2 var(--font-sans); color: var(--c-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cvs__c b { font: 600 20px/1.1 var(--font-mono); color: var(--c-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .cvs__c.is-wide b { font-size: 24px; }`,
    fact2: `.pcv-tiles { display: none !important }
      .cvq { position: relative; display: flex; align-items: center; gap: 20px; min-width: 0; padding: 16px 20px; border-radius: var(--radius-widget, 12px); overflow: hidden;
        background: radial-gradient(120% 160% at 0% 50%, color-mix(in srgb, #8b5cf6 22%, transparent), transparent 60%), var(--c-surface-widget); }
      .cvq__n { flex: none; display: flex; flex-direction: column; gap: 2px; min-width: 96px; }
      .cvq__n b { font: 700 34px/1 var(--font-mono); letter-spacing: -.02em; background: linear-gradient(180deg, #fff, #c4b5fd); -webkit-background-clip: text; background-clip: text; color: transparent; white-space: nowrap; }
      .cvq__n small { font: 400 12px/1.2 var(--font-sans); color: var(--c-text-3); white-space: nowrap; }
      .cvq__sep { flex: none; align-self: stretch; width: 1px; background: color-mix(in srgb, var(--c-text) 10%, transparent); }
      .cvq__b { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
      .cvq__k { display: flex; align-items: center; gap: 6px; font: 500 12px/1.2 var(--font-sans); color: #c4b5fd; }
      .cvq__ex { padding: 1px 6px; border-radius: 4px; background: color-mix(in srgb, var(--c-text) 8%, transparent); color: var(--c-text-2); font-weight: 400; font-size: 11px; }
      .cvq__t { font: 500 16px/1.4 var(--font-sans); color: var(--c-text); text-wrap: pretty; }`,
    none: `.pcv-tiles-w { display: none !important } section.pcv { gap: 0 !important }`,
    fact: `.pcv-tiles { display: none !important }
      .cvf { display: flex; align-items: center; gap: 12px; min-width: 0; padding: var(--pad-block, 12px); border-radius: var(--radius-widget, 12px); background: var(--c-surface-widget); }
      .cvf__ic { flex: none; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(to bottom, color-mix(in srgb, #a78bfa 28%, var(--c-control, #27272a)), color-mix(in srgb, #a78bfa 12%, var(--c-surface-2, #18181b))); color: #c4b5fd; font-size: 16px; box-shadow: inset 0 1px 0 rgb(255 255 255 / .1); }
      .cvf__b { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
      .cvf__k { display: flex; align-items: center; gap: 6px; font: 400 12px/1.2 var(--font-sans); color: var(--c-text-3); }
      .cvf__ex { padding: 1px 6px; border-radius: 4px; background: color-mix(in srgb, var(--c-text) 8%, transparent); color: var(--c-text-2); font-size: 11px; }
      .cvf__t { font: 500 15px/1.35 var(--font-sans); color: var(--c-text); }`,
  }
  f.addEventListener('load', () => { try { const d = f.contentDocument
    if (CSS[MODE]) { const s = d.createElement('style'); s.textContent = CSS[MODE]; d.head.append(s) }
    if (MODE === 'fact') { const [txt, ex] = FACT[page] || ['', false]   // разметку страницы не трогаем: плитки спрятаны, факт — рядом; страница дорисовывается позже — следим и ставим заново
      const put = () => { const g = d.querySelector('.pcv-tiles-w'); if (g && !g.querySelector('.cvf')) g.insertAdjacentHTML('beforeend', `<div class="cvf"><span class="cvf__ic">✦</span><span class="cvf__b"><span class="cvf__k">Интересный факт${ex ? '<span class="cvf__ex">пример</span>' : ''}</span><span class="cvf__t">${txt}</span></span></div>`) }
      put(); new MutationObserver(put).observe(d.body, { childList: true, subtree: true }) }
    // v3: цифры обложки — виджетом в начало правой колонки (плитки читаем со страницы — те же данные)
    if (MODE === 'side') { const put = () => { const a = d.querySelector('aside.etpage__r'); if (!a || a.querySelector('.cvs')) return
        const T = [...d.querySelectorAll('.pcv-tile')].map((t) => [t.querySelector('small')?.textContent ?? '', t.querySelector('b')?.innerHTML ?? '']); if (!T.length) return
        const cells = T.map(([k, v], i) => `<div class="cvs__c${i === 0 && T.length % 2 ? ' is-wide' : ''}"><small>${k}</small><b>${v}</b></div>`).join('')
        a.insertAdjacentHTML('afterbegin', `<div class="widget widget--card widget--ic widget--fluid cvs" style="--widget-tone:#64d2ff"><div class="widget__hd"><span class="widget__ic">${CHART}</span><span class="widget__title">${TITLE[page]}</span></div><div class="cvs__g">${cells}</div></div>`) }
      put(); new MutationObserver(put).observe(d.body, { childList: true, subtree: true }) }
    // v4: факт — главная цифра крупно слева, фраза справа, мягкий свет из левого угла
    if (MODE === 'fact2') { const [n, nk, txt, ex] = FACT2[page] || ['', '', '', false]
      const put = () => { const g = d.querySelector('.pcv-tiles-w'); if (g && !g.querySelector('.cvq')) g.insertAdjacentHTML('beforeend', `<div class="cvq"><span class="cvq__n"><b>${n}</b><small>${nk}</small></span><span class="cvq__sep"></span><span class="cvq__b"><span class="cvq__k">✦ Интересный факт${ex ? '<span class="cvq__ex">пример</span>' : ''}</span><span class="cvq__t">${txt}</span></span></div>`) }
      put(); new MutationObserver(put).observe(d.body, { childList: true, subtree: true }) }
    // v5–v8: цифры — виджетом справа (rows — строками «подпись — число», grid — сеткой 2×N без подложек); факт — wft в виджете снизу, chip — плашкой у ярлыков, line — строкой под именем, strip — тонкой полосой под обложкой
    if (SM) { const s3 = d.createElement('style'); s3.textContent = CSS3; d.head.append(s3)
      const [ft, ex] = FACT3[page] || ['', false], fx = (m) => `<div class="cvk cvk--${m}"><i>✦</i><span>${ft}</span>${ex ? '<em>пример</em>' : ''}</div>`
      const put = () => { const a = d.querySelector('aside.etpage__r'), T = [...d.querySelectorAll('.pcv-tile')].map((t) => [t.querySelector('small')?.textContent ?? '', t.querySelector('b')?.innerHTML ?? ''])
        if (a && T.length && !a.querySelector('.cvw')) { const body = SM === 'grid' ? `<div class="cvw__g">${T.map(([k, v]) => `<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>` : `<div>${T.map(([k, v]) => `<div class="cvw__r"><small>${k}</small><b>${v}</b></div>`).join('')}</div>`
          a.insertAdjacentHTML('afterbegin', `<div class="widget widget--card widget--ic widget--fluid cvw" style="--widget-tone:#64d2ff"><div class="widget__hd"><span class="widget__ic">${CHART}</span><span class="widget__title">${TITLE[page]}</span></div>${body}${FM === 'wft' ? fx('ft') : ''}</div>`) }
        if (FM === 'chip') { const c = d.querySelector('.pcv-chips'); if (c && !c.querySelector('.cvk')) c.insertAdjacentHTML('beforeend', fx('chip').replace('<div', '<span').replace(/<\/div>$/, '</span>')) }
        if (FM === 'line') { const c = d.querySelector('.pcv-chips'); if (c && !c.parentElement.querySelector(':scope > .cvk')) c.insertAdjacentHTML('afterend', fx('line')) }
        // v9–v12: факт отдельным блоком — card / cardn под обложкой во всю ширину (cardn — с цифрой слева); wf / wfn — своим виджетом справа под цифрами (wfn — цифра сверху)
        const [n, nk] = FACT2[page] || ['', ''], ex3 = ex ? '<em>пример</em>' : ''
        if (FM === 'card' || FM === 'cardn') { const g = d.querySelector('.pcv-tiles-w'); if (g && !g.querySelector('.cvk')) g.insertAdjacentHTML('beforeend', `<div class="cvk cvf2">${FM === 'cardn' ? `<span class="cvf2__n">${n}</span>` : '<i class="cvf2__ic">✦</i>'}<span class="cvf2__b"><span class="cvf2__k">Интересный факт ${ex3}</span><span class="cvf2__t">${ft}</span></span></div>`) }
        if ((FM === 'wf' || FM === 'wfn') && a && a.querySelector('.cvw') && !a.querySelector('.cvw2')) a.querySelector('.cvw').insertAdjacentHTML('afterend', `<div class="widget widget--card widget--ic widget--fluid cvw2" style="--widget-tone:#a78bfa"><div class="widget__hd"><span class="widget__ic"><i style="font-style:normal;font-size:13px">✦</i></span><span class="widget__title">Интересный факт</span></div>${FM === 'wfn' ? `<div class="cvf3"><b>${n}</b><small>${nk} ${ex3}</small><p>${ft}</p></div>` : `<div class="cvf3"><p style="margin:0;font-size:14px;color:var(--c-text)">${ft}</p>${ex3 ? `<small>${ex3}</small>` : ''}</div>`}</div>`)
        // v13 карусель — блок под обложкой, 3 факта по очереди (стрелки, полоски, сам листает через 6 с)
        if (FM === 'car') { const g = d.querySelector('.pcv-tiles-w'); if (g && !g.querySelector('.cvk')) { const L = FACTS[page] || []
          g.insertAdjacentHTML('beforeend', `<div class="cvk cvc"><div class="cvc__hd"><i>✦</i><span>Интересный факт · <b class="cvc__n">1</b> из ${L.length}</span><em class="cvc__ex" hidden>пример</em><span class="cvc__nav"><button data-d="-1">‹</button><button data-d="1">›</button></span></div><div class="cvc__t"></div><div class="cvc__dots">${L.map((_, i) => `<b data-i="${i}"></b>`).join('')}</div></div>`)
          const el = g.querySelector('.cvc'); let k = 0
          const show = (i) => { k = (i + L.length) % L.length; const t = el.querySelector('.cvc__t'); t.style.opacity = 0; setTimeout(() => { t.textContent = L[k][0]; t.style.opacity = 1 }, 150)
            el.querySelector('.cvc__n').textContent = k + 1; el.querySelector('.cvc__ex').hidden = !L[k][1]; el.querySelectorAll('.cvc__dots b').forEach((x, j) => x.classList.toggle('is-on', j === k)) }
          el.addEventListener('click', (e) => { const t = e.target.closest('[data-d],[data-i]'); if (!t) return; show(t.dataset.d ? k + +t.dataset.d : +t.dataset.i) })
          show(0); setInterval(() => show(k + 1), 6000) } }
        // v14 фото-карточка — как карточка «Медиа» на матче: размытая картинка страницы, бейдж ФАКТ, крупная фраза; справа под цифрами
        if (FM === 'pic' && a && a.querySelector('.cvw') && !a.querySelector('.cvp')) { const src = d.querySelector('.pcv-blur img, .pcv-logo')?.getAttribute('src') || ''
          a.querySelector('.cvw').insertAdjacentHTML('afterend', `<div class="cvp">${src ? `<img src="${src}" alt="">` : ''}<span class="cvp__b">ФАКТ</span><span class="cvp__t">${ft}</span><span class="cvp__s">${ex ? 'пример · ' : ''}TI 2026</span></div>`) }
        // v15 кнопка «Факты» в обложке рядом с «О …» — открывает окошко со списком фактов; на странице ничего лишнего
        if (FM === 'btn' && !d.querySelector('.cvb')) { const ab = d.querySelector('.pcv-card .ph2-btn')   // своя кнопка — тоже .ph2-btn: ищем, пока своей нет (иначе вставка в себя по кругу); ставим прямо перед «О …»
          if (ab) { const L = FACTS[page] || []
            ab.insertAdjacentHTML('beforebegin', `<span class="cvb"><button type="button" class="ph2-btn"><i>✦</i>Факты · ${L.length}</button><span class="cvb__pop">${L.map(([t, e]) => `<p><i>✦</i><span>${t}${e ? ' <em>пример</em>' : ''}</span></p>`).join('')}</span></span>`)
            const cb = d.querySelector('.cvb'), pop = cb.querySelector('.cvb__pop'); cb.querySelector('button').addEventListener('click', (e) => { e.stopPropagation(); const r = e.currentTarget.getBoundingClientRect(); pop.style.top = r.bottom + 6 + 'px'; pop.style.left = Math.max(8, r.right - 300) + 'px'; cb.classList.toggle('is-open') }); pop.addEventListener('click', (e) => e.stopPropagation()); f.contentWindow.addEventListener('scroll', () => cb.classList.remove('is-open')); d.addEventListener('click', () => cb.classList.remove('is-open')) } }
        // v16 факт-сравнение — блок под обложкой: заголовок и две полоски с цифрами — видно разницу, а не читать фразу
        if (FM === 'cmp') { const g = d.querySelector('.pcv-tiles-w'); if (g && !g.querySelector('.cvk')) { const [h, R, e] = CMP[page] || ['', [], false], mx = Math.max(...R.map((r) => r[1]), 1)
          g.insertAdjacentHTML('beforeend', `<div class="cvk cvs2"><div class="cvc__hd"><i>✦</i><span>${h}</span>${e ? '<em>пример</em>' : ''}</div>${R.map(([k, v, t]) => `<div class="cvs2__r"><span>${k}</span><span class="cvs2__bar"><i style="width:${Math.max(1, v / mx * 100)}%"></i></span><b>${t}</b></div>`).join('')}</div>`) } }
        if (FM === 'strip') { const g = d.querySelector('.pcv-tiles-w'); if (g && !g.querySelector('.cvk')) g.insertAdjacentHTML('beforeend', fx('strip')) } }
      put(); new MutationObserver(put).observe(d.body, { childList: true, subtree: true }) }
    f.contentWindow.scrollTo(0, keep) } catch (e) { console.warn(e) } f.style.visibility = '' })
  const apply = () => { try { keep = f.contentWindow?.scrollY || 0 } catch { keep = 0 } f.style.visibility = 'hidden'; f.style.width = view === 'phone' ? '390px' : '100%'
    const [p, q] = page.split('?'), s = new URL('../ui-pages/' + p + '.html' + (q ? '?' + q : ''), HERE).href; if (f.getAttribute('src') !== s) f.src = s; else f.contentWindow?.location.reload() }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'page', name: 'Страница', value: page, options: PAGES.map(([v, label]) => ({ v, label })) },
      { key: 'view', name: 'Вид', value: view, options: [{ v: 'desk', label: 'Компьютер 1440' }, { v: 'phone', label: 'Телефон 390' }] }],
    set(k, x) { if (k === 'page') { page = x; keep = 0 } if (k === 'view') view = x; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

/* Лаба «(D) Отступы внутри блоков»: шторка — слева v31 Claude-A (block-pads: подгонка _pads.js + его точечный CSS), справа своя версия (CSS по компонентам из data-css-d).
   Палку тянуть мышью, прокрутка общая. Только компьютер 1440 (дирижёр 02.12: «решаем по компьютеру»). Оси: «Страница», «Метки» (красным — поле не 12, замер block-pads). */
(() => {
  const HERE = new URL('.', document.currentScript.src).href, b = document.body, PADS = new URL('../block-pads/_pads.js', HERE).href, SRC = new URL('../ui-pages/', HERE).href
  const PAGES = [['schedule-engine', 'Матчи (расписание)'], ['match-engine?state=pre0', 'Матч · до начала'], ['match-engine?state=draft', 'Матч · драфт'], ['match-engine?state=live', 'Матч · идёт'], ['match-engine?state=post', 'Матч · завершён'],
    ['tournaments-engine', 'Турниры'], ['tournament-engine', 'Турнир'], ['teams-list-engine', 'Команды'], ['team-engine', 'Команда'], ['players-list-engine', 'Игроки'], ['player-engine', 'Игрок · про'], ['player-engine?who=pub', 'Игрок · паб'],
    ['heroes-list-engine', 'Герои'], ['hero-engine', 'Герой'], ['profile-engine', 'Профиль']]
  let page = 'match-engine?state=pre0', marks = '0', x = 0.5, A31 = null
  b.style.cssText = 'margin:0;background:#171717;overflow:hidden;font:600 12px/1 -apple-system,system-ui,sans-serif'
  const st = document.createElement('div'); st.style.cssText = 'position:relative;height:100vh;overflow:hidden'; b.append(st)
  const mk = (t) => { const f = document.createElement('iframe'); f.title = t; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#000;visibility:hidden'; st.append(f); return f }
  const A = mk('v31 Claude-A'), B = mk('Claude-D')
  const badge = (t, css) => { const s = document.createElement('span'); s.textContent = t; s.style.cssText = 'position:absolute;bottom:12px;z-index:5;padding:6px 10px;border-radius:8px;background:rgba(0,0,0,.8);color:#fff;pointer-events:none;' + css; st.append(s) }
  badge('v31 · Claude-A', 'left:12px'); badge('Claude-D', 'right:12px')
  const bar = document.createElement('div'); bar.style.cssText = 'position:absolute;top:0;bottom:0;z-index:6;width:24px;margin-left:-12px;cursor:ew-resize;touch-action:none'
  bar.innerHTML = '<i style="position:absolute;left:11px;top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.5)"></i><b style="position:absolute;left:0;top:50%;width:24px;height:40px;margin-top:-20px;border-radius:12px;background:#fff;color:#000;display:grid;place-items:center">⇆</b>'
  st.append(bar)
  const place = () => { const w = st.clientWidth * x; bar.style.left = w + 'px'; B.style.clipPath = `inset(0 0 0 ${w}px)` }
  bar.addEventListener('pointerdown', (e) => { bar.setPointerCapture(e.pointerId); A.style.pointerEvents = B.style.pointerEvents = 'none'
    const mv = (ev) => { const r = st.getBoundingClientRect(); x = Math.min(0.98, Math.max(0.02, (ev.clientX - r.left) / r.width)); place() }
    const up = () => { bar.removeEventListener('pointermove', mv); A.style.pointerEvents = B.style.pointerEvents = ''; }
    bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up, { once: true }) })
  addEventListener('resize', place); place()
  // прокрутка общая: кто крутится — тот ведёт
  let lock = 0; const sync = (from, to) => from.contentWindow.addEventListener('scroll', () => { if (lock) return; lock = 1; to.contentWindow.scrollTo(0, from.contentWindow.scrollY); requestAnimationFrame(() => { lock = 0 }) })
  const v31 = async () => { if (A31) return A31; const h = await (await fetch(new URL('../block-pads/v31-игроки-поле-у-строк.html', HERE))).text(), d = new DOMParser().parseFromString(h, 'text/html').body.dataset
    return (A31 = { fix: JSON.parse(d.fix), css: d.css || '', okb: d.okb || '', okt: d.okt || '' }) }
  const css = (d, t) => { const s = d.createElement('style'); s.textContent = t; d.head.append(s) }
  const load = (f, after) => new Promise((ok) => { f.onload = () => { const d = f.contentDocument, w = f.contentWindow, s = d.createElement('script'); s.src = PADS; s.onload = () => setTimeout(async () => { await after(d, w); ok() }, 700); d.body.append(s) } })
  const apply = async () => { A.style.visibility = B.style.visibility = 'hidden'; const [p, q] = page.split('?'), u = SRC + p + '.html' + (q ? '?' + q : ''), o = await v31(), M = marks === '1'
    const a = load(A, (d, w) => { w.__padsOkB = o.okb; w.__padsOkT = o.okt; for (let i = 0; i < 4; i++) w.__padsFix(o.fix); css(d, o.css); if (M) w.__padsZones(o.fix, true, true) })
    const c = load(B, async (d, w) => { css(d, await (await fetch(new URL(b.dataset.cssD, HERE))).text()); await new Promise((r) => setTimeout(r, 200)); if (M) w.__padsZones(o.fix, true, true) })
    A.src = u + (q ? '&' : '?') + 'a=1'; B.src = u + (q ? '&' : '?') + 'd=1'; await Promise.all([a, c]); sync(A, B); sync(B, A); A.style.visibility = B.style.visibility = '' }
  window.LAB = { view: 'toolbar', flows: () => [], go() {}, cur: () => ({ f: 0, i: 0 }),
    axes: () => [{ key: 'page', name: 'Страница', value: page, options: PAGES.map(([v, label]) => ({ v, label })) },
      { key: 'marks', name: 'Метки', value: marks, options: [{ v: '0', label: 'Без меток' }, { v: '1', label: 'Красным — поле не 12' }] }],
    set(k, v) { if (k === 'page') page = v; if (k === 'marks') marks = v; apply() }, toggles: () => [], toggle() {}, caption: () => '' }
  apply()
})()

/* Лаба block-pads (170-3): замер внутренних полей блоков. Блок — плашка #0F0F0F со скруглением ≥ 6 (как в page-gaps), не вложенная в другую.
   Поле — от края блока до ближайшего видимого содержимого (текст, картинка, значок, кнопка; подложки строк, линии и размытый фон обложек не в счёт): сверху, слева, справа, снизу.
   Шапка виджета — высота .widget__hd и отступ от неё до содержимого. window.__pads() → массив замеров; window.__padsMark(ok) — рисует подписи поверх. */
(() => {
  const D = document
  // блок — тёмная непрозрачная плашка со скруглением (у «Медиа» — #111113, у виджетов — #0F0F0F; v5: раньше брали только #0F0F0F — «Медиа» терялась)
  const isBlock = (e) => { if (e.matches('.pcv-card')) return true; const c = getComputedStyle(e), m = c.backgroundColor.match(/^rgb\((\d+), (\d+), (\d+)\)$/); return !!m && +m[1] < 40 && +m[2] < 40 && +m[3] < 40 && (+m[1] + +m[2] + +m[3]) > 0 && parseFloat(c.borderRadius) >= 6 }
  const vis = (e) => { for (let p = e; p && p !== D.body; p = p.parentElement) { const c = getComputedStyle(p); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false } return true }
  const rect = (e) => e.getBoundingClientRect()
  // видно ли на деле: обрезка overflow предков (вторая обложка слайдера за краем и т. п.)
  const shown = (e) => { const r = rect(e); let x0 = r.left, y0 = r.top, x1 = r.right, y1 = r.bottom
    for (let p = e.parentElement; p && p !== D.body; p = p.parentElement) { const c = getComputedStyle(p); if (c.overflow !== 'visible') { const q = rect(p); x0 = Math.max(x0, q.left); y0 = Math.max(y0, q.top); x1 = Math.min(x1, q.right); y1 = Math.min(y1, q.bottom) } }
    return x1 > x0 && y1 > y0 && (x1 - x0) * (y1 - y0) > r.width * r.height * 0.6 }
  const name = (e) => { const h = e.querySelector('.widget__title, .widget__hd b, h2, h3, .w-hd b, b'); const cls = [...e.classList].filter((c) => !/^is-|--/.test(c)).slice(0, 2).join('.')
    return (cls || e.tagName.toLowerCase()) + (h ? ' «' + h.textContent.trim().slice(0, 28) + '»' : '') }
  function content(b) {
    const R = rect(b), out = []
    const w = D.createTreeWalker(b, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (n.nodeType === 1 && n.closest('.pcv-blur, .tsl-blur, .mcv-blur, .tcv-blur')) continue
      if (n.nodeType === 3) { if (!n.textContent.trim() || !vis(n.parentElement)) continue; const r = D.createRange(); r.selectNodeContents(n); for (const q of r.getClientRects()) if (q.width && q.height) out.push(q) }
      else if (/^(IMG|svg|CANVAS|INPUT|BUTTON)$/.test(n.tagName) && vis(n)) { const q = rect(n); if (q.width > 2 && q.height > 2) out.push(q) }
      // плашки внутри (плитки, карточки) — тоже содержимое; строки таблиц во всю ширину — нет
      else if (n.nodeType === 1 && n !== b && vis(n)) { const c = getComputedStyle(n); if (c.backgroundColor !== 'rgba(0, 0, 0, 0)' && parseFloat(c.borderRadius) >= 4) { const q = rect(n); if (q.width > 24 && q.height > 24 && q.width < R.width * 0.9) out.push(q) } }
    }
    const inR = out.filter((q) => q.right > R.left && q.left < R.right && q.bottom > R.top && q.top < R.bottom)
    if (!inR.length) return null
    return { t: Math.round(Math.min(...inR.map((q) => q.top)) - R.top), l: Math.round(Math.min(...inR.map((q) => q.left)) - R.left), r: Math.round(R.right - Math.max(...inR.map((q) => q.right))), b: Math.round(R.bottom - Math.max(...inR.map((q) => q.bottom))) }
  }
  window.__pads = () => {
    const all = [...D.querySelectorAll('body *')].filter((e) => { const r = rect(e); return r.width > 120 && r.height > 30 && isBlock(e) && vis(e) && shown(e) && !e.closest('header, .site-header, .sh4, .sh3') })
    const B = all.filter((e) => !all.some((o) => o !== e && o.contains(e)))
    return B.map((b) => { const R = rect(b), c = content(b), hd = b.querySelector(':scope > .widget__hd, :scope .widget__hd'), cs = getComputedStyle(b)
      const hdr = hd && vis(hd) ? rect(hd) : null
      return { el: b, name: name(b), x: Math.round(R.left + scrollX), y: Math.round(R.top + scrollY), w: Math.round(R.width), h: Math.round(R.height), pad: cs.padding, radius: cs.borderRadius, c, hdH: hdr ? Math.round(hdr.height) : null } })
  }
  window.__padsMark = (ok) => {
    D.getElementById('bp-marks')?.remove()
    const L = D.createElement('div'); L.id = 'bp-marks'; L.style.cssText = 'position:absolute;left:0;top:0;z-index:2147483000;pointer-events:none;font:600 11px/1 ui-monospace,monospace'
    for (const p of window.__pads()) { if (!p.c) continue
      const tag = (txt, x, y, bad) => { const s = D.createElement('span'); s.textContent = txt; s.style.cssText = `position:absolute;left:${x}px;top:${y}px;padding:2px 4px;border-radius:4px;background:${bad ? '#e5484d' : '#30a46c'};color:#fff;white-space:nowrap`; L.append(s) }
      const o = ok || {}, bad = (k, v) => o[k] != null && Math.abs(v - o[k]) > 1 && v <= 40   /* больше 40 — содержимое прижато к другому краю, это не поле */
      tag('↑' + p.c.t, p.x + p.w / 2 - 12, p.y + 2, bad('t', p.c.t)); tag('←' + p.c.l, p.x + 2, p.y + p.h / 2 - 7, bad('l', p.c.l))
      tag(p.c.r + '→', p.x + p.w - 34, p.y + p.h / 2 - 7, bad('r', p.c.r)); tag('↓' + p.c.b, p.x + p.w / 2 - 12, p.y + p.h - 16, bad('b', p.c.b))
      const box = D.createElement('i'); box.style.cssText = `position:absolute;left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;outline:1px dashed rgba(255,255,255,.35);outline-offset:-1px`; L.append(box)
    }
    D.body.append(L)
  }
})()

/* v1–v3: «как будет» — подгоняем поля каждого блока под правило, не трогая компоненты (только в лабе).
   big — поле больших блоков (шире 400: основная колонка, обложки), small — маленьких (правая колонка, плитки), hd — одна высота шапки виджета.
   Сторона, где содержимое дальше 40 (выровнено к центру или к другому краю), не трогается. Не хватает своего поля сбоку — сдвигаем детей отрицательным отступом; снизу — своё поле, потом нижнее поле последних вложенных (отрицательный отступ снизу обрезает содержимое фиксированной высоты). */
window.__padsFix = (o) => {
  const D = document
  // матч, «О серии» (начальник 30.11: «где сверху „О серии“ большая пустота»): от вкладок до «Превью серии» было 44 (.sst — 32 сверху) → поле блока
  const st = D.createElement('style'); st.textContent = `.sst { padding-top: ${o.big}px !important } .mpage__main > .match-header { padding-bottom: 0 !important }`; D.head.append(st)
  D.querySelectorAll('.widget__hd').forEach((h) => { h.style.height = o.hd + 'px'; h.style.minHeight = o.hd + 'px' })
  const P = window.__pads()
  for (const p of P) { if (!p.c) continue
    const b = p.el, cs = getComputedStyle(b), T = p.w > 400 ? o.big : o.small
    const kids = [...b.children].filter((k) => !k.classList.contains('widget__hd') && getComputedStyle(k).position !== 'absolute')
    const side = (k, v, pad, mar) => { if (v > 40 || v < 0 || v === T) return; const d = T - v, cur = parseFloat(cs[pad]), nxt = Math.max(0, cur + d), rest = d - (nxt - cur)
      b.style[pad] = nxt + 'px'; if (rest < 0 && k === 'b') { let e = kids[kids.length - 1], r0 = rest; while (e && r0 < 0) { const pb = parseFloat(getComputedStyle(e).paddingBottom) || 0, take = Math.min(pb, -r0); if (take) { e.style.paddingBottom = pb - take + 'px'; r0 += take } e = e.lastElementChild } } if (rest && k !== 'b') kids.forEach((c) => { c.style[mar] = (parseFloat(getComputedStyle(c)[mar]) || 0) + rest + 'px' }) }
    const mid = b.matches('.pcv-card, .tsl-cv, .tcv')   // обложки: содержимое по центру по высоте — сверху и снизу не поле
    side('l', p.c.l, 'paddingLeft', 'marginLeft'); side('r', p.c.r, 'paddingRight', 'marginRight'); if (!mid) side('b', p.c.b, 'paddingBottom', 'marginBottom')
    // низ больше правила, а своё поле уже 0 (высота задана — плитки в ряд одной высоты): последнего ребёнка — вниз, если блок колонкой
    if (!mid && p.c.b <= 40 && p.c.b > T && /flex|grid/.test(cs.display) && (cs.flexDirection === 'column' || cs.display.includes('grid'))) { const last = kids[kids.length - 1]; if (last && kids.length > 1) { last.style.marginTop = 'auto' } }
    const hd = b.querySelector(':scope > .widget__hd')
    if (hd) { const t = hd.querySelector('.widget__ic, .widget__title, b, h2, h3'); if (t) { const dl = T - (t.getBoundingClientRect().left - b.getBoundingClientRect().left); if (Math.abs(dl) >= 1) hd.style.paddingLeft = Math.max(0, parseFloat(getComputedStyle(hd).paddingLeft) + dl) + 'px' } }
    else if (!mid && p.c.t <= 40 && p.c.t !== T) { const d = T - p.c.t, cur = parseFloat(cs.paddingTop), nxt = Math.max(0, cur + d); b.style.paddingTop = nxt + 'px'; const rest = d - (nxt - cur); if (rest && kids[0]) kids[0].style.marginTop = (parseFloat(getComputedStyle(kids[0]).marginTop) || 0) + rest + 'px' }
  }
}

/* «До / После»: поля закрашены — зелёным, где поле по правилу, красным — где иначе (в «После» красное — что подгонка не смогла: высота блока задана). Число — поле в px. */
window.__padsZones = (o, after) => {
  const D = document; D.getElementById('bp-marks')?.remove()
  const L = D.createElement('div'); L.id = 'bp-marks'; L.style.cssText = 'position:absolute;left:0;top:0;z-index:2147483000;pointer-events:none;font:700 10px/1 ui-monospace,monospace'
  for (const p of window.__pads()) { if (!p.c) continue
    const T = p.w > 400 ? o.big : o.small, hasHd = !!p.el.querySelector(':scope > .widget__hd')
    const zone = (x, y, w, h, v) => { if (v > 40 || v < 1) return; const ok = v === T
      const z = D.createElement('i'); z.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${ok ? 'rgba(48,164,108,.35)' : 'rgba(229,72,77,.45)'};display:grid;place-items:center;color:#fff;font-style:normal`
      if (w >= 12 && h >= 12) z.textContent = v; L.append(z) }
    zone(p.x, p.y + 4, p.c.l, p.h - 8, p.c.l); zone(p.x + p.w - p.c.r, p.y + 4, p.c.r, p.h - 8, p.c.r); zone(p.x + 4, p.y + p.h - p.c.b, p.w - 8, p.c.b, p.c.b)
    if (!hasHd) zone(p.x + 4, p.y, p.w - 8, p.c.t, p.c.t)
  }
  D.body.append(L)
}

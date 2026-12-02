/* Лаба block-pads (170-3): замер внутренних полей блоков. Блок — плашка #0F0F0F со скруглением ≥ 6 (как в page-gaps), не вложенная в другую.
   Поле — от края блока до ближайшего видимого содержимого (текст, картинка, значок, кнопка; подложки строк, линии и размытый фон обложек не в счёт): сверху, слева, справа, снизу.
   Шапка виджета — высота .widget__hd и отступ от неё до содержимого. window.__pads() → массив замеров; window.__padsMark(ok) — рисует подписи поверх. */
(() => {
  const D = document
  // блок — тёмная непрозрачная плашка со скруглением (у «Медиа» — #111113, у виджетов — #0F0F0F; v5: раньше брали только #0F0F0F — «Медиа» терялась)
  const isBlock = (e) => { if (e.matches('.pcv-card')) return true; if (e.matches('.segment, [role=tablist], button, .btn, a') || e.closest('.segment, button')) return false;   // 02.12: сегменты, кнопки — не блоки (их поле 3 — не наше правило)
    const c = getComputedStyle(e), m = c.backgroundColor.match(/^rgb\((\d+), (\d+), (\d+)\)$/); return !!m && +m[1] < 40 && +m[2] < 40 && +m[3] < 40 && (+m[1] + +m[2] + +m[3]) > 0 && parseFloat(c.borderRadius) >= 6 }
  const vis = (e) => { for (let p = e; p && p !== D.body; p = p.parentElement) { const c = getComputedStyle(p); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity < 0.05) return false } return true }
  const rect = (e) => e.getBoundingClientRect()
  // видно ли на деле: обрезка overflow предков (вторая обложка слайдера за краем и т. п.)
  const shown = (e) => { const r = rect(e); let x0 = r.left, y0 = r.top, x1 = r.right, y1 = r.bottom
    for (let p = e.parentElement; p && p !== D.body; p = p.parentElement) { const c = getComputedStyle(p); if (c.overflow !== 'visible') { const q = rect(p); x0 = Math.max(x0, q.left); y0 = Math.max(y0, q.top); x1 = Math.min(x1, q.right); y1 = Math.min(y1, q.bottom) } }
    return x1 > x0 && y1 > y0 && (x1 - x0) * (y1 - y0) > r.width * r.height * 0.6 }
  const name = (e) => { const h = e.querySelector('.widget__title, .widget__hd b, h2, h3, .w-hd b, b'); const cls = [...e.classList].filter((c) => !/^is-|--/.test(c)).slice(0, 2).join('.')
    return (cls || e.tagName.toLowerCase()) + (h ? ' «' + h.textContent.trim().slice(0, 28) + '»' : '') }
  function content(b) {
    const R = rect(b), out = [], B0 = getComputedStyle(b), IW = R.width - (parseFloat(B0.borderLeftWidth) || 0) - (parseFloat(B0.borderRightWidth) || 0)   /* 02.12: ширина внутри рамки — подсвеченная строка во всю ширину карточки с рамкой не содержимое */
    const w = D.createTreeWalker(b, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if ((n.nodeType === 1 ? n : n.parentElement).closest('.pcv-blur, .tsl-blur, .mcv-blur, .tcv-blur, .map-graph, .brk > svg')) continue   /* .brk > svg — линии сетки плей-офф (во всю ширину схемы) — не содержимое */   // 02.12: поле графика карты (линия по данным во всю ширину) — не поле
      if (n.nodeType === 3) { if (!n.textContent.trim() || !vis(n.parentElement)) continue; const r = D.createRange(); r.selectNodeContents(n); let cl = n.parentElement; while (cl && cl !== b && getComputedStyle(cl).overflowX === 'visible') cl = cl.parentElement; const K = cl && cl !== b ? rect(cl) : null   /* 02.12: текст с многоточием — мерить по видимой части (обрезан ячейкой), а не по всей строке */
        for (const q0 of r.getClientRects()) { if (!q0.width || !q0.height) continue; const q = K ? new DOMRect(q0.left, q0.top, Math.max(0, Math.min(q0.right, K.right) - q0.left), q0.height) : q0; if (q.width) out.push(q) } }
      else if (/^(IMG|svg|CANVAS|INPUT|BUTTON)$/.test(n.tagName) && vis(n)) { const q = rect(n); if (q.width > 2 && q.height > 2) out.push(q) }
      // плашки внутри (плитки, карточки) — тоже содержимое; строки таблиц во всю ширину — нет
      else if (n.nodeType === 1 && n !== b && vis(n)) { const c = getComputedStyle(n); const q0 = rect(n); if (c.backgroundColor !== 'rgba(0, 0, 0, 0)' && parseFloat(c.borderRadius) >= 4 && q0.width > 24 && q0.height > 24) { if (q0.width < IW - 2) out.push(q0) }
        else if (c.backgroundColor !== 'rgba(0, 0, 0, 0)' && !n.children.length) { const q = q0; if (q.width >= 4 && q.height >= 4 && q.width <= 40 && q.height <= 24) out.push(q) } }   /* 02.12: и плашки места «#4» (ширина 24–40) — их текст внутри своего поля, мерить по плашке */   // v13: цветные метки (точки «Формы») — тоже содержимое   /* 01.12: карточка во всю ширину блока — тоже содержимое (было < 90% — поле мерили сквозь карточку до кнопки) */
    }
    const inR = out.filter((q) => q.right > R.left && q.left < R.right && q.bottom > R.top && q.top < R.bottom)
    if (!inR.length) return null
    // 02.12: от внутреннего края рамки — прозрачная рамка прилипшей обложки (шире на 4) не поле
    const bc = getComputedStyle(b), bl = parseFloat(bc.borderLeftWidth) || 0, br = parseFloat(bc.borderRightWidth) || 0, bt = parseFloat(bc.borderTopWidth) || 0, bb = parseFloat(bc.borderBottomWidth) || 0
    return { t: Math.round(Math.min(...inR.map((q) => q.top)) - R.top - bt), l: Math.round(Math.min(...inR.map((q) => q.left)) - R.left - bl), r: Math.round(R.right - br - Math.max(...inR.map((q) => q.right))), b: Math.round(R.bottom - bb - Math.max(...inR.map((q) => q.bottom))) }
  }
  // 01.12 (дирижёр: «12 — от блока до карточки, и внутри карточки до кнопки по 12, а не от всего блока до кнопки»): карточки внутри блока — второй уровень.
  // Карточка — плашка с фоном или рамкой, скруглением ≥ 6, от 120×60, не кнопка и не сегмент; берём внешние (карточка в карточке — не отдельно).
  const isCard = (e) => { if (/^(BUTTON|INPUT|A)$/.test(e.tagName) || e.closest('button, .btn, .segment')) return false; const c = getComputedStyle(e), r = rect(e)
    const k = [...e.children]; if (k.length && k.filter((x) => getComputedStyle(x).position === 'absolute').length >= k.length / 2) return false   // поле графика (точки по данным) — не карточка
    return r.width >= 120 && r.height >= 60 && parseFloat(c.borderRadius) >= 6 && (c.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(c.borderTopWidth) > 0) && !e.closest('.pcv-blur, .tsl-blur, .mcv-blur, .tcv-blur') }
  window.__padsCards = (blocks) => { const out = []
    for (const p of blocks) { const all = [...p.el.querySelectorAll('*')].filter((e) => isCard(e) && vis(e) && shown(e)), top = all.filter((e) => !all.some((o) => o !== e && o.contains(e)))
      for (const e of top) { const R = rect(e); out.push({ el: e, card: true, name: name(e), x: Math.round(R.left + scrollX), y: Math.round(R.top + scrollY), w: Math.round(R.width), h: Math.round(R.height), c: content(e) }) } }
    return out }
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
  const st = D.createElement('style'); st.textContent = `.sst { padding-top: ${o.big}px !important } .mpage__main > .match-header { padding-bottom: 0 !important } .mcv-about { right: ${o.big}px !important } .widget.trf { --trf-x: ${o.small}px !important }`   /* 02.12: кнопки «О турнире» в обложке матча — от правого края по полю (было 20 / 16) */; D.head.append(st)
  D.querySelectorAll('.widget__hd').forEach((h) => { h.style.height = o.hd + 'px'; h.style.minHeight = o.hd + 'px' })
  const one = (p) => { if (!p.c) return
    const b = p.el, cs = getComputedStyle(b), T = p.w > 400 ? o.big : o.small
    if (p.card) { for (const k of ['l', 'r', 't', 'b']) if (p.c[k] <= 1) p.c[k] = 99 }   // у карточки содержимое вплотную к краю (картинка, видео) — не поле
    const kids = [...b.children].filter((k) => !k.classList.contains('widget__hd') && getComputedStyle(k).position !== 'absolute')
    const side = (k, v, pad, mar) => { if (v > 40 || v < 0 || v === T) return; const d = T - v, cur = parseFloat(cs[pad]), nxt = Math.max(0, cur + d), rest = d - (nxt - cur)
      b.style[pad] = nxt + 'px'; if (rest < 0 && k === 'b') { let lv = kids.length > 1 ? [] : [kids[0]], r0 = rest, dp = 0   /* 02.12: срезаем нижние поля уровнями — у всех детей уровня сразу (колонки «Итогов»); несколько детей у блока — сразу блок короче */
        while (lv.length && r0 < 0 && dp++ < 4) { const pbs = lv.map((e) => parseFloat(getComputedStyle(e).paddingBottom) || 0), take = Math.min(-r0, Math.max(...pbs)); if (take) { lv.forEach((e, i) => { if (pbs[i]) e.style.paddingBottom = Math.max(0, pbs[i] - take) + 'px' }); r0 += take } lv = lv.flatMap((e) => [...e.children]) }
      const L = kids[kids.length - 1]; if (r0 < 0 && L) L.style.marginBottom = (parseFloat(getComputedStyle(L).marginBottom) || 0) + r0 + 'px' }   /* 02.12: полей не хватило (высота содержимого задана) — блок короче на остаток */ if (rest && k !== 'b') kids.forEach((c) => { c.style[mar] = (parseFloat(getComputedStyle(c)[mar]) || 0) + rest + 'px' }) }
    const mid = b.matches('.pcv-card, .tsl-cv, .tcv')   // обложки: содержимое по центру по высоте — сверху и снизу не поле
    if (b.matches('.widget.trf, .sst__card:not(.sst__mid)')) return   /* 02.12: .sst__card — строки во всю ширину со своим полем 12 (подсветка строки — край карточки): двигать карточку нельзя, подсвеченная строка сужалась и сама становилась «содержимым» (красная палка 1) */
    if (b.matches('.widget.trf')) return   /* 02.12: «Трансферы» — поле таблицы своим --trf-x (выше), сдвиг детей ломал таблицу: колонка «Дата» уезжала за край */
    const sk = window.__padsSkip(b, true)
    if (!sk.l) side('l', p.c.l, 'paddingLeft', 'marginLeft'); if (!sk.r) side('r', p.c.r, 'paddingRight', 'marginRight'); if (!mid && !sk.b) side('b', p.c.b, 'paddingBottom', 'marginBottom')
    // низ больше правила, а своё поле уже 0 (высота задана — плитки в ряд одной высоты): последнего ребёнка — вниз, если блок колонкой
    if (!mid && p.c.b <= 40 && p.c.b > T && /flex|grid/.test(cs.display) && (cs.flexDirection === 'column' || cs.display.includes('grid'))) { const last = kids[kids.length - 1]; if (last && kids.length > 1) { last.style.marginTop = 'auto' } }
    const hd = b.querySelector(':scope > .widget__hd')
    if (hd) { const t = hd.querySelector('.widget__ic, .widget__title, b, h2, h3'); if (t) { const dl = T - (t.getBoundingClientRect().left - b.getBoundingClientRect().left); if (Math.abs(dl) >= 1) hd.style.paddingLeft = Math.max(0, parseFloat(getComputedStyle(hd).paddingLeft) + dl) + 'px' }  }
    else if (!mid && p.c.t <= 40 && p.c.t !== T) { const d = T - p.c.t, cur = parseFloat(cs.paddingTop), nxt = Math.max(0, cur + d); b.style.paddingTop = nxt + 'px'; const rest = d - (nxt - cur); if (rest && kids[0]) kids[0].style.marginTop = (parseFloat(getComputedStyle(kids[0]).marginTop) || 0) + rest + 'px' }
  }
  // 02.12 (v25): сначала шапки виджетов справа — последний элемент шапки (подпись, сегмент, кнопки) в поле блока от правого края (было 16 у «Драфта», «Итогов», «Новостей»…); потом — поля тела
  window.__pads().forEach((p) => { const b = p.el, hd = b.querySelector(':scope > .widget__hd'); if (!hd) return; const T = p.w > 400 ? o.big : o.small
    const ks = [...hd.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && (!e.children.length || /^(BUTTON|IMG|svg)$/.test(e.tagName)) })
    if (ks.length) { const dr = T - (b.getBoundingClientRect().right - Math.max(...ks.map((e) => e.getBoundingClientRect().right))); if (Math.abs(dr) >= 1 && Math.abs(dr) < 30) hd.style.paddingRight = Math.max(0, parseFloat(getComputedStyle(hd).paddingRight) + dr) + 'px' } })
  window.__pads().forEach(one)                       // блок → до карточки
  window.__padsCards(window.__pads()).forEach(one)    // карточка → до её содержимого
}

/* «До / После»: поля закрашены — зелёным, где поле по правилу, красным — где иначе (в «После» красное — что подгонка не смогла: высота блока задана). Число — поле в px. */
// 02.12: что не считаем полем по бокам — содержимое по центру (шапка матча на телефоне .ph--center, команда у счёта в обложке матча) и полосы прокрутки вбок (сетка плей-офф, графики на телефоне: край режет содержимое)
window.__padsSkip = (el, fix) => { const R0 = el.getBoundingClientRect(), sx = [...el.querySelectorAll('*')].some((e) => { const c = getComputedStyle(e); if (/auto|scroll/.test(c.overflowX) && e.scrollWidth > e.clientWidth + 2) return true
    if (e.children.length) return false; const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > R0.right + 1 || r.left < R0.left - 1) })   /* и содержимое уже шире блока (таблица «Матчи» на телефоне) — бока не поле, двигать нельзя */
  const tb = !!fix && !!el.querySelector('table')   /* таблица во всю ширину: края — поля ячеек (правило 2б), поле блока не двигаем — таблица 100% растёт вслед и вылезает */
  return { l: sx || tb || el.matches('.ph--center, .mcv .pcv-card'), r: sx || tb || el.matches('.ph--center, .mc, .sst__card:not(.sst__mid)'),   /* .sst__card — строки с колонками героев: край — колонка (как ячейка таблицы, правило 2б), текст в ней по центру */
    b: sx || (!!window.__padsOkB && el.matches(window.__padsOkB)) } }   /* .mc — справа у карточки матча время по центру своей колонки: не поле (02.12: подгонка 4 прохода сдвигала колонку, время обрезалось) */
window.__padsZones = (o, after, onlyBad) => {   // onlyBad (v24) — только красное: где не по правилу
  const D = document; D.getElementById('bp-marks')?.remove()
  const L = D.createElement('div'); L.id = 'bp-marks'; L.style.cssText = 'position:absolute;left:0;top:0;z-index:2147483000;pointer-events:none;font:700 10px/1 ui-monospace,monospace'
  const P = window.__pads()
  for (const p of [...P, ...window.__padsCards(P)]) { if (!p.c) continue
    const T = p.w > 400 ? o.big : o.small, hasHd = !!p.el.querySelector(':scope > .widget__hd')
    const zone = (x, y, w, h, v) => { if (v > 40 || v < 1) return; const ok = v === T; if (ok && onlyBad) return
      const z = D.createElement('i'); z.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${ok ? 'rgba(48,164,108,.35)' : 'rgba(229,72,77,.45)'};display:grid;place-items:center;color:#fff;font-style:normal`
      if (w >= 12 && h >= 12) z.textContent = v; L.append(z) }
    const mid = p.el.matches('.pcv-card, .tsl-cv, .tcv')   // обложки: содержимое по центру по высоте — сверху и снизу не поле
    const sk = window.__padsSkip(p.el)
    if (!sk.l) zone(p.x, p.y + 4, p.c.l, p.h - 8, p.c.l); if (!sk.r) zone(p.x + p.w - p.c.r, p.y + 4, p.c.r, p.h - 8, p.c.r); if (!mid && !sk.b) zone(p.x + 4, p.y + p.h - p.c.b, p.w - 8, p.c.b, p.c.b)
    if (!hasHd && !mid && !(window.__padsOkT && p.el.matches(window.__padsOkT))) zone(p.x + 4, p.y, p.w - 8, p.c.t, p.c.t)
  }
  D.body.append(L)
}

/* v10 (дирижёр 01.12): скругления по уровням — самое внутреннее 4, каждый уровень наружу больше («внешнее = внутреннее + поле»).
   Виджет — блок (__pads: виджеты, плитки, обложки); карточка — __padsCards; элемент — всё со скруглением внутри (кнопки, сегменты, чипы, плашки строк),
   кроме кругов и «таблеток» (скругление ≥ половины высоты: аватарки, точки формы) и того, что без скругления. */
window.__padsRadius = (o) => {
  const P = window.__pads(), C = window.__padsCards(P), set = (e, r) => { e.style.borderRadius = r + 'px' }
  const pill = (e, c) => parseFloat(c.borderRadius) >= e.getBoundingClientRect().height / 2 - 1
  // v11: null — уровень не трогаем (как сейчас)
  for (const p of P) { if (o.widget != null) set(p.el, o.widget)
    if (o.ctl != null) for (const e of p.el.querySelectorAll('*')) { if (C.some((k) => k.el === e)) continue; const c = getComputedStyle(e); if (parseFloat(c.borderRadius) > 0 && !pill(e, c)) set(e, o.ctl) } }
  if (o.card != null) for (const k of C) set(k.el, o.card)
}

/** Лаба match-states-c (195-1): страница матча движка v35 (?st=live — идёт, иначе до начала pre0), шапка-обложка — своя (MatchCoverX: ?st=…&idea=…).
 *  Dota — продукт; CS — концепт cs-match (подмены в _build.mjs). Идёт — сразу на «О серии», чтобы обложка была крупной. */
import { createRoot } from 'react-dom/client'
import { entityHref as prod } from '../../../../ui/build-pages/entity-href'
import type { EntityHref } from '@/atoms/EntityTag'
import '@/tokens/tokens.css'
import { MatchPage } from '@/engine/pages/Match/v35/MatchPage'
const entityHref: EntityHref = (k, id) => { const h = prod(k, id); return h ? '../../ui-pages/' + h : undefined }
const live = new URLSearchParams(location.search).get('st') === 'live'
createRoot(document.getElementById('root')!).render(<MatchPage entityHref={entityHref} state={live ? 'live' : 'pre0'} />)
if (live) { const go = (n = 0) => { const b = document.querySelector<HTMLButtonElement>('.match-header [role="tab"]'); if (b) b.click(); else if (n < 40) setTimeout(() => go(n + 1), 50) }; go() }

/** Лаба match-adv v32: список турниров движка (ToursPage v10 из продукта) — сайдбар дня на общем SidePanel. Как ui/build-pages/tournaments-engine.tsx. */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { entityHref as prod } from '../../../../../ui/build-pages/entity-href'
import type { EntityHref } from '@/atoms/EntityTag'
import { ToursPage } from './ToursPage'
const entityHref: EntityHref = (k, id) => { const h = prod(k, id); return h ? '../../ui-pages/' + h : undefined }
createRoot(document.getElementById('root')!).render(<ToursPage entityHref={entityHref}
  tourHref={(t) => (t.page ? '../../ui-pages/tournament-engine.html?tour=ti' : undefined)}
  matchHref={(m) => `../../ui-pages/match-engine.html?state=${m.score ? 'post' : 'pre0'}`} />)

/** Лаба 195-1 «(D) Матч — состояния»: страница матча (Dota v35 или концепт CS), шапка-обложка — своя (_src/StateCover.tsx, подмена при сборке).
 *  Состояние страницы под ней: идёт — live, завершён — post, вето / драфт / выбор стороны — draft (v31, дирижёр: «во время пиков уже открыта карта»), остальные — до начала (pre0). */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage } from '@/engine/pages/Match/v35/MatchPage'

const Q = new URLSearchParams(location.search), st = Q.get('st'), CS = Q.get('game') === 'cs'   // v32: в CS драфта героев нет — вето и выбор стороны на «О серии»
createRoot(document.getElementById('root')!).render(<MatchPage state={st === 'live' ? 'live' : st === 'post' ? 'post' : (st === 'veto' || st === 'side') && !CS ? 'draft' : 'pre0'} />)

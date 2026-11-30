/** Лаба cs-match v5 (186-19) — наша страница матча движка v35 в live; центр (MapGraph) и строка под ним (MapTeams) — _src/CsGraph.tsx, «Медиа» в правой колонке (MatchMedia) — табло _src/CsBoard.tsx (v6). */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage } from '@/engine/pages/Match/v35/MatchPage'

createRoot(document.getElementById('root')!).render(<MatchPage state="live" />)

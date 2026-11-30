/** Лаба match-draft (162-3) — страница матча из ui в состоянии «Драфт»; драфт подменён сборкой (_build.mjs → _src/MapDraft.tsx, вариант по ?v). */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { MatchPage } from '@/engine/pages/Match/v33/MatchPage'   // 30.11: страница матча зафиксирована v33 — index меняет перенос Claude-C (v34), подмена MapTeams v6 держится на v33

createRoot(document.getElementById('root')!).render(<MatchPage state="draft" />)

/** Лаба 195-1 «(D) Карточка матча — состояния»: лента матчей трёх игр во всех состояниях. ?look=right | badge | steps */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import './mcs.css'
import { GROUPS } from './data'
import { MatchStateCard, type Look } from './Card'

const look = (new URLSearchParams(location.search).get('look') || 'right') as Look
function Page() {
  return (
    <main className="mcs-page">
      {GROUPS.map((g) => (
        <section key={g.title} className="mcs-grp">
          <h2>{g.title} <span>{g.cards.length}</span></h2>
          {g.cards.map((c) => <MatchStateCard key={c.id} c={c} look={look} />)}
        </section>
      ))}
    </main>
  )
}
createRoot(document.getElementById('root')!).render(<Page />)

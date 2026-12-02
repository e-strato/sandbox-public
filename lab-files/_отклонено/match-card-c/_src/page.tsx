/** Лаба match-card-c (195-1): карточка матча — все состояния. ?g=dota|cs|lol — одна игра, все состояния по порядку; ?g=mix — лента дня вперемешку. */
import { Fragment } from 'react'
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import './card.css'
import { Card } from './Card'
import { GROUPS, ST_NAME, FEED, GAME, type Game } from './data'

const g = (new URLSearchParams(location.search).get('g') || 'dota') as Game | 'mix'

function Page() {
  if (g === 'mix') return (
    <main className="pg">
      <h2 className="pg__grp">Сегодня · все игры</h2>
      {FEED.map((x, i) => <Card key={i} g={x.g} st={x.st} />)}
    </main>)
  return (
    <main className="pg">
      {GROUPS.map((gr) => (<Fragment key={gr.name}>
        <h2 className="pg__grp">{gr.name}</h2>
        {gr.states.map((st) => (<Fragment key={st}>
          <p className="pg__cap">{ST_NAME[st](g)}</p>
          <Card g={g} st={st} />
        </Fragment>))}
      </Fragment>))}
    </main>)
}
document.title = 'Карточка матча — ' + (g === 'mix' ? 'вперемешку' : GAME[g].name)
createRoot(document.getElementById('root')!).render(<Page />)

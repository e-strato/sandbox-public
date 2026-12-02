/** Лаба cover-tiles (B, с 02.12; дирижёр: «работа Claude-A — всё слепается, ничего не видно; сделай свою версию»): настоящие страницы движка — турнир, команда, игрок (про / паб), герой.
 *  Обложка — продуктовая PageCover v2 (плиток нет); её цифры (tiles) — виджетом в начале правой колонки, «Интересный факт» — отдельным блоком под обложкой (LabCover). ?p= — страница. */
import { createRoot } from 'react-dom/client'
import '@/tokens/tokens.css'
import { entityHref } from '../../../../ui/build-pages/entity-href'
import { TournamentPage } from '@/engine/pages/Tournament'
import { TeamPage } from '@/engine/pages/Team'
import { PlayerPage } from '@/engine/pages/Player'
import { HeroPage } from '@/engine/pages/Hero'
import { PAGE } from './LabCover'

const el = PAGE === 'team' ? <TeamPage entityHref={entityHref} id="team-spirit" />
  : PAGE === 'player' ? <PlayerPage entityHref={entityHref} who="pro" />
  : PAGE === 'pub' ? <PlayerPage entityHref={entityHref} who="pub" />
  : PAGE === 'hero' ? <HeroPage entityHref={entityHref} id="earth_spirit" />
  : <TournamentPage entityHref={entityHref} tour="ep7" who="fan" />
createRoot(document.getElementById('root')!).render(el)

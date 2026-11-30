/** Подмена @/match/MapDraft в лабе: ?v=4 — «микс v3 и v2» (DraftX), ?v=3 — «как в Liquipedia» (DraftLQ), ?v=2 — «как в eS» (DraftES), иначе — драфт из продукта (MapDraft v2) */
import { MapDraft as Prod, type MapDraftProps } from '@/match/MapDraft/v2/MapDraft'
import { DraftES } from './DraftES'
import { DraftLQ } from './DraftLQ'
import { DraftX } from './DraftX'

const v = new URLSearchParams(location.search).get('v') || '1'
export type { MapDraftProps }
export function MapDraft(p: MapDraftProps) { return +v >= 4 ? <DraftX {...p} /> : v === '3' ? <DraftLQ {...p} /> : v === '2' ? <DraftES {...p} /> : <Prod {...p} /> }

import { useEffect, type ReactNode } from 'react'
import { Icon } from '@/atoms/Icon'

/** Лаба match-adv v25 — оболочка сайдбара одним компонентом (дирижёр 30.11: «сайдбар вынести в компонент, чтобы одинаково вёл себя и здесь, и на странице турниров»).
 *  Сайдбар на месте правой колонки: шапка (назад · картинка · название и подпись · ×), содержимое с прокруткой внутри, внизу — кнопка перехода на страницу.
 *  Закрыть — × или Esc. Содержимое — своё у страницы: матч — «Разбор» (команда · игрок · герой), турниры — день календаря (ToursPage v10 DayPanel, 130-9).
 *  При переносе — ui/src/engine/common/SidePanel v1; ToursPage перевести на него же. */
export type SidePanelProps = {
  title: ReactNode; sub?: ReactNode; pic?: ReactNode
  /** есть куда вернуться — кнопка «назад» слева */ onBack?: () => void
  onClose: () => void
  /** кнопка внизу: адрес и подпись; нет адреса — «пока нет» */ cta?: { href?: string; label: string }
  /** меняется — содержимое въезжает заново (переход вглубь / назад) */ bodyKey?: string
  className?: string; label?: string; children: ReactNode
}
export function SidePanel({ title, sub, pic, onBack, onClose, cta, bodyKey, className, label, children }: SidePanelProps) {
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [onClose])
  return (
    <div className={'rz' + (className ? ' ' + className : '')} role="dialog" aria-label={label}>
      <div className="rz-hd">
        {onBack && <button className="rz-sq" title="Назад" onClick={onBack}><Icon name="chevron-left" size={16} /></button>}
        {pic}
        <span className="rz-tt"><b>{title}</b>{sub && <small>{sub}</small>}</span>
        <button className="rz-sq" title="Закрыть (Esc)" onClick={onClose}><Icon name="close" size={16} /></button>
      </div>
      <div className="rz-bd" key={bodyKey}>{children}</div>
      {cta && <div className="rz-ft">{cta.href ? <a className="rz-open" href={cta.href}>{cta.label}<Icon name="arrow-right" size={14} /></a> : <span className="rz-open is-off">{cta.label} — пока нет</span>}</div>}
    </div>
  )
}

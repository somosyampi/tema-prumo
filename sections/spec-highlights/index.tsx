import { specs } from '@useyampi/store-components/lib/specs'
import type { CSSProperties } from 'react'
import { Block, Hint, Icon, Intro, type Props, type Settings } from '../../src/shared'

export default function SpecHighlights({ settings, model, preview }: Props) {
  const sheet = settings.source !== 'items' && (model.page === 'product' || model.page === 'landing') ? specs(model.product.specifications) : null
  const items: Settings[] = sheet ? sheet.rows.slice(0, Number(settings.count) || 6).map(([label, value]) => ({ label, value })) : (settings.items as Settings[]).filter((item) => item.value)
  if (!items.length) return preview && <Hint>Sem especificações no produto: escreva-as no cadastro dele, como "Potência: 1.200 W", ou escolha os itens desta seção.</Hint>

  return (
    <Block settings={settings} name="spec-highlights">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="spec-tiles" style={{ '--cols': Math.min(Number(settings.columns) || 3, items.length) } as CSSProperties}>
          {items.map((item, index) => (
            <li key={index}>
              {item.icon ? <Icon name={item.icon} /> : <span className="spec-n">{String(index + 1).padStart(2, '0')}</span>}
              <b>{item.value}</b>
              {item.label && <span>{item.label}</span>}
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

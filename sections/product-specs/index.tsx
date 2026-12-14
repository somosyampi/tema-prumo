import { Specs } from '@useyampi/store-components/specs'
import { Block, Hint, Intro, type Props } from '../../src/shared'

export default function ProductSpecs({ settings, model, preview }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  if (model.page === 'product' && model.settings.product_layout === 'tech') return preview && <Hint>No layout técnico, as especificações ficam ao lado das fotos.</Hint>
  const { specifications } = model.product
  if (!specifications) return preview && <Hint>Este produto não tem especificações. Escreva-as no cadastro do produto, uma por linha, como "Potência: 1.200 W".</Hint>

  return (
    <Block settings={settings} name="product-specs">
      <div className="wrap">
        <Intro settings={settings} />
        <div className="spec-sheet" data-layout={settings.layout || 'table'} data-zebra={settings.zebra === false ? undefined : ''}>
          <Specs html={specifications} />
        </div>
      </div>
    </Block>
  )
}

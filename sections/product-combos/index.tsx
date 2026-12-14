import { Combos } from '@useyampi/store-components/combos'
import { Block, Hint, type Props } from '../../src/shared'

export default function ProductCombos({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  if (!model.product.combos.length) return preview && <Hint>Este produto não tem compre junto. A seção aparece nos produtos que têm.</Hint>

  return (
    <Block settings={settings} name="combos-block">
      <div className="wrap">
        <Combos combos={model.product.combos} labels={settings.title ? { title: settings.title } : undefined} />
      </div>
    </Block>
  )
}

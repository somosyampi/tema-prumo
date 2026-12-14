import { plural } from '@useyampi/store-components/lib/labels'
import { skuPrices, unitsLeft } from '@useyampi/store-components/lib/sku'
import { Price } from '@useyampi/store-components/price'
import { Block, Hint, Intro, type Props } from '../../src/shared'

export default function ProductVariants({ settings, model, preview }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { variations, skus, prices } = model.product
  if (!variations.length || skus.length < 2) return preview && <Hint>Este produto não tem variações. A tabela aparece nos produtos que têm.</Hint>
  const names = new Map(variations.flatMap((variation) => variation.values.data.map((value) => [String(value.id), { variation: variation.id, value: value.value }])))
  const rows = skus.map((sku) => {
    const parts = sku.combinations.split('-').flatMap((id) => names.get(id) ?? [])
    const left = settings.low_stock ? unitsLeft(sku, Number(settings.low_stock)) : null
    const state = sku.blocked_sale ? 'out' : left !== null ? 'low' : 'in'
    const label = state === 'out' ? 'Indisponível' : left !== null ? plural('Resta {count}', 'Restam {count}', left) : sku.days_availability_formated || 'Disponível'
    return { sku, parts, price: skuPrices(sku, skus, prices), state, label }
  })

  return (
    <Block settings={settings} name="product-variants">
      <div className="wrap">
        <Intro settings={settings} />
        <div className="table-scroll" role="region" aria-label={settings.title || 'Variações'} tabIndex={0}>
          <table className="variant-table">
            <thead>
              <tr>
                {variations.map((variation) => (
                  <th key={variation.id} scope="col">
                    {variation.name}
                  </th>
                ))}
                {settings.code !== false && <th scope="col">Código</th>}
                <th scope="col">Preço</th>
                {settings.stock !== false && <th scope="col">Disponibilidade</th>}
                <th scope="col">
                  <span className="sr-only">Escolher</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ sku, parts, price, state, label }) => (
                <tr key={sku.id} data-state={state}>
                  {variations.map((variation) => (
                    <td key={variation.id}>{parts.find((part) => part.variation === variation.id)?.value ?? '—'}</td>
                  ))}
                  {settings.code !== false && <td className="mono">{sku.sku || '—'}</td>}
                  <td>
                    <Price prices={price} />
                  </td>
                  {settings.stock !== false && (
                    <td>
                      <span className="stock" data-state={state}>
                        {label}
                      </span>
                    </td>
                  )}
                  <td>
                    {state !== 'out' && (
                      <a href={`?sku=${sku.id}#comprar`} className="text-button">
                        {settings.button || 'Escolher'}
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Block>
  )
}

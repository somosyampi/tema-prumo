import { brl } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { tierOffer } from '@useyampi/store-components/lib/offers'
import { Block, Hint, Intro, type Props } from '../../src/shared'

export default function PriceTable({ settings, model, preview }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { tiers, prices } = model.product
  const base = prices.price
  const rows = tiers.map((tier) => ({ tier, ...tierOffer(tier, base) })).filter((row) => row.saving > 0)
  if (!rows.length) return preview && <Hint>Este produto não tem desconto por quantidade. A tabela aparece quando ele tiver.</Hint>
  const unit = (row: (typeof rows)[number]) => row.total / row.tier.quantity
  const best = settings.best !== false ? rows.reduce((top, row) => (unit(row) < unit(top) ? row : top)) : null
  const total = settings.total !== false

  return (
    <Block settings={settings} name="price-table">
      <div className="wrap price-grid">
        <Intro settings={settings} />
        <div className="price-sheet">
          <div className="table-scroll" role="region" aria-label="Preço por quantidade" tabIndex={0}>
            <table className="qty-table">
              <thead>
                <tr>
                  <th scope="col">Quantidade</th>
                  <th scope="col">Preço por unidade</th>
                  {total && <th scope="col">Total</th>}
                  <th scope="col">Você economiza</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1 un.</td>
                  <td>{brl(base)}</td>
                  {total && <td>{brl(base)}</td>}
                  <td className="note">—</td>
                </tr>
                {rows.map((row) => (
                  <tr key={`${row.tier.quantity}-${row.tier.mode}-${row.tier.value}`} data-best={row === best || undefined}>
                    <td>
                      <b>{row.tier.quantity}+ un.</b>
                      {row === best && <span className="tag">Maior economia</span>}
                    </td>
                    <td>
                      <b>{brl(unit(row))}</b>
                    </td>
                    {total && <td>{brl(row.total)}</td>}
                    <td className="saving">
                      {brl(row.saving)} <small>({Math.round((row.saving / (base * row.tier.quantity)) * 100)}%)</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {settings.button && (
            <a href={`#${OFFER_ID}`} className="button">
              {settings.button}
            </a>
          )}
        </div>
      </div>
    </Block>
  )
}

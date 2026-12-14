import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import type { CardProduct, Prices } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import type { CSSProperties, ReactNode } from 'react'
import { Block, Hint, Icon, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Column = { key: string; name: string; photo?: string; prices?: Prices; href?: string; own?: boolean }

function cell(value: string | undefined): ReactNode {
  const text = (value ?? '').trim()
  if (/^sim$/i.test(text))
    return (
      <span className="compare-yes" aria-label="Sim">
        <Icon name="check" />
      </span>
    )
  if (/^n[ãa]o$/i.test(text))
    return (
      <span className="compare-no" aria-label="Não">
        <Icon name="x" />
      </span>
    )
  return text || '—'
}

export default function Compare({ settings, model, preview }: Props) {
  const product = model.page === 'product' || model.page === 'landing' ? model.product : null
  const own: Column | null = product && { key: 'own', name: product.name, photo: product.images[0]?.url, prices: product.prices, href: `#${OFFER_ID}`, own: true }
  const columns: Column[] =
    settings.mode === 'versus'
      ? [
          { ...(own ?? { key: 'own' }), name: settings.ours || own?.name || 'Este produto', own: true },
          { key: 'other', name: settings.other || 'Alternativa' },
        ]
      : [
          ...(own ? [own] : []),
          ...(settings.products as CardProduct[]).filter((item) => item.id !== product?.id).map((item) => ({ key: String(item.id), name: item.name, photo: item.images.data[0]?.url, prices: item.prices.data, href: `/produto/${item.slug}` })),
        ]
  const rows = (settings.rows as Settings[]).filter((row) => row.label)
  if (columns.length < 2 || !rows.length) return preview && <Hint>Escolha os modelos e escreva as linhas do comparativo, com os valores separados por |.</Hint>

  return (
    <Block settings={settings} name="compare">
      <div className="wrap">
        <Intro settings={settings} />
        <div className="table-scroll" role="region" aria-label={settings.title || 'Comparativo'} tabIndex={0}>
          <table className="compare-table" data-mode={settings.mode || 'models'} style={{ '--cols': columns.length } as CSSProperties}>
            <thead>
              <tr>
                <td />
                {columns.map((column) => (
                  <th key={column.key} scope="col" data-own={column.own || undefined}>
                    {column.photo && (
                      <span className="compare-photo">
                        <Image src={column.photo} alt="" fill sizes="160px" />
                      </span>
                    )}
                    {column.own && settings.mode !== 'versus' && <span className="tag">Este produto</span>}
                    <span className="compare-name">{column.name}</span>
                    {column.prices && settings.mode !== 'versus' && <Price prices={column.prices} />}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => {
                const values = String(row.values ?? '').split('|')
                return (
                  <tr key={index}>
                    <th scope="row">{row.label}</th>
                    {columns.map((column, at) => (
                      <td key={column.key} data-own={column.own || undefined}>
                        {cell(values[at])}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
            {settings.button && (
              <tfoot>
                <tr>
                  <td />
                  {columns.map((column) => (
                    <td key={column.key} data-own={column.own || undefined}>
                      {column.href &&
                        (column.own ? (
                          <a href={column.href} className="button">
                            {settings.button}
                          </a>
                        ) : (
                          <Link href={column.href} className="text-button">
                            Ver produto
                          </Link>
                        ))}
                    </td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </Block>
  )
}

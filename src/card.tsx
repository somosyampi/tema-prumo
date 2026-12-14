import { Flags } from '@useyampi/store-components/flags'
import { quickBuySku } from '@useyampi/store-components/lib/cart'
import { brl } from '@useyampi/store-components/lib/format'
import type { CardProduct, Prices } from '@useyampi/store-components/lib/types'
import { Price } from '@useyampi/store-components/price'
import { QuickBuy } from '@useyampi/store-components/quick-buy'
import { Rating } from '@useyampi/store-components/rating'
import type { Model, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { QtyBuy } from './buy'
import { EXAMPLE_IMAGE, payment, type Settings } from './shared'
import Image, { getImageProps } from './shims/image'
import Link from './shims/link'

const QUICK_LABELS = { add: 'Adicionar {name} ao carrinho' }
const RATING_LABELS = { count_one: '({count})', count_other: '({count})' }
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='

// O catálogo manda mais do que o tipo do card declara: a referência e a marca vêm da listagem, quando vêm.
type Listed = CardProduct & { sku?: string | null; brand?: { data?: { name?: string } | null } }

export type CardOptions = { buy: string; hover: boolean; code: boolean; stock: boolean; brand: boolean; pix: boolean; installments: boolean; parcels: number; minParcel: number; add: string }

export function cardOptions({ settings, store }: { settings: Settings; store: Store }): CardOptions {
  const { parcels, minParcel } = payment(store)
  return {
    buy: (settings.card_buy as string) || 'stepper',
    hover: settings.card_hover !== false,
    code: settings.card_code !== false,
    stock: settings.card_stock !== false,
    brand: settings.card_brand === true,
    pix: settings.card_pix !== false,
    installments: settings.card_installments !== false,
    parcels,
    minParcel,
    add: (settings.card_add_label as string) || 'Adicionar',
  }
}

// A busca não traz o texto das parcelas: aí ele sai da regra de parcelamento da loja.
export function installments(prices: Prices, { parcels, minParcel }: Pick<CardOptions, 'parcels' | 'minParcel'>) {
  const text = prices.installments?.data?.text
  if (text) return text
  const count = Math.min(parcels, minParcel > 0 ? Math.floor(prices.price / minParcel) : parcels)
  return count > 1 ? `${count}x de ${brl(prices.price / count)} sem juros` : null
}

// <source> com media: no celular, sem hover, a segunda foto nem é baixada.
function Alternate({ src, sizes }: { src: string; sizes: string }) {
  const { props } = getImageProps({ src, alt: '', sizes, fill: true })

  return (
    <picture className="card-alt">
      <source media="(hover: hover) and (pointer: fine)" srcSet={props.srcSet ?? props.src} sizes={props.sizes} />
      <img src={BLANK} alt="" loading="lazy" decoding="async" />
    </picture>
  )
}

function Buy({ product, options }: { product: Listed; options: CardOptions }) {
  if (options.buy === 'none') return null
  const sku = quickBuySku(product)
  if (sku) return options.buy === 'quick' ? <QuickBuy skuId={sku} name={product.name} labels={QUICK_LABELS} /> : <QtyBuy skuId={sku} name={product.name} label={options.add} />
  if (product.blocked_sale === true) return <span className="card-out">Indisponível</span>
  // O card inteiro já é o link: este repete o destino para o mouse, fora do teclado e do leitor de tela.
  return (
    <Link href={`/produto/${product.slug}`} className="card-options" tabIndex={-1} aria-hidden="true">
      {product.has_variations ? 'Ver opções' : 'Ver produto'}
    </Link>
  )
}

type CardProps = { product: Listed; options: CardOptions; sizes: string; eager?: boolean; priority?: boolean; rank?: number }

export function Card({ product, options, sizes, eager = false, priority = false, rank }: CardProps) {
  const prices = product.prices.data
  const [first, second] = product.images.data
  const off = prices.has_promotion && prices.price_sale > prices.price ? Math.round((1 - prices.price / prices.price_sale) * 100) : 0
  const pix = options.pix && prices.pix && prices.pix.discount_percent > 0 && prices.pix.price < prices.price ? prices.pix.price : null
  const parcels = options.installments ? installments(prices, options) : null
  // Com variações, a listagem manda os códigos de todas, separados por vírgula: aí o card fica sem código.
  const code = options.code && product.sku && !product.sku.includes(',') ? product.sku : null
  const brand = options.brand ? product.brand?.data?.name : null
  const stock = options.stock && product.blocked_sale !== undefined ? (product.blocked_sale ? 'out' : 'in') : null

  return (
    <li className="card" data-stock={product.blocked_sale ? 'out' : undefined}>
      {rank !== undefined && <span className="card-rank">{rank}</span>}
      <div className="card-media">
        {first ? <Image src={first.url} alt="" fill sizes={sizes} loading={eager ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} /> : <img className="example" src={EXAMPLE_IMAGE} alt="" />}
        {options.hover && second && <Alternate src={second.url} sizes={sizes} />}
        {(off >= 1 || !!product.flags?.data.length) && (
          <span className="card-badges">
            {off >= 1 && <span className="badge-off">−{off}%</span>}
            <Flags flags={product.flags?.data} />
          </span>
        )}
      </div>
      <div className="card-info">
        {brand && <p className="card-brand">{brand}</p>}
        <h3 className="card-name">
          <Link href={`/produto/${product.slug}`}>{product.name}</Link>
        </h3>
        {code && <p className="card-code">Cód. {code}</p>}
        {product.total_approved_reviews ? <Rating value={product.rating} count={product.total_approved_reviews} labels={RATING_LABELS} /> : null}
        {stock && <p className="card-stock" data-state={stock}>{stock === 'in' ? 'Disponível' : 'Indisponível'}</p>}
      </div>
      <div className="card-price">
        <Price prices={prices} />
        {pix !== null && (
          <p className="card-pix">
            <strong>{brl(pix)}</strong> no Pix
          </p>
        )}
        {parcels && <p className="card-parcels">ou {parcels}</p>}
      </div>
      <div className="card-buy">
        <Buy product={product} options={options} />
      </div>
    </li>
  )
}

export const cardSizes = (columns = 4, mobile = 2) => `(min-width: 1000px) ${Math.round(100 / columns)}vw, (min-width: 700px) 34vw, ${Math.round(100 / mobile)}vw`

type GridProps = { products: CardProduct[]; model: Model; layout?: string; columns?: number; mobile?: number; eager?: number; view?: string; rank?: number }

export function Products({ products, model, layout = 'grid', columns = 4, mobile = 2, eager = 0, view, rank }: GridProps) {
  const sizes = cardSizes(columns, mobile)
  const options = cardOptions(model)
  const rail = layout === 'rail'
  const list = (
    <ul
      className={rail ? 'products rail' : 'products'}
      data-layout={layout}
      data-card={model.settings.card_style || 'spec'}
      data-view={view}
      style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': mobile } as CSSProperties}
      tabIndex={rail ? 0 : undefined}
      aria-label={rail ? 'Produtos' : undefined}
    >
      {products.map((product, index) => (
        <Card key={product.id} product={product} options={options} sizes={sizes} eager={index < eager} priority={index < eager && index < 2} rank={rank === undefined ? undefined : rank + index} />
      ))}
    </ul>
  )

  return rail ? <div className="rail-frame">{list}</div> : list
}

export function ExampleProducts({ count = 4, columns = 4, model }: { count?: number; columns?: number; model: Model }) {
  return (
    <ul className="products" data-layout="grid" data-card={model.settings.card_style || 'spec'} style={{ '--cols': columns, '--cols-t': Math.min(columns, 3), '--cols-m': 2 } as CSSProperties}>
      {Array.from({ length: count }, (_, index) => (
        <li key={index} className="card">
          <div className="card-media">
            <img className="example" src={EXAMPLE_IMAGE} alt="" />
          </div>
          <div className="card-info">
            <h3 className="card-name">Nome do produto</h3>
            <p className="card-code">Cód. 000000</p>
          </div>
          <div className="card-price">
            <p className="price">
              <span>R$ 0,00</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

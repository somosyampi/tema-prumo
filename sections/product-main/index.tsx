import { Accordion } from '@useyampi/store-components/accordion'
import { Crumbs } from '@useyampi/store-components/crumbs'
import { JsonLd } from '@useyampi/store-components/json-ld'
import { KitOffer } from '@useyampi/store-components/kit'
import { plain } from '@useyampi/store-components/lib/format'
import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { productSchema } from '@useyampi/store-components/lib/schema'
import { Payments } from '@useyampi/store-components/payments'
import { ProductView } from '@useyampi/store-components/product-view'
import { Prose } from '@useyampi/store-components/prose'
import { Specs } from '@useyampi/store-components/specs'
import { SpendTiers } from '@useyampi/store-components/spend-tiers'
import { Video } from '@useyampi/store-components/video'
import { Fragment, type ReactNode } from 'react'
import { BuyBar } from '../../src/buybar'
import { contacts, Icon, Rich, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'

export const PHOTO_SIZES = '(min-width: 1100px) 38vw, (min-width: 900px) 48vw, 100vw'
const GRID_SIZES = '(min-width: 900px) 20vw, 86vw'
const GRID_FIRST = '(min-width: 900px) 40vw, 86vw'
export const THUMB = { width: 64, height: 64 }

export const VIEW_LABELS = {
  ref: 'Cód.',
  tiers: 'Preço por quantidade',
  units: '{count}+ un.',
  each: '{value} por unidade',
  saving: 'Economize {value}',
  lowStock_one: 'Última unidade em estoque',
  lowStock_other: 'Restam só {count} unidades',
  choose: 'Escolha: {name}',
  installments: 'ou {text}',
}

const cashbackText = (text: string) => text.replaceAll('{percentual}', '{percent}%').replaceAll('{valor}', '{value}').replaceAll('{minimo}', '{min}')

export function Trust({ items }: { items: Settings[] }) {
  const shown = items.filter((item) => item.title)
  if (!shown.length) return null

  return (
    <ul className="pdp-trust">
      {shown.map((item, index) => (
        <li key={index}>
          <Icon name={item.icon} />
          <span>
            <b>{item.title}</b>
            {item.text && <small>{item.text}</small>}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function ProductMain({ settings, store, model }: Props) {
  if (model.page !== 'product') return null
  const { product, siteUrl } = model
  const layout = (model.settings.product_layout as string) || 'three'
  const chosen = (model.settings.product_gallery as string) || 'side'
  const gallery = chosen === 'grid' && product.images.length < 2 ? 'side' : chosen
  const grid = gallery === 'grid'
  // Na grade, a foto da ProductView fica escondida: com o mesmo `sizes`, o navegador baixa uma só vez a primeira foto.
  const sizes = grid ? GRID_FIRST : PHOTO_SIZES
  const info = contacts(store)
  const reach = [
    info.whatsapp && { icon: 'chat', label: `WhatsApp ${info.whatsapp.label}`, href: info.whatsapp.href, external: true },
    info.phone && { icon: 'phone', label: info.phone.label, href: info.phone.href },
    info.email && { icon: 'mail', label: info.email, href: `mailto:${info.email}` },
  ].filter(Boolean) as { icon: string; label: string; href: string; external?: boolean }[]
  const trust = <Trust items={settings.trust} />
  const service = settings.service !== false && reach.length > 0 && (
    <div className="pdp-service">
      <p className="pdp-service-title">
        <Icon name="headset" />
        {settings.service_title}
      </p>
      {settings.service_text && <p className="note">{settings.service_text}</p>}
      <ul>
        {reach.map((item) => (
          <li key={item.href}>
            <a href={item.href} {...(item.external && { target: '_blank', rel: 'noopener nofollow' })}>
              <Icon name={item.icon} />
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
  const payments = settings.payments !== false && store.payments.length > 0 && (
    <div className="pdp-payments">
      <p className="eyebrow">Formas de pagamento</p>
      <Payments payments={store.payments} />
    </div>
  )
  const details = [
    product.description && { id: 'descricao', title: settings.description_title || 'Descrição', body: <Prose html={product.description} /> },
    settings.show_video && product.video && { id: 'video', title: 'Vídeo', body: <Video url={product.video} title={`Vídeo de ${product.name}`} sizes={PHOTO_SIZES} /> },
    settings.show_shipping && {
      id: 'entrega',
      title: settings.shipping_title || 'Entrega e garantia',
      body: (
        <div className="prose">
          <Rich value={settings.shipping_text} />
          {store.pages.length > 0 && (
            <ul>
              {store.pages.map((page) => (
                <li key={page.slug}>
                  <a href={`/atendimento/${page.slug}`}>{page.name}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
  ].filter(Boolean) as { id: string; title: string; body: ReactNode }[]
  const style = (model.settings.product_info as string) || 'tabs'

  return (
    <div className="pdp wrap" id={OFFER_ID} data-layout={layout} data-gallery={gallery} data-fit={settings.image_fit}>
      <JsonLd
        data={productSchema({
          id: product.id,
          name: product.name,
          url: `${siteUrl}/${product.slug}/p`,
          images: product.images,
          description: plain(product.description ?? '').slice(0, 5000) || undefined,
          brand: product.brand,
          category: product.trail.map((category) => category.name).join(' > ') || undefined,
          variations: product.variations,
          skus: product.skus,
          prices: product.prices,
          ratings: product.rated?.ratings,
          reviews: product.rated?.reviews,
        })}
      />
      {settings.show_breadcrumbs && <Crumbs trail={product.trail} current={product.name} siteUrl={siteUrl} />}

      <div className="pdp-grid">
        {grid && (
          // ponytail: a grade mostra as fotos do produto, não as da variação escolhida; para trocá-las, ela teria de ir para a ProductView.
          <ul className="gallery-grid" aria-label={`Fotos de ${product.name}`}>
            {product.images.map((image, index) => (
              <li key={image.url}>
                <Image src={image.url} alt={index ? '' : product.name} fill sizes={index ? GRID_SIZES : sizes} loading={index ? 'lazy' : 'eager'} fetchPriority={index ? undefined : 'high'} />
              </li>
            ))}
          </ul>
        )}

        <ProductView
          name={product.name}
          brand={settings.show_brand ? product.brand : undefined}
          images={product.images}
          prices={settings.show_installments ? product.prices : { ...product.prices, installments: undefined }}
          variations={product.variations}
          skus={product.skus}
          tiers={settings.show_tiers ? product.tiers : []}
          flags={product.flags}
          ratings={settings.show_ratings ? product.rated?.ratings : undefined}
          warranty={settings.show_warranty ? product.warranty : undefined}
          installments={settings.show_installments ? product.installments : undefined}
          cashbacks={settings.show_cashback ? store.cashbacks : []}
          cashbackFormat={settings.cashback_format}
          cashbackThreshold={settings.cashback_threshold}
          cashbackFrom={settings.cashback_from}
          lowStock={settings.low_stock}
          groups={product.groups}
          sizes={sizes}
          thumb={THUMB}
          labels={{
            ...VIEW_LABELS,
            add: settings.add_label || 'Adicionar ao carrinho',
            ...(settings.tiers_title && { tiers: settings.tiers_title }),
            ...(settings.cashback_text && { cashback: cashbackText(settings.cashback_text) }),
            ...(settings.cashback_from_text && { cashbackFrom: cashbackText(settings.cashback_from_text) }),
          }}
        >
          {layout !== 'three' && trust}
          {settings.show_spend && product.spend && <SpendTiers tiers={product.spend} labels={{ ...(settings.spend_title && { title: settings.spend_title }), note: settings.spend_note }} />}
          {settings.show_kits && product.kits.map((kit) => <KitOffer key={kit.id} kit={kit} labels={settings.kits_title ? { eyebrow: settings.kits_title } : undefined} />)}
          {layout === 'two' && service}
        </ProductView>

        {layout === 'tech' && (
          <section className="pdp-specs" aria-labelledby="ficha">
            <h2 id="ficha">Especificações técnicas</h2>
            {product.specifications ? <Specs html={product.specifications} /> : <p className="note">O fabricante não informou especificações para este produto.</p>}
            {service}
          </section>
        )}

        {layout === 'three' && (
          <aside className="pdp-aside" aria-label="Garantias e atendimento">
            {trust}
            {service}
            {payments}
          </aside>
        )}
      </div>

      {details.length > 0 &&
        (style === 'tabs' ? (
          <div className="info-tabs">
            {details.map((detail, index) => (
              <Fragment key={detail.id}>
                <input type="radio" name="informacoes" id={`info-${detail.id}`} defaultChecked={index === 0} />
                <label htmlFor={`info-${detail.id}`}>{detail.title}</label>
              </Fragment>
            ))}
            {details.map((detail) => (
              <section key={detail.id}>
                <h2>{detail.title}</h2>
                {detail.body}
              </section>
            ))}
          </div>
        ) : style === 'open' ? (
          <div className="info-open">
            {details.map((detail) => (
              <section key={detail.id} data-id={detail.id}>
                <h2>{detail.title}</h2>
                {detail.body}
              </section>
            ))}
          </div>
        ) : (
          <div className="info-accordion">
            {details.map((detail, index) => (
              <Accordion key={detail.id} title={detail.title} open={index === 0}>
                {detail.body}
              </Accordion>
            ))}
          </div>
        ))}

      {model.settings.product_buy_bar !== false && <BuyBar product={product} button={settings.bar_label || 'Comprar'} />}
    </div>
  )
}

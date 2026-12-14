import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Products } from '../../src/card'
import { Block, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Bulk({ settings, store, model }: Props) {
  const steps = (settings.steps as Settings[]).filter((step) => step.label)
  const collection = settings.collection as CollectionValue | null
  const products = collection?.products ?? []
  const link = settings.cta_link ? route(settings.cta_link, store) : collection ? `/colecao/${collection.slug}` : null

  return (
    <Block settings={settings} name="bulk">
      <div className="bulk-grid wrap" data-products={products.length ? '' : undefined}>
        <div className="bulk-copy">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text && <p className="lede">{settings.text}</p>}
          {steps.length > 0 && (
            <ol className="bulk-steps">
              {steps.map((step, index) => (
                <li key={index}>
                  {step.value && <b>{step.value}</b>}
                  <span>{step.label}</span>
                </li>
              ))}
            </ol>
          )}
          {link && settings.cta_label && (
            <Link href={link} className="button">
              {settings.cta_label}
            </Link>
          )}
        </div>
        {products.length > 0 && (
          <div className="bulk-products">
            <Products products={products} model={model} columns={1} mobile={1} view="list" />
          </div>
        )}
      </div>
    </Block>
  )
}

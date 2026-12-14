import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Icon, More, type Props } from '../../src/shared'

const TIMER = { hours: 'h', minutes: 'min', seconds: 's', days_one: 'dia', days_other: 'dias', today: 'Até hoje, 23:59', until: 'Até {date}, {time}' }

export default function Deals({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = collection?.products ?? []
  if (!products.length && !preview) return null
  const columns = Number(settings.columns) || 4
  const timer = { mode: settings.mode, ends_at: settings.ends_at, title: settings.timer_title || 'Termina em', ended: settings.ended, ended_text: settings.ended_text }

  return (
    <Block settings={settings} name="deals">
      <div className="deals-grid wrap" data-layout={settings.layout || 'panel'}>
        <header className="deals-head">
          <div className="deals-title">
            <Icon name="clock" />
            <div>
              {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
              {settings.title && <h2>{settings.title}</h2>}
            </div>
          </div>
          <div className="deals-timer">
            <LandingCountdown settings={timer} labels={TIMER} />
          </div>
          {settings.text && <p className="deals-text">{settings.text}</p>}
          {collection && settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />}
        </header>
        <div className="deals-products">
          {products.length ? (
            <Products products={products} model={model} layout="rail" columns={columns} mobile={2} />
          ) : (
            <>
              <ExampleProducts count={columns} columns={columns} model={model} />
              <Hint>Escolha a coleção das ofertas para mostrar os produtos.</Hint>
            </>
          )}
        </div>
      </div>
    </Block>
  )
}

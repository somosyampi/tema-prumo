import type { CardProduct } from '@useyampi/store-components/lib/types'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, route, type Props } from '../../src/shared'

export default function FeaturedProducts({ settings, store, model, preview }: Props) {
  const products = settings.products as CardProduct[]
  const columns = Number(settings.columns) || 5

  if (!products.length)
    return (
      preview && (
        <Block settings={settings} name="shelf">
          <div className="wrap">
            <Intro settings={settings} />
            <ExampleProducts columns={columns} count={columns} model={model} />
            <Hint>Escolha os produtos que entram nesta vitrine.</Hint>
          </div>
        </Block>
      )
    )

  return (
    <Block settings={settings} name="shelf">
      <div className="wrap">
        <Intro settings={settings} link={settings.link_label && <More href={route(settings.link, store)} label={settings.link_label} />} />
        <Products products={products} model={model} layout={settings.layout} columns={columns} mobile={Number(settings.columns_mobile) || 2} />
      </div>
    </Block>
  )
}

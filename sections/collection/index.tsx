import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, type Props } from '../../src/shared'

export default function Collection({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const columns = Number(settings.columns) || 5

  if (!collection?.products.length)
    return (
      preview && (
        <Block settings={settings} name="shelf">
          <div className="wrap">
            <Intro settings={{ ...settings, title: settings.title || 'Vitrine de coleção' }} />
            <ExampleProducts columns={columns} count={columns} model={model} />
            <Hint>Escolha uma coleção para mostrar os produtos dela.</Hint>
          </div>
        </Block>
      )
    )

  return (
    <Block settings={settings} name="shelf">
      <div className="wrap">
        <Intro settings={{ ...settings, title: settings.title || collection.name }} link={settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />} />
        <Products products={collection.products} model={model} layout={settings.layout} columns={columns} mobile={Number(settings.columns_mobile) || 2} />
      </div>
    </Block>
  )
}

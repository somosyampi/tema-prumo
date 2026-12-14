import type { CollectionValue } from '@useyampi/storefront-core/model'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, type Props } from '../../src/shared'

export default function Ranking({ settings, model, preview }: Props) {
  const collection = settings.collection as CollectionValue | null
  const products = (collection?.products ?? []).slice(0, Number(settings.limit) || 6)
  const layout = (settings.layout as string) || 'columns'
  if (!products.length)
    return (
      preview && (
        <Block settings={settings} name="ranking">
          <div className="wrap">
            <Intro settings={settings} />
            <ExampleProducts count={3} columns={3} model={model} />
            <Hint>Escolha a coleção do ranking, com os produtos na ordem dos mais vendidos.</Hint>
          </div>
        </Block>
      )
    )
  const podium = layout === 'podium' ? products.slice(0, 3) : []
  const rest = products.slice(podium.length)

  return (
    <Block settings={settings} name="ranking">
      <div className="wrap" data-layout={layout}>
        <Intro settings={{ ...settings, title: settings.title || collection?.name }} link={collection && settings.link_label && <More href={`/colecao/${collection.slug}`} label={settings.link_label} />} />
        {podium.length > 0 && <Products products={podium} model={model} columns={3} mobile={1} rank={1} view="podium" />}
        {rest.length > 0 &&
          (layout === 'columns' && rest.length > 1 ? (
            <div className="rank-cols">
              <Products products={rest.slice(0, Math.ceil(rest.length / 2))} model={model} columns={1} mobile={1} rank={1} view="list" />
              <Products products={rest.slice(Math.ceil(rest.length / 2))} model={model} columns={1} mobile={1} rank={Math.ceil(rest.length / 2) + 1} view="list" />
            </div>
          ) : (
            <Products products={rest} model={model} columns={1} mobile={1} rank={podium.length + 1} view="list" />
          ))}
      </div>
    </Block>
  )
}

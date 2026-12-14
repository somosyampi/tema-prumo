import type { CollectionValue } from '@useyampi/storefront-core/model'
import { Fragment, type CSSProperties } from 'react'
import { ExampleProducts, Products } from '../../src/card'
import { Block, Hint, Intro, More, type Props, type Settings } from '../../src/shared'

export default function Tabs({ id, settings, model, preview }: Props) {
  const tabs = (settings.tabs as Settings[]).flatMap((tab) => {
    const collection = tab.collection as CollectionValue | null
    return collection?.products.length ? [{ label: tab.label || collection.name, collection }] : []
  })
  const columns = Number(settings.columns) || 5
  if (!tabs.length)
    return (
      preview && (
        <Block settings={settings} name="tab-shelf">
          <div className="wrap">
            <Intro settings={settings} />
            <ExampleProducts count={columns} columns={columns} model={model} />
            <Hint>Crie as abas e escolha uma coleção para cada uma.</Hint>
          </div>
        </Block>
      )
    )

  return (
    <Block settings={settings} name="tab-shelf">
      <div className="wrap">
        <Intro settings={settings} />
        <div className="tab-set" style={{ '--tabs': tabs.length } as CSSProperties}>
          {tabs.map((tab, index) => (
            <Fragment key={index}>
              <input type="radio" name={`abas-${id}`} id={`aba-${id}-${index}`} defaultChecked={index === 0} />
              <label htmlFor={`aba-${id}-${index}`}>{tab.label}</label>
            </Fragment>
          ))}
          {tabs.map((tab, index) => (
            <section key={index} className="tab-panel" aria-label={tab.label}>
              <Products products={tab.collection.products} model={model} layout={settings.layout} columns={columns} mobile={Number(settings.columns_mobile) || 2} />
              {settings.link_label && <More href={`/colecao/${tab.collection.slug}`} label={`${settings.link_label}: ${tab.label}`} />}
            </section>
          ))}
        </div>
      </div>
    </Block>
  )
}

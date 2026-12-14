import type { ImageValue } from '@useyampi/storefront-core/model'
import { Block, Hint, Intro, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

export default function Brands({ settings, store, preview }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.image || item.name)
  if (!items.length)
    return (
      preview && (
        <Block settings={settings} name="brands">
          <div className="wrap">
            <Intro settings={settings} />
            <ul className="brand-list" data-layout="grid">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <li key={n}>
                  <span className="brand-tile" data-empty="">
                    Logo da marca
                  </span>
                </li>
              ))}
            </ul>
            <Hint>Adicione as marcas que a loja vende, com o logo e o link para os produtos de cada uma.</Hint>
          </div>
        </Block>
      )
    )
  const rail = settings.layout === 'rail'

  return (
    <Block settings={settings} name="brands">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className={rail ? 'brand-list rail' : 'brand-list'} data-layout={settings.layout} data-mono={settings.mono || undefined} tabIndex={rail ? 0 : undefined} aria-label={rail ? 'Marcas' : undefined}>
          {items.map((item, index) => {
            const image = item.image as ImageValue | null
            const tile = image ? <Image src={image.url} alt={item.name || image.alt} fill sizes="200px" /> : <b>{item.name}</b>
            return (
              <li key={index}>
                {item.link ? (
                  <Link href={route(item.link, store)} className="brand-tile">
                    {tile}
                  </Link>
                ) : (
                  <span className="brand-tile">{tile}</span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </Block>
  )
}

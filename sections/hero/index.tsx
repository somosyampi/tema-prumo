import type { Banner } from '@useyampi/store-components/lib/home'
import { SearchBox } from '@useyampi/store-components/search'
import type { ImageValue, Store } from '@useyampi/storefront-core/model'
import type { CSSProperties, ReactNode } from 'react'
import { Actions, Art, contacts, Icon, isFirst, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

function Plumb() {
  return (
    <svg className="hero-plumb" viewBox="0 0 120 320" aria-hidden="true">
      <path d="M60 0v150" />
      <circle cx="60" cy="158" r="8" />
      <path d="M38 172h44l-6 22H44zM44 194h32l-16 112z" />
      <path d="M50 194l10 112M70 194l-10 112" />
    </svg>
  )
}

type Tile = { key: string; banner?: Banner; image?: ImageValue | null; icon?: string; eyebrow?: string; title?: string; link?: string }

function Tag({ tile, store, children }: { tile: Tile; store: Store; children: ReactNode }) {
  const photo = tile.image ? '' : undefined
  return tile.link ? (
    <Link href={route(tile.link, store)} className="hero-tile" data-photo={photo}>
      {children}
    </Link>
  ) : (
    <div className="hero-tile" data-photo={photo}>
      {children}
    </div>
  )
}

export default function Hero({ id, settings, store, model }: Props) {
  const style = (model.settings.hero_style as string) || 'side'
  const banners = settings.banners as Banner[]
  const priority = isFirst(model, id)
  const { whatsapp, phone } = contacts(store)
  const first = store.categories[0]
  const talk = settings.cta2_link || whatsapp?.href || phone?.href
  const buttons = { ...settings, cta_link: settings.cta_link || (first ? `/${first.slug}` : '/'), cta2_link: talk, cta2_label: talk ? settings.cta2_label : '' }
  const copy = (settings.eyebrow || settings.title || settings.text) && (
    <div className="hero-copy">
      {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
      {settings.title && <h2>{settings.title}</h2>}
      {settings.text && <p className="lede">{settings.text}</p>}
      <Actions settings={buttons} store={store} />
    </div>
  )
  const attrs = { 'data-style': style, 'data-height': settings.height || 'm', 'data-scheme': settings.scheme || 'contrast' }

  if (style === 'search')
    return (
      <section className="hero" {...attrs}>
        <div className="hero-search wrap" data-art={banners[0] ? 'banner' : 'plumb'}>
          <div className="hero-copy">
            {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
            <h2>{settings.search_title || settings.title}</h2>
            <SearchBox endpoint={model.searchUrl} storeId={store.id} labels={{ placeholder: settings.search_placeholder || 'Busque por produto, marca ou código' }} />
            {store.categories.length > 0 && (
              <nav className="hero-chips" aria-label="Departamentos">
                {store.categories.slice(0, 6).map((category) => (
                  <Link key={category.id} href={`/categoria/${category.slug}`}>
                    {category.name}
                  </Link>
                ))}
              </nav>
            )}
          </div>
          <div className="hero-art">{banners[0] ? <Art banner={banners[0]} store={store} sizes="(min-width: 900px) 40vw, 100vw" priority={priority} portrait /> : <Plumb />}</div>
        </div>
      </section>
    )

  if (style === 'wide')
    return (
      <section className="hero" {...attrs} data-art={banners.length ? 'banner' : 'plumb'} style={{ '--shade': `${settings.overlay ?? 45}%` } as CSSProperties}>
        <div className="hero-wide">
          {banners.length > 0 ? (
            // ponytail: sem troca automática, que pede JavaScript; as setas e os marcadores são os do navegador (::scroll-button), onde houver.
            <ul className="hero-slides rail" tabIndex={banners.length > 1 ? 0 : undefined} aria-label={banners.length > 1 ? 'Banners' : undefined}>
              {banners.map((banner, index) => (
                <li key={banner.id}>
                  <Art banner={banner} store={store} sizes="100vw" priority={priority && index === 0} link={!copy} />
                </li>
              ))}
            </ul>
          ) : (
            <Plumb />
          )}
          {copy && <div className="wrap hero-wide-copy">{copy}</div>}
        </div>
      </section>
    )

  const own = (settings.tiles as Settings[]).filter((tile) => tile.title || tile.image)
  const tiles: Tile[] = [
    ...banners.slice(1, 3).map((banner) => ({ key: `b${banner.id}`, banner })),
    ...own.map((tile, index) => ({ key: `t${index}`, image: tile.image, icon: tile.icon, eyebrow: tile.eyebrow, title: tile.title, link: tile.link })),
  ].slice(0, 2)

  return (
    <section className="hero" {...attrs}>
      <div className="hero-side wrap" data-tiles={tiles.length}>
        <div className="hero-main" data-art={banners[0] ? 'banner' : 'plumb'}>
          {banners[0] ? (
            <Art banner={banners[0]} store={store} sizes="(min-width: 900px) 66vw, 100vw" priority={priority} />
          ) : (
            <>
              <Plumb />
              {copy}
            </>
          )}
        </div>
        {tiles.length > 0 && (
          <ul className="hero-tiles">
            {tiles.map((tile) => (
              <li key={tile.key}>
                {tile.banner ? (
                  <Art banner={tile.banner} store={store} sizes="(min-width: 900px) 33vw, 50vw" />
                ) : (
                  <Tag tile={tile} store={store}>
                    {tile.image && <Image src={tile.image.url} alt={tile.image.alt} fill sizes="(min-width: 900px) 33vw, 50vw" />}
                    {!tile.image && tile.icon && <Icon name={tile.icon} />}
                    <span>
                      {tile.eyebrow && <small>{tile.eyebrow}</small>}
                      {tile.title && <b>{tile.title}</b>}
                    </span>
                    {tile.link && <Icon name="arrow-right" className="icon hero-tile-go" />}
                  </Tag>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

import { Popular } from '@useyampi/store-components/popular'
import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function SearchMain({ settings, model }: Props) {
  const term = model.page === 'listing' ? (model.listing.extra?.q ?? '') : ''
  // Com uma função, o replaceAll não lê "$&" e "$'" do termo como padrões de troca.
  const fill = (text: string | null) => (text ?? '').replaceAll('{busca}', () => term)
  const terms = model.page === 'search-empty' ? model.popular : model.page === 'listing' ? model.listing.popular : undefined
  const popular = settings.show_popular && <Popular title={settings.popular_title} terms={terms ?? []} />

  if (model.page === 'search-empty')
    return (
      <div className="listing">
        <header className="listing-head wrap">
          <h1>Busca</h1>
          <p className="lede">{settings.short_text}</p>
        </header>
        {popular}
      </div>
    )

  return (
    model.page === 'listing' && (
      <ListingView
        model={model}
        listing={{ ...model.listing, title: fill(settings.title) || model.listing.title }}
        settings={{ ...settings, show_subcategories: false }}
        empty={fill(settings.empty_text)}
        after={popular}
      />
    )
  )
}

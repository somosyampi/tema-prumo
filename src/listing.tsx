import { Crumbs } from '@useyampi/store-components/crumbs'
import { FILTERS_ID, FilterBar, Filters } from '@useyampi/store-components/filters'
import { prose } from '@useyampi/store-components/lib/format'
import { plural } from '@useyampi/store-components/lib/labels'
import { SORTS, listingHref, type ListingState, type Sort } from '@useyampi/store-components/lib/routes'
import type { Category } from '@useyampi/store-components/lib/types'
import type { ListingPage, Model } from '@useyampi/storefront-core/model'
import type { ReactNode } from 'react'
import { Products } from './card'
import { Icon, type Settings } from './shared'
import Link from './shims/link'

const ORDER: Sort[] = ['best_sellers', 'newest', 'rating', 'lowest_price', 'highest_price', 'name_asc']
const SORT_ID = 'ordenar'

function findCategory(categories: Category[], slug: string) {
  for (const category of categories) {
    if (category.slug === slug) return { category, parent: null }
    const child = category.children?.data.find((child) => `${category.slug}/${child.slug}` === slug)
    if (child) return { category: child, parent: category }
  }
  return null
}

function pageNumbers(page: number, pages: number) {
  const shown = [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b)
  return shown.flatMap((n, index) => (index && n - shown[index - 1] > 1 ? [null, n] : [n]))
}

type Props = { model: Model; listing: ListingPage; settings: Settings; empty?: string; after?: ReactNode }

export function ListingView({ model, listing, settings, empty, after }: Props) {
  const { state } = listing
  const href = (next: ListingState) => listingHref(listing.base, next, listing.extra)
  const found = listing.context === 'category' ? findCategory(model.store.categories, listing.slug) : null
  const parent = found?.parent ?? found?.category
  const children = settings.show_subcategories ? (parent?.children?.data ?? []) : []
  const filters = (model.settings.listing_filters as string) || 'sidebar'
  const facets =
    filters === 'hidden' ? [] : listing.facets.filter(({ param }) => (settings.filter_brands || !param.startsWith('brand')) && (settings.filter_categories || !param.startsWith('categor')))
  const filtering = Object.values(state.filters ?? {}).flat().length
  const options: [Sort | undefined, string][] = [[undefined, 'Relevância'], ...ORDER.filter((sort) => settings[`sort_${sort}`]).map((sort): [Sort, string] => [sort, SORTS[sort]])]
  const current = options.find(([sort]) => sort === state.sort_by)?.[1] ?? options[0][1]
  const description = settings.show_description && listing.description && state.page === 1 ? prose(listing.description, 2) : null
  const side = facets.length > 0 && filters === 'sidebar'
  const columns = Math.min(Number(settings.columns) || 4, side ? 4 : 6)
  const mobile = Number(settings.columns_mobile) || 2
  // ponytail: 24 por página, o tamanho que a plataforma pede; se ele mudar, a faixa erra até o modelo trazê-lo.
  const first = (state.page - 1) * 24 + 1
  const last = first + listing.products.length - 1

  return (
    <div className="listing-shell">
      {/* Fora da área que a plataforma troca: a vista escolhida fica ao filtrar e ao paginar. */}
      <input type="radio" name="vista" id="vista-grade" className="view-input" defaultChecked={settings.view !== 'list'} aria-label="Ver em grade" />
      <input type="radio" name="vista" id="vista-lista" className="view-input" defaultChecked={settings.view === 'list'} aria-label="Ver em lista" />
      <div data-yampi-listing="" className="listing" data-filters={facets.length ? filters : 'hidden'}>
        <header className="listing-head wrap">
          {settings.show_breadcrumbs && <Crumbs trail={found?.parent ? [{ name: found.parent.name, href: `/${found.parent.slug}` }] : []} current={listing.title} siteUrl={listing.siteUrl} />}
          <div className="listing-title">
            <h1>{listing.title}</h1>
            {settings.show_count && listing.total > 0 && <p className="listing-count">{plural('{count} produto', '{count} produtos', listing.total)}</p>}
          </div>
          {description && settings.description_position === 'top' && <div className="prose listing-intro" dangerouslySetInnerHTML={{ __html: description }} />}
          {parent && children.length > 0 && (
            <nav aria-label="Subcategorias" className="chips">
              <a href={`/${parent.slug}`} aria-current={found?.parent ? undefined : 'page'}>
                Tudo em {parent.name}
              </a>
              {children.map((child) => (
                <a key={child.id} href={`/${parent.slug}/${child.slug}`} aria-current={child.id === found?.category.id ? 'page' : undefined}>
                  {child.name}
                </a>
              ))}
            </nav>
          )}
        </header>

        {filters === 'top' && facets.length > 0 && (
          <div className="listing-topbar wrap">
            <FilterBar facets={facets} state={state} base={listing.base} extra={listing.extra} />
          </div>
        )}

        <div className="listing-bar wrap" hidden={!listing.products.length && !filtering}>
          {facets.length > 0 && (
            <button className="filter-toggle" popoverTarget={FILTERS_ID}>
              <Icon name="sliders" />
              Filtrar
              {filtering > 0 && <span className="filter-count">{filtering}</span>}
            </button>
          )}
          {listing.products.length > 0 && (
            <p className="listing-range">
              {first}–{last} de {listing.total}
            </p>
          )}
          <div className="sort">
            <button className="sort-toggle" popoverTarget={SORT_ID}>
              <span className="sort-label">Ordenar:</span> {current}
              <Icon name="chevron-down" />
            </button>
            <div id={SORT_ID} popover="auto" className="sort-menu">
              <p className="sort-title">Ordenar por</p>
              <ul>
                {options.map(([sort, label]) => (
                  <li key={label}>
                    <Link href={href({ ...state, sort_by: sort, page: 1 })} aria-current={sort === state.sort_by ? 'true' : undefined}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="view-toggle" aria-hidden="true">
            <label htmlFor="vista-grade" title="Grade">
              <Icon name="grid" />
            </label>
            <label htmlFor="vista-lista" title="Lista">
              <Icon name="list" />
            </label>
          </div>
        </div>

        <div className="listing-body wrap">
          <Filters
            facets={facets}
            state={state}
            base={listing.base}
            extra={listing.extra}
            total={listing.total}
            open={settings.filters_open === 'all' ? undefined : Number(settings.filters_open)}
            exclusive={settings.filters_exclusive}
          />

          <div className="listing-results">
            {listing.products.length > 0 ? (
              <Products products={listing.products} model={model} columns={columns} mobile={mobile} eager={mobile} />
            ) : (
              <div className="empty">
                <Icon name="search" />
                <p>{empty || 'Nenhum produto encontrado.'}</p>
                {filtering > 0 && (
                  <Link href={href({ sort_by: state.sort_by, page: 1 })} className="button button-secondary">
                    Limpar filtros
                  </Link>
                )}
              </div>
            )}

            {listing.pages > 1 && (
              <nav aria-label="Paginação" className="pagination">
                {state.page > 1 ? (
                  <Link href={href({ ...state, page: state.page - 1 })} rel="prev" className="page-step">
                    <Icon name="arrow-right" className="icon flip" />
                    <span>Anterior</span>
                  </Link>
                ) : (
                  <span />
                )}
                <ol>
                  {pageNumbers(state.page, listing.pages).map((page, index) => (
                    <li key={page ?? `gap-${index}`}>
                      {page === null ? (
                        <span className="page-gap">…</span>
                      ) : (
                        <Link href={href({ ...state, page })} aria-current={page === state.page ? 'page' : undefined} aria-label={`Página ${page}`}>
                          {page}
                        </Link>
                      )}
                    </li>
                  ))}
                </ol>
                {state.page < listing.pages ? (
                  <Link href={href({ ...state, page: state.page + 1 })} rel="next" className="page-step">
                    <span>Próxima</span>
                    <Icon name="arrow-right" />
                  </Link>
                ) : (
                  <span />
                )}
              </nav>
            )}
          </div>
        </div>

        {description && settings.description_position !== 'top' && <section className="prose listing-about wrap" dangerouslySetInnerHTML={{ __html: description }} />}
        {after}
      </div>
    </div>
  )
}

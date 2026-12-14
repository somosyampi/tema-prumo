import { CartButton } from '@useyampi/store-components/cart'
import { SearchBox } from '@useyampi/store-components/search'
import { contacts, departmentIcon, Icon, route, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const CART_LABELS = { open_one: 'Abrir carrinho, {count} item', open_other: 'Abrir carrinho, {count} itens' }
const MENU = 'departamentos'

export default function Header({ settings, store, model }: Props) {
  const global = model.settings
  const style = (global.header_style as string) || 'tiers3'
  const { phone, whatsapp, cnpj } = contacts(store)
  const pages = store.pages
  const help = settings.help ? (whatsapp?.href ?? phone?.href ?? (pages[0] ? `/atendimento/${pages[0].slug}` : null)) : null
  const promotions = settings.promotions !== false ? store.promotions : []
  const links = (settings.links as Settings[]).filter((link) => link.label && link.link)
  const departments = store.categories.slice(0, Number(settings.departments ?? 6))
  const menuLabel = settings.menu_label || 'Todos os departamentos'
  const logo = (
    <Link href="/" className="logo">
      {store.logo_url ? <Image src={store.logo_url} alt={store.name} fill sizes="280px" loading="eager" /> : store.name}
    </Link>
  )
  const service = [
    settings.service_phone !== false && phone && (
      <a key="phone" href={phone.href}>
        <Icon name="phone" />
        {phone.label}
      </a>
    ),
    settings.service_whatsapp !== false && whatsapp && (
      <a key="whatsapp" href={whatsapp.href} target="_blank" rel="noopener nofollow">
        <Icon name="chat" />
        WhatsApp {whatsapp.label}
      </a>
    ),
    settings.service_cnpj !== false && cnpj && <span key="cnpj">CNPJ {cnpj}</span>,
    ...(settings.service_pages !== false
      ? pages.slice(0, 3).map((page) => (
          <Link key={page.slug} href={`/atendimento/${page.slug}`}>
            {page.name}
          </Link>
        ))
      : []),
  ].filter(Boolean)

  return (
    <header className="site-header" data-style={style} data-sticky={global.header_sticky !== false || undefined} data-transparent={global.header_transparent || undefined}>
      {style === 'tiers3' && (settings.service_text || service.length > 0) && (
        <div className="service-bar">
          <div className="wrap">
            {settings.service_text && <p className="service-note">{settings.service_link ? <Link href={route(settings.service_link, store)}>{settings.service_text}</Link> : settings.service_text}</p>}
            {service.length > 0 && (
              <ul className="service-links">
                {service.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <div className="header-main">
        <div className="header-row wrap">
          <button className="icon-button menu-toggle" popoverTarget={MENU} aria-label="Abrir menu">
            <Icon name="menu" />
          </button>
          {logo}
          {style === 'compact' && (
            <button className="dept-button" popoverTarget={MENU}>
              <Icon name="grid" />
              <span>Departamentos</span>
            </button>
          )}
          <div className="header-search">
            <SearchBox
              endpoint={model.searchUrl}
              storeId={store.id}
              complete={settings.search_complete !== false}
              popular={settings.search_popular !== false}
              terms={settings.search_terms?.split('\n')}
              labels={{ placeholder: settings.search_placeholder || 'Busque por produto, marca ou código', ...(settings.search_title && { top: settings.search_title }) }}
            />
          </div>
          <div className="header-tools">
            {help && (
              <a className="tool tool-help" href={help} {...(help.startsWith('https://') && { target: '_blank', rel: 'noopener nofollow' })}>
                <Icon name="headset" />
                <span>
                  <small>{settings.help_hint}</small>
                  <b>{settings.help_label}</b>
                </span>
              </a>
            )}
            {settings.account_link && (
              <Link className="tool tool-account" href={route(settings.account_link, store)}>
                <Icon name="user" />
                <span>
                  <small>{settings.account_hint}</small>
                  <b>{settings.account_label}</b>
                </span>
              </Link>
            )}
            <CartButton labels={CART_LABELS} />
          </div>
        </div>
      </div>

      {style !== 'compact' && (
        <nav className="dept-bar" aria-label="Departamentos em destaque">
          <div className="wrap">
            <button className="dept-button" popoverTarget={MENU}>
              <Icon name="grid" />
              <span>{menuLabel}</span>
              <Icon name="chevron-down" className="icon dept-chevron" />
            </button>
            <ul className="dept-links">
              {promotions.map((promotion) => (
                <li key={promotion.slug}>
                  <Link href={`/promocao/${promotion.slug}`} data-hot="">
                    {promotion.name}
                  </Link>
                </li>
              ))}
              {links.map((link) => (
                <li key={link.label}>
                  <Link href={route(link.link, store)} data-hot={link.highlight || undefined}>
                    {link.label}
                  </Link>
                </li>
              ))}
              {departments.map((category) => (
                <li key={category.id}>
                  <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      <nav id={MENU} popover="auto" className="mega" data-menu={global.menu_style || 'panel'} aria-label={menuLabel}>
        <div className="mega-head">
          <p className="mega-title">{menuLabel}</p>
          <button className="icon-button" popoverTarget={MENU} popoverTargetAction="hide" aria-label="Fechar menu">
            <Icon name="close" />
          </button>
        </div>
        <ul className="mega-list">
          {store.categories.map((category) => {
            const children = category.children?.data ?? []
            return (
              <li key={category.id} className="mega-item">
                <Link href={`/categoria/${category.slug}`} className="mega-dept">
                  <Icon name={departmentIcon(category.name)} />
                  <span>{category.name}</span>
                  {children.length > 0 && <Icon name="chevron-right" className="icon mega-arrow" />}
                </Link>
                <div className="mega-panel">
                  <p className="mega-panel-title">{category.name}</p>
                  {children.length > 0 && (
                    <ul>
                      {children.map((child) => (
                        <li key={child.id}>
                          <Link href={`/categoria/${category.slug}/${child.slug}`}>{child.name}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link href={`/categoria/${category.slug}`} className="more">
                    Ver tudo em {category.name}
                    <Icon name="arrow-right" />
                  </Link>
                  <Icon name={departmentIcon(category.name)} className="icon mega-mark" />
                </div>
              </li>
            )
          })}
          {promotions.map((promotion) => (
            <li key={promotion.slug} className="mega-item">
              <Link href={`/promocao/${promotion.slug}`} className="mega-dept" data-hot="">
                <Icon name="percent" />
                <span>{promotion.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        {settings.pages !== false && pages.length > 0 && (
          <ul className="mega-pages">
            {pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}

import { Payments } from '@useyampi/store-components/payments'
import { contacts, Icon, type Props } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

const NETWORKS: Record<string, string> = { instagram: 'Instagram', facebook: 'Facebook', youtube: 'YouTube', tiktok: 'TikTok', pinterest: 'Pinterest', twitter: 'X' }

export default function Footer({ settings, store, model }: Props) {
  const style = (model.settings.footer_style as string) || 'columns'
  const info = contacts(store)
  const whatsapp = settings.whatsapp !== false ? info.whatsapp : null
  const phone = settings.phone !== false ? info.phone : null
  const email = settings.email !== false ? info.email : null
  const profiles = Object.entries(NETWORKS).flatMap(([network, label]) => {
    const url = settings[network] !== false ? store.company.social?.[`${network}_url`] : null
    return url ? [{ network, label, url }] : []
  })
  const company = settings.company !== false ? [info.name, info.cnpj && `CNPJ ${info.cnpj}`, info.address].filter(Boolean) : []
  const logo = (
    <Link href="/" className="footer-logo">
      {store.logo_url && settings.logo !== false ? <Image src={store.logo_url} alt={store.name} fill sizes="220px" /> : store.name}
    </Link>
  )
  const social = profiles.length > 0 && (
    <ul className="social" aria-label="Redes sociais">
      {profiles.map((profile) => (
        <li key={profile.network}>
          <a href={profile.url} target="_blank" rel="noopener" aria-label={profile.label} className="icon-button">
            <Icon name={profile.network} />
          </a>
        </li>
      ))}
    </ul>
  )
  const pages = store.pages.length > 0 && (
    <nav aria-label="Atendimento" className="footer-col">
      <h2>{settings.pages_title || 'Atendimento'}</h2>
      <ul>
        {store.pages.map((page) => (
          <li key={page.slug}>
            <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  )
  const reach = [
    whatsapp && { icon: 'chat', label: `WhatsApp ${whatsapp.label}`, href: whatsapp.href, external: true },
    phone && { icon: 'phone', label: phone.label, href: phone.href },
    email && { icon: 'mail', label: email, href: `mailto:${email}` },
  ].filter(Boolean) as { icon: string; label: string; href: string; external?: boolean }[]

  return (
    <footer className="site-footer" data-style={style}>
      {style === 'service' && (
        <div className="footer-help">
          <div className="wrap">
            <div className="footer-help-text">
              <Icon name="headset" />
              <div>
                <h2>{settings.help_title}</h2>
                {settings.help_text && <p>{settings.help_text}</p>}
              </div>
            </div>
            {(reach.length > 0 || store.pages[0]) && (
              <div className="footer-help-actions">
                {reach.map((item, index) => (
                  <a key={item.href} href={item.href} className={index ? 'button button-secondary' : 'button'} {...(item.external && { target: '_blank', rel: 'noopener nofollow' })}>
                    <Icon name={item.icon} />
                    {item.label}
                  </a>
                ))}
                {!reach.length && (
                  <Link href={`/atendimento/${store.pages[0].slug}`} className="button">
                    {store.pages[0].name}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {style === 'compact' ? (
        <div className="footer-compact wrap">
          {logo}
          {store.pages.length > 0 && (
            <nav aria-label="Atendimento">
              <ul>
                {store.pages.map((page) => (
                  <li key={page.slug}>
                    <Link href={`/atendimento/${page.slug}`}>{page.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {reach.length > 0 && (
            <ul className="footer-reach">
              {reach.map((item) => (
                <li key={item.href}>
                  <a href={item.href} {...(item.external && { target: '_blank', rel: 'noopener nofollow' })}>
                    <Icon name={item.icon} />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {social}
        </div>
      ) : (
        <div className="footer-grid wrap">
          <div className="footer-brand">
            {logo}
            {settings.description !== false && store.description && <p>{store.description}</p>}
            {company.length > 0 && (
              <p className="footer-company">
                {company.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            )}
            {social}
          </div>

          {settings.categories !== false && store.categories.length > 0 && (
            <nav aria-label="Departamentos no rodapé" className="footer-col">
              <h2>{settings.categories_title || 'Departamentos'}</h2>
              <ul>
                {store.categories.map((category) => (
                  <li key={category.id}>
                    <Link href={`/categoria/${category.slug}`}>{category.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {pages}

          {(reach.length > 0 || settings.hours) && (
            <div className="footer-col">
              <h2>{settings.contact_title || 'Fale com a gente'}</h2>
              <ul className="footer-reach">
                {reach.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} {...(item.external && { target: '_blank', rel: 'noopener nofollow' })}>
                      <Icon name={item.icon} />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              {settings.hours && <p className="footer-hours">{settings.hours}</p>}
            </div>
          )}
        </div>
      )}

      <div className="footer-bottom wrap">
        {settings.payments !== false && store.payments.length > 0 && <Payments payments={store.payments} />}
        <p className="footer-legal">
          © {new Date().getFullYear()} {store.name}
          {style === 'compact' &&
            company.map((item) => (
              <span key={item}> · {item}</span>
            ))}
        </p>
      </div>
    </footer>
  )
}

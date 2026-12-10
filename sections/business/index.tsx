import { Block, contacts, Icon, route, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function Business({ settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.title)
  const info = contacts(store)
  const link = settings.cta_link ? route(settings.cta_link, store) : (info.whatsapp?.href ?? info.phone?.href ?? null)
  const company = settings.company !== false && (info.name || info.cnpj) ? [info.name, info.cnpj && `CNPJ ${info.cnpj}`].filter(Boolean).join(' · ') : null

  return (
    <Block settings={settings} name="business">
      <div className="business-grid wrap" data-layout={settings.layout || 'split'}>
        <div className="business-copy">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text && <p className="lede">{settings.text}</p>}
          {link && settings.cta_label && (
            <Link href={link} className="button" {...(link.startsWith('https://') && { target: '_blank', rel: 'noopener nofollow' })}>
              <Icon name="headset" />
              {settings.cta_label}
            </Link>
          )}
          {company && <p className="business-company">{company}</p>}
        </div>
        {items.length > 0 && (
          <ul className="business-items">
            {items.map((item, index) => (
              <li key={index}>
                <Icon name={item.icon} />
                <h3>{item.title}</h3>
                {item.text && <p>{item.text}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Block>
  )
}

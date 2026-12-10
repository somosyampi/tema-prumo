import { Icon, route, withPayment, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

export default function TrustBar({ settings, store }: Props) {
  const items = (settings.items as Settings[]).flatMap((item) => {
    const title = withPayment(item.title, store)
    return title ? [{ ...item, title, text: withPayment(item.text, store) }] : []
  })
  if (!items.length) return null

  return (
    <section className="trust" data-scheme={settings.scheme || 'surface'} data-pad={settings.padding || 'none'} data-style={settings.style || 'strip'} aria-label="Vantagens da loja">
      <ul className="wrap" data-count={items.length}>
        {items.map((item, index) => {
          const content = (
            <>
              <Icon name={item.icon} />
              <span>
                <b>{item.title}</b>
                {item.text && <small>{item.text}</small>}
              </span>
            </>
          )
          return <li key={index}>{item.link ? <Link href={route(item.link, store)}>{content}</Link> : content}</li>
        })}
      </ul>
    </section>
  )
}

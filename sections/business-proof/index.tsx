import { Block, contacts, Icon, type Props, type Settings } from '../../src/shared'

export default function BusinessProof({ settings, store }: Props) {
  const checks = (settings.checks as Settings[]).filter((check) => check.text)
  const stats = (settings.stats as Settings[]).filter((stat) => stat.value)
  const info = contacts(store)
  const facts =
    settings.company !== false
      ? ([
          ['Razão social', info.name],
          ['CNPJ', info.cnpj],
          ['Endereço', info.address],
          ['WhatsApp', info.whatsapp?.label],
          ['Telefone', info.phone?.label],
          ['E-mail', info.email],
        ].filter(([, value]) => value) as [string, string][])
      : []

  return (
    <Block settings={settings} name="business-proof">
      <div className="proof-grid wrap" data-facts={facts.length ? '' : undefined}>
        <div className="proof-copy">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          {settings.text && <p className="lede">{settings.text}</p>}
          {checks.length > 0 && (
            <ul className="proof-checks">
              {checks.map((check, index) => (
                <li key={index}>
                  <Icon name="check" />
                  {check.text}
                </li>
              ))}
            </ul>
          )}
          {stats.length > 0 && (
            <ul className="proof-stats">
              {stats.map((stat, index) => (
                <li key={index}>
                  <b>{stat.value}</b>
                  {stat.label && <span>{stat.label}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
        {facts.length > 0 && (
          <div className="proof-card">
            <p className="proof-card-title">
              <Icon name="building" />
              {store.name}
            </p>
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </Block>
  )
}

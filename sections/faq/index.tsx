import { Block, Icon, Intro, More, Rich, route, type Props, type Settings } from '../../src/shared'

export default function Faq({ id, settings, store }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <Block settings={settings} name="faq">
      <div className="faq-grid wrap" data-layout={settings.layout || 'side'}>
        <Intro settings={settings} link={settings.link_label && <More href={route(settings.link, store)} label={settings.link_label} />} />
        <div className="faq-list">
          {items.map((item, index) => (
            // `name` igual em todos: o navegador fecha uma pergunta ao abrir outra.
            <details key={index} name={`faq-${id}`}>
              <summary>
                <span className="faq-n">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.question}</h3>
                <Icon name="plus" />
              </summary>
              <Rich value={item.answer} />
            </details>
          ))}
        </div>
      </div>
    </Block>
  )
}

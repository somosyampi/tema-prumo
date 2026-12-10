import { Block, Intro, Rich, type Props, type Settings } from '../../src/shared'

export default function TechFaq({ settings, model }: Props) {
  const asked =
    settings.questions !== false && (model.page === 'product' || model.page === 'landing')
      ? model.product.questions
          .filter((question) => question.answer?.message)
          .slice(0, Number(settings.limit) || 4)
          .map((question) => ({ question: question.message, answer: question.answer!.message, from: question.name }))
      : []
  const written = (settings.items as Settings[]).filter((item) => item.question)
  if (!asked.length && !written.length) return null

  return (
    <Block settings={settings} name="tech-faq">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="tech-list" data-layout={settings.layout || 'columns'}>
          {asked.map((item, index) => (
            <li key={`q${index}`}>
              <p className="tech-q">
                <span aria-hidden="true">P</span>
                {item.question}
              </p>
              <div className="tech-a">
                <span aria-hidden="true">R</span>
                <p>{item.answer}</p>
              </div>
              <p className="note">Pergunta de {item.from}, respondida pela loja</p>
            </li>
          ))}
          {written.map((item, index) => (
            <li key={`w${index}`}>
              <p className="tech-q">
                <span aria-hidden="true">P</span>
                {item.question}
              </p>
              <div className="tech-a">
                <span aria-hidden="true">R</span>
                <Rich value={item.answer} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

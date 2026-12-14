import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, Hint, Intro, type Props, type Settings } from '../../src/shared'
import Link from '../../src/shims/link'

type Quote = { rating: number; message: string; name: string; detail: string | null; product: { name: string; slug: string } | null }

export default function Testimonials({ settings, preview }: Props) {
  const written = (settings.items as Settings[]).filter((item) => item.quote).map((item): Quote => ({ rating: Number(item.rating) || 0, message: item.quote, name: item.name || '', detail: item.detail, product: null }))
  const reviews = (settings.reviews as ReviewValue[]).map((review): Quote => ({ rating: review.rating, message: review.message, name: review.name, detail: null, product: review.product }))
  const quotes = [...reviews, ...written]
  if (!quotes.length) return preview && <Hint>Escolha avaliações da loja ou escreva depoimentos reais, com a autorização de quem escreveu.</Hint>

  return (
    <Block settings={settings} name="testimonials">
      <div className="wrap">
        <Intro settings={settings} />
        <ul className="quotes" style={{ '--cols': Math.min(Number(settings.columns) || 3, quotes.length) } as CSSProperties}>
          {quotes.map((quote, index) => (
            <li key={index} className="quote">
              {quote.rating > 0 && <Rating value={quote.rating} />}
              <blockquote>{quote.message}</blockquote>
              <p className="quote-by">
                <strong>{quote.name}</strong>
                {quote.detail && <span>{quote.detail}</span>}
                {quote.product && <Link href={`/produto/${quote.product.slug}`}>{quote.product.name}</Link>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

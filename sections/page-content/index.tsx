import { Crumbs } from '@yampi/store-components/crumbs'
import { Prose } from '@yampi/store-components/prose'
import type { Props } from '../../src/shared'

export default function PageContent({ model }: Props) {
  return (
    model.page === 'content' && (
      <article className="article wrap">
        <Crumbs trail={[]} current={model.content.name} siteUrl={model.siteUrl} />
        <h1>{model.content.name}</h1>
        <Prose html={model.content.html} level={2} />
      </article>
    )
  )
}

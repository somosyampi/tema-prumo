import { plain } from '@useyampi/store-components/lib/format'
import { Block, Hint, Icon, Intro, route, type Props, type Settings } from '../../src/shared'

const FILE = /\.(pdf|dwg|dxf|xlsx?|docx?|zip|stp|step)(?:[?#]|$)/i

type File = { label: string; url: string; kind: string }

function linked(html: string | null): File[] {
  if (!html) return []
  return [...html.matchAll(/<a\b[^>]*?href=(["'])(https:\/\/[^"']+)\1[^>]*>([\s\S]*?)<\/a>/gi)].flatMap(([, , href, text]) => {
    const url = href.replaceAll('&amp;', '&')
    const kind = url.match(FILE)?.[1]
    if (!kind) return []
    return [{ label: plain(text) || decodeURIComponent(url.split(/[?#]/)[0].split('/').pop() ?? 'Arquivo'), url, kind: kind.toUpperCase() }]
  })
}

export default function ProductDownloads({ settings, store, model, preview }: Props) {
  if (model.page !== 'product' && model.page !== 'landing') return null
  const { description, specifications } = model.product
  const own = settings.from_product !== false ? [...linked(description), ...linked(specifications)] : []
  const fixed = (settings.links as Settings[]).filter((link) => link.label && link.url).map((link): File => ({ label: link.label, url: route(link.url, store), kind: link.kind || 'Arquivo' }))
  const files = [...own, ...fixed].filter((file, index, all) => all.findIndex((other) => other.url === file.url) === index)
  if (!files.length) return preview && <Hint>Ponha links para PDF na descrição ou nas especificações do produto, ou adicione arquivos fixos nesta seção.</Hint>

  return (
    <Block settings={settings} name="product-downloads">
      <div className="wrap downloads-grid">
        <Intro settings={settings} />
        <ul className="downloads">
          {files.map((file) => (
            <li key={file.url}>
              <a href={file.url} target="_blank" rel="noopener">
                <Icon name="doc" />
                <span>
                  <b>{file.label}</b>
                  <small>{file.kind}</small>
                </span>
                <Icon name="download" className="icon downloads-go" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

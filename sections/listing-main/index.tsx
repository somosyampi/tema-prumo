import { ListingView } from '../../src/listing'
import type { Props } from '../../src/shared'

export default function ListingMain({ settings, model }: Props) {
  return model.page === 'listing' && <ListingView model={model} listing={model.listing} settings={settings} />
}

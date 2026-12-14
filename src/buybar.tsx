import { OFFER_ID } from '@useyampi/store-components/lib/landing'
import { brl } from '@useyampi/store-components/lib/format'
import { Price } from '@useyampi/store-components/price'
import type { ProductPage } from '@useyampi/storefront-core/model'
import Image from './shims/image'

type Props = { product: ProductPage; text?: string; button: string; installments?: boolean; pix?: boolean; position?: string }

export function BuyBar({ product, text, button, installments = true, pix = true, position = 'bottom' }: Props) {
  const photo = product.images[0]
  const parcels = installments ? product.prices.installments?.data?.text : null
  const cash = pix && product.prices.pix && product.prices.pix.discount_percent > 0 ? product.prices.pix.price : null

  return (
    <div className="buy-bar" data-position={position}>
      <div className="buy-bar-row wrap">
        {photo && (
          <span className="buy-bar-photo">
            <Image src={photo.url} alt="" width={56} height={56} />
          </span>
        )}
        <p className="buy-bar-name">{text || product.name}</p>
        <div className="buy-bar-price">
          <Price prices={product.prices} />
          {(cash || parcels) && <p className="note">{cash ? `${brl(cash)} no Pix` : `ou ${parcels}`}</p>}
        </div>
        <a href={`#${OFFER_ID}`} className="button buy-bar-go">
          {button}
        </a>
      </div>
    </div>
  )
}

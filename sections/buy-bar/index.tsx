import { BuyBar } from '../../src/buybar'
import type { Props } from '../../src/shared'

export default function BuyBarSection({ settings, model }: Props) {
  if (model.page !== 'landing') return null

  return <BuyBar product={model.product} text={settings.text} button={settings.button || 'Comprar agora'} installments={settings.installments} pix={settings.pix} position={(model.settings.lp_bar as string) || 'bottom'} />
}

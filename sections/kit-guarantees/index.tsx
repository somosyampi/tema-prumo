import { LandingGuarantees } from '@useyampi/store-components/landing-guarantees'
import { Icon, type Props } from '../../src/shared'

export default function KitGuarantees({ settings, model }: Props) {
  if (model.page !== 'landing') return null

  return (
    <div className="lp-guarantees wrap" data-style={model.settings.lp_guarantees || 'cards'}>
      <LandingGuarantees settings={settings} icon={(name) => <Icon name={name} />} />
    </div>
  )
}

import { LandingCountdown } from '@useyampi/store-components/landing-countdown'
import type { Props } from '../../src/shared'

export default function KitCountdown({ settings, model }: Props) {
  if (model.page !== 'landing') return null

  return (
    <div className="lp-countdown" data-style={model.settings.lp_countdown || 'bar'}>
      <div className="wrap">
        <LandingCountdown settings={settings} />
      </div>
    </div>
  )
}

import { LandingVisitors } from '@useyampi/store-components/landing-visitors'
import type { Props } from '../../src/shared'

export default function KitVisitors({ settings, model }: Props) {
  if (model.page !== 'landing') return null

  return (
    <div className="lp-visitors wrap">
      <LandingVisitors settings={settings} />
    </div>
  )
}

import type { Banner } from '@useyampi/store-components/lib/home'
import { Actions, Art, Block, exampleBanner, isFirst, Rich, type Props } from '../../src/shared'

export default function ImageText({ id, settings, store, model, preview }: Props) {
  const banner: Banner | undefined = settings.banners[0] ?? (preview ? exampleBanner(-1) : undefined)

  return (
    <Block settings={settings} name="image-text">
      <div className="image-text-grid wrap" data-flip={settings.flip || undefined} data-ratio={settings.ratio} data-media={banner ? undefined : 'none'}>
        {banner && (
          <div className="image-text-media">
            <Art banner={banner} store={store} sizes="(min-width: 900px) 50vw, 100vw" priority={isFirst(model, id)} portrait={settings.ratio === 'portrait'} />
          </div>
        )}
        <div className="image-text-body">
          {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
          {settings.title && <h2>{settings.title}</h2>}
          <Rich value={settings.text} />
          <Actions settings={settings} store={store} />
        </div>
      </div>
    </Block>
  )
}

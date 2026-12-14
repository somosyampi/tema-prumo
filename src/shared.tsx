import type { Banner } from '@useyampi/store-components/lib/home'
import type { RichText as RichValue } from '@useyampi/store-components/lib/rich-text'
import { toRoute } from '@useyampi/store-components/lib/routes'
import { whatsappUrl } from '@useyampi/store-components/topbar'
import { Prose } from '@useyampi/store-components/prose'
import { RichText } from '@useyampi/store-components/rich-text'
import type { Model, Store } from '@useyampi/storefront-core/model'
import type { SectionProps } from '@useyampi/storefront-core/sections'
import type { CSSProperties, ReactNode } from 'react'
import { ICONS } from './icons'
import { getImageProps } from './shims/image'
import Link from './shims/link'

export type Settings = Record<string, any>
export type Props = SectionProps<Settings>

export const EXAMPLE_IMAGE = '/_yampi/tema/placeholder.svg'
export const exampleBanner = (id: number): Banner => ({ id, name: '', link: null, image_url: EXAMPLE_IMAGE, mobile_image_url: null, dimensions: null })

// A primeira seção da página é a que costuma ter o maior elemento da tela (LCP): só ela carrega a imagem sem esperar.
export const isFirst = (model: Model, id: string) => model.sections[0]?.id === id

export const route = (link: string | null | undefined, store: Store) => toRoute(link || '/', store.base_url)

export function Hint({ children }: { children: ReactNode }) {
  return <p className="hint">{children}</p>
}

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const d = ICONS[name]
  if (!d) return null

  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

export function Rich({ value }: { value: string | RichValue | null }) {
  if (!value?.length) return null
  return typeof value === 'string' ? <Prose html={value} /> : <RichText value={value} />
}

export function Block({ settings, name, children, style }: { settings: Settings; name: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <section className={`block ${name}`} data-scheme={settings.scheme || 'bg'} data-pad={settings.padding || 'm'} style={style}>
      {children}
    </section>
  )
}

export function Intro({ settings, link, center }: { settings: Settings; link?: ReactNode; center?: boolean }) {
  const { eyebrow, title, text } = settings
  if (!eyebrow && !title && !text && !link) return null

  return (
    <header className="intro" data-align={center || settings.align === 'center' ? 'center' : undefined}>
      <div className="intro-text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2>{title}</h2>}
        {typeof text === 'string' ? text && <p className="lede">{text}</p> : <Rich value={text} />}
      </div>
      {link}
    </header>
  )
}

export function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="more">
      {label}
      <Icon name="arrow-right" />
    </Link>
  )
}

export function Actions({ settings, store }: { settings: Settings; store: Store }) {
  const buttons = [
    { label: settings.cta_label, link: settings.cta_link, className: 'button' },
    { label: settings.cta2_label, link: settings.cta2_link, className: 'button button-secondary' },
  ].filter((button) => button.label)
  if (!buttons.length) return null

  return (
    <div className="actions">
      {buttons.map((button) => (
        <Link key={button.className} href={route(button.link, store)} className={button.className}>
          {button.label}
        </Link>
      ))}
    </div>
  )
}

const PORTRAIT = { width: 800, height: 1000 }
const WIDE = { width: 1440, height: 640 }

const size = (banner: Banner, art: 'desktop' | 'mobile', fallback: { width: number; height: number }) => ({
  width: Math.round(Number(banner.dimensions?.[art].width)) || fallback.width,
  height: Math.round(Number(banner.dimensions?.[art].height)) || fallback.height,
})

type ArtProps = { banner: Banner; store: Store; sizes: string; priority?: boolean; className?: string; link?: boolean; portrait?: boolean }

export function Art({ banner, store, sizes, priority = false, className, link = true, portrait = false }: ArtProps) {
  const common = { alt: banner.name, sizes, loading: priority ? 'eager' : 'lazy', fetchPriority: priority ? 'high' : undefined } as const
  const desktop = getImageProps({ ...common, src: banner.image_url, ...size(banner, 'desktop', portrait ? PORTRAIT : WIDE) }).props
  const mobile = banner.mobile_image_url && getImageProps({ ...common, src: banner.mobile_image_url, ...size(banner, 'mobile', PORTRAIT) }).props

  const picture = (
    <picture className={className}>
      {mobile && <source media="(max-width: 699px)" srcSet={mobile.srcSet ?? mobile.src} sizes={sizes} width={mobile.width} height={mobile.height} />}
      <img {...desktop} />
    </picture>
  )

  return link && banner.link ? <Link href={route(banner.link, store)}>{picture}</Link> : picture
}

export function payment({ payment_methods }: Store) {
  const card = payment_methods.find((method) => method.type === 'credit_card')?.installments as { interest_free?: number; min_value?: number | string } | null | undefined
  return {
    pix: payment_methods.find((method) => method.type === 'pix')?.discount_percent ?? 0,
    parcels: card?.interest_free ?? 0,
    minParcel: Number(card?.min_value) || 0,
  }
}

export function withPayment(text: string | null | undefined, store: Store) {
  if (!text) return null
  const { pix, parcels } = payment(store)
  const values: Record<string, number> = { parcelas: parcels > 1 ? parcels : 0, pix }
  let missing = false
  const filled = text.replace(/\{(parcelas|pix)\}/g, (_, key: string) => {
    if (!values[key]) missing = true
    return String(values[key])
  })
  return missing ? null : filled
}

export const cnpj = (digits: string) => digits.replace(/\D/g, '').replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5')

export function contacts({ company }: Store) {
  const phone = company.phone?.number ? { label: company.phone.formated_number, href: `tel:+55${company.phone.number.replace(/\D/g, '')}` } : null
  const whatsapp = company.whatsapp?.number ? { label: company.whatsapp.formated_number, href: whatsappUrl(company.whatsapp) } : null
  return { phone, whatsapp, email: company.email || null, cnpj: company.cnpj ? cnpj(company.cnpj) : null, name: company.razao_social || null, address: company.address?.full_address || null }
}

const DEPARTMENTS: [RegExp, string][] = [
  [/ferrament|furadeir|parafusadeir|serra/i, 'drill'],
  [/el[ée]tric|energia|cabo|fio/i, 'bolt'],
  [/ilumina|l[âa]mpad|lumin/i, 'bulb'],
  [/hidr[áa]ulic|encanament|torneira|metais|banheir/i, 'drop'],
  [/pintura|tinta/i, 'roller'],
  [/seguran[çc]a|epi|prote[çc]/i, 'helmet'],
  [/constru|material|cimento|argamassa|alvenaria|piso|revestiment/i, 'brick'],
  [/fixa[çc]|parafuso|porca|prego/i, 'nut'],
  [/medi[çc]|trena|n[íi]vel/i, 'ruler'],
  [/auto|carro|ve[íi]cul|moto/i, 'car'],
  [/jardim|jardinagem|planta/i, 'leaf'],
  [/climatiza|ar[- ]condicionado|ventila/i, 'snow'],
  [/eletr[ôo]nic|inform[áa]tic|tecnologia/i, 'chip'],
  [/casa|utilidade|cozinha|lar/i, 'home'],
  [/m[áa]quina|equipament|industri/i, 'gear'],
  [/oferta|promo|liquida/i, 'percent'],
]

export const departmentIcon = (name: string) => DEPARTMENTS.find(([pattern]) => pattern.test(name))?.[1] ?? 'package'

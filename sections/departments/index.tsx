import { https } from '@useyampi/store-components/lib/home'
import type { Category } from '@useyampi/store-components/lib/types'
import type { CategoryValue, ImageValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Block, departmentIcon, Icon, Intro, type Props, type Settings } from '../../src/shared'
import Image from '../../src/shims/image'
import Link from '../../src/shims/link'

type Department = { id: number; name: string; slug: string; icon: string; cover: string | null; children: Category[] }

export default function Departments({ settings, store, model }: Props) {
  const style = (model.settings.categories_style as string) || 'icons'
  const all = store.categories.flatMap((category) => [{ ...category, path: category.slug }, ...(category.children?.data ?? []).map((child) => ({ ...child, path: `${category.slug}/${child.slug}` }))])
  const find = (id: number) => all.find((category) => category.id === id)
  const chosen = (settings.items as Settings[]).flatMap((item): Department[] => {
    const category = item.category as CategoryValue | null
    const found = category && find(category.id)
    if (!category || !found) return []
    const image = item.image as ImageValue | null
    const cover = image?.url ?? found.category_cover
    return [{ id: found.id, name: found.name, slug: found.path, icon: item.icon && item.icon !== 'auto' ? item.icon : departmentIcon(found.name), cover: cover ? https(cover) : null, children: found.children?.data ?? [] }]
  })
  const departments: Department[] = chosen.length
    ? chosen
    : store.categories.map((category) => ({ id: category.id, name: category.name, slug: category.slug, icon: departmentIcon(category.name), cover: category.category_cover ? https(category.category_cover) : null, children: category.children?.data ?? [] }))
  if (!departments.length) return null
  const columns = Number(settings.columns) || 6
  const limit = Number(settings.children ?? 5)

  return (
    <Block settings={settings} name="departments">
      <div className="wrap">
        <Intro
          settings={settings}
          link={
            settings.link_label && (
              <button className="more" popoverTarget="departamentos">
                {settings.link_label}
                <Icon name="arrow-right" />
              </button>
            )
          }
        />
        <ul className="dept-grid" data-style={style} style={{ '--cols': Math.min(columns, Math.max(departments.length, 3)) } as CSSProperties}>
          {departments.map((department) => (
            <li key={department.id}>
              <Link href={`/categoria/${department.slug}`} className="dept-tile">
                {style === 'cards' && (
                  <span className="dept-photo" data-empty={department.cover ? undefined : ''}>
                    {department.cover ? <Image src={department.cover} alt="" fill sizes={`(min-width: 900px) ${Math.round(100 / columns)}vw, 45vw`} /> : <Icon name={department.icon} />}
                  </span>
                )}
                {style !== 'cards' && <Icon name={department.icon} />}
                <span className="dept-name">{department.name}</span>
                {style === 'icons' && department.children.length > 0 && <span className="dept-count">{department.children.length} categorias</span>}
              </Link>
              {style === 'list' && department.children.length > 0 && (
                <ul className="dept-children">
                  {department.children.slice(0, limit).map((child) => (
                    <li key={child.id}>
                      <Link href={`/categoria/${department.slug}/${child.slug}`}>{child.name}</Link>
                    </li>
                  ))}
                  {department.children.length > limit && (
                    <li>
                      <Link href={`/categoria/${department.slug}`} className="dept-all">
                        Ver tudo
                      </Link>
                    </li>
                  )}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

import Link from 'next/link'
import { resolveImageUrl } from '@/lib/images'
import type { Category } from '@shared/types/category'

/**
 * Microupier category tabs, from sites/microupier.html (`.tabs` / `.tab`):
 * pills inside ONE WHITE TRACK on a 1.5px ink edge, washing to the glass when
 * pointed at, and the current one filled SOLID INK with its count in the
 * ORANGE.
 *
 * 16.57:1 and 5.80:1 — the two strongest pairs on the site, spent here on
 * purpose, because this is the one control that changes what is below it and
 * it has to be unmistakable which pill is on. It is also the only place the
 * orange appears above the fold on a light ground, and it appears there as a
 * GROUND with ink on it, which is the only thing that colour is allowed to
 * be on this site.
 *
 * THEY SCROLL SIDEWAYS INSIDE THE TRACK, which is the mockup's own
 * (`.tabs{flex-wrap:nowrap;overflow-x:auto}`). The track is the reason: a
 * 999px rail four rows tall is not a rail. Seven pills at ~150px come to
 * about 1050px, so at this page's 1240px measure the whole set sits in the
 * track UNSCROLLED, and the scroll only engages on a narrow window or a
 * phone, where a horizontal swipe inside an obvious track is a gesture people
 * already have. `no-scrollbar` hides the bar; the track's own edge is what
 * says there is more.
 *
 * THE MOCKUP'S COUNTRY SELECT IS NOT HERE. Its filter row opens with an "All
 * Countries" dropdown driven by a hard-coded `geo` field on each casino in
 * its demo data. The API has countries, but nothing scopes a casino LIST by
 * one — /countries/<slug> is its own page with its own rules — so a select
 * here would either do nothing or quietly filter on a field that does not
 * mean what its label says. The regions appear on each specimen instead.
 *
 * The tabs NAVIGATE rather than filter in place: always the canonical
 * /categories/<slug> route. The query forms (`/?category=`,
 * `/casinos?category=`) are 301'd to it at the edge (lib/seo/redirects.ts), so
 * linking either would spend a redirect per visitor and crawl budget on URLs
 * that resolve elsewhere.
 */
export default function CategoryNav({
  categories,
  selected,
}: {
  categories: Category[]
  selected: string
}) {
  return (
    <nav aria-label="Casino categories" className="mb-9">
      <ul className="tab-track no-scrollbar flex flex-nowrap gap-1 overflow-x-auto p-1" role="list">
        {categories.map((c) => {
          const active = c.slug === selected
          /*
           * EQUAL TABS: `flex-1` carries a ZERO basis, so every tab is sized by
           * the row rather than by its own label — one set of filters instead of
           * a row of differently sized buttons. `basis-auto` (the previous rule)
           * put each tab's own content back as its starting width, which is what
           * made them unequal.
           *
           * `whitespace-nowrap` on the tab keeps the floor at the longest label,
           * so a row too wide for the page scrolls in its track rather than
           * squashing a label out of its own tab.
           */
          return (
            <li key={c.id} className="flex flex-1">
              <Link
                href={`/categories/${c.slug}`}
                aria-current={active ? 'page' : undefined}
                className={`tab flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap px-4 text-[14.5px] font-semibold ${
                  active ? 'tab-on' : ''
                }`}
              >
                {/* The category's own icon, as in the Casinos menu. A plain <img>:
                    next/image refuses SVG. alt="" because the label names it. */}
                {c.logo_path && (
                  <img src={resolveImageUrl(c.logo_path)!} alt="" width={16} height={16} className="h-4 w-4 shrink-0" />
                )}
                <span>{c.name}</span>
                {typeof c.casinos_count === 'number' && (
                  /* The mockup's `.tab .n`: the count in a 22px disc beside
                     the label. Both its colours live in globals.css beside
                     `.tab-on`, for the same layering reason the active tab
                     does — a `bg-*` here would lose to the unlayered `.tab`
                     and win over nothing. */
                  <span className="tab-count grid h-[22px] min-w-[22px] place-items-center px-1.5 text-[12px] tabular-nums">
                    {c.casinos_count}
                  </span>
                )}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

import Link from 'next/link'
import { resolveImageUrl } from '@/lib/images'
import { COPY } from '@/constants/copy'
import type { BonusSection } from '@/lib/api'

/**
 * The catch-all heading, which the mix deliberately leaves out.
 *
 * Every offer not filed under a real type lands under "Special Offers", so it
 * is not a type at all — it is the whole area, already reachable from the nav
 * and the offers page. Hidden here rather than in the admin: the admin's
 * "Shown" switch would also remove it from the menu and the sections.
 */
export const CATCH_ALL_SLUG = 'special-offers'

/**
 * THE SAMPLES — `.samples` / `.sample` in sites/microupier.html.
 *
 * Each bonus type is a full PILL with a round glass dot at its left holding a
 * line drawing of what is in it, the type's name beside that, and how many
 * offers it holds underneath. The whole pill inverts to SOLID INK when it is
 * pointed at, and the dot goes ORANGE with it — the one place on this site
 * where two things change colour together, which is why it is spent on the
 * block a reader is most likely to be scanning rather than reading.
 *
 * A PILL and not a card, which is this block's whole difference from the
 * specimen bench above it: a sample is a label on a tray, not a thing on a
 * slide. It is also the only element on the site where the ink is a FILL
 * outside the current tab.
 *
 * THE COUNT IS VISIBLE TEXT, not a screen-reader aside. On most of the
 * sibling sites it is a chip the eye can skip; here it is the one piece of
 * information that tells a reader which sample is worth opening, so it is set
 * as words — "4 offers" — under the name, as the mockup draws it.
 *
 * This component renders NO HEADING. The section's head — its title and
 * kicker — is drawn by the page's own `SectionHead`, and a second <h2>
 * carrying the same id as that one is a duplicate id, not a heading.
 *
 * Each sample opens that type's own page. The counts are the SITE's — active,
 * claimable, owned by a casino attached here — resolved server-side. Renders
 * nothing when the site has no Bonus area or every type is empty.
 */
export default function BonusCategoryNav({ sections }: { sections: BonusSection[] }) {
  const types = sections.filter((section) => section.slug !== CATCH_ALL_SLUG)
  if (types.length === 0) return null

  return (
    <ul
      className="btypes grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3.5"
      role="list"
    >
      {types.map((section) => (
        <li key={section.id} className="flex min-w-0">
          <Link href={`/bonuses/${section.slug}`} className="btype flex w-full items-center gap-3.5 px-[18px] py-4">
            {/* What is in the sample — the mockup's `.sample .dot`: a 42px
                glass disc holding a 22px line drawing. A plain <img> for an
                uploaded mark: next/image refuses SVG. alt="" because the name
                beside it says the type.

                THE DISC IS DRAWN EITHER WAY, unlike the siblings that drop
                their plate behind an uploaded icon — here the disc is not a
                background for the glyph, it is the sample's own container,
                and it is what turns orange on hover. An uploaded mark simply
                sits in it at 22px like the line drawing does. */}
            <span aria-hidden className="btype-ic h-[42px] w-[42px] shrink-0">
              {section.icon_path ? (
                <img src={resolveImageUrl(section.icon_path)!} alt="" width={22} height={22} className="h-[22px] w-[22px] object-contain" />
              ) : (
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-[22px] w-[22px]">
                  <rect x="3" y="8" width="14" height="9" />
                  <path d="M2 5h16v3H2zM10 5v12M10 5c-2-3-5-2-4 0M10 5c2-3 5-2 4 0" />
                </svg>
              )}
            </span>

            <span className="min-w-0">
              <b className="block text-[17px] font-bold leading-[1.15] tracking-[-0.01em] [overflow-wrap:anywhere]">
                {section.name}
              </b>
              <span className="btype-ct block text-[12.5px] tabular-nums">
                {section.offers_count}{' '}
                {section.offers_count === 1 ? COPY.bonusCategory.countOne : COPY.bonusCategory.countMany}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

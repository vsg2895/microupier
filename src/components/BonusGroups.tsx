import Link from 'next/link'
import { COPY } from '@/constants/copy'
import SpecialOfferCard, { OFFER_GRID } from '@/components/SpecialOfferCard'
import type { BonusSection } from '@/lib/api'

/**
 * The home page's "Bonuses, Up Close": one SUBHEAD per sample over a grid of
 * that sample's slides — the mockup's `.subh` + `.offers`.
 *
 * THE SUBHEAD IS A RULED LABEL, not a card's head band: the sample's name in
 * the reading face, with a 1px INK rule at 30% running from the end of the
 * words to the right margin and the "see more" link at the end of that line.
 * The mockup draws the rule with `.subh::after{flex:1;height:1px;opacity:.3}`;
 * it is a real flex child here, which is the same thing and can carry a
 * `bg-*` token.
 *
 * No card around a group, which is where this differs from most of the
 * network — the siblings wrap each type in a card with a coloured head band.
 * It cannot work here: the page itself is already a ruled grid and a slide is
 * already a bordered card, so a container round three of them would be a
 * third rectangle inside a fourth. The rule IS the container.
 *
 * It is FAINT rather than full ink, which the two heavier siblings are not:
 * on graph paper a solid 2px rule reads as a correction to the grid rather
 * than as a label's underline.
 *
 * The count is resolved server-side over the unlimited set, so it is the
 * number of offers of this kind on the whole site rather than the number of
 * slides under it. It is `sr-only` here: the sample in the section above
 * prints it as words, and a figure beside a label that is itself beside a
 * rule is three objects on one line.
 *
 * Every sample's slides are in the server HTML, and each group keeps the
 * `#bonus-<slug>` anchor the sample pills land on.
 */
export default function BonusGroups({ sections }: { sections: BonusSection[] }) {
  if (sections.length === 0) return null

  return (
    <div className="flex flex-col gap-14">
      {sections.map((section) => (
        <section
          key={section.id}
          id={`bonus-${section.slug}`}
          aria-labelledby={`bonus-${section.slug}-heading`}
          className="scroll-mt-28"
        >
          <div className="mb-[18px] flex flex-wrap items-center gap-x-3.5 gap-y-2">
            <h3
              id={`bonus-${section.slug}-heading`}
              className="lbl min-w-0 text-[13px] text-ink-soft [overflow-wrap:anywhere]"
            >
              {section.name}
              <span className="sr-only">
                {' '}— showing {section.offers.length} of {section.offers_count}{' '}
                {section.offers_count === 1 ? COPY.bonusCategory.countOne : COPY.bonusCategory.countMany}
              </span>
            </h3>
            {/* The rule, from the end of the words to the link. `min-w-6` so
                it never collapses to nothing on a narrow row. */}
            <span aria-hidden className="h-px min-w-6 flex-1 bg-ink/30" />
            <Link
              href={`/bonuses/${section.slug}`}
              className="inline-flex min-h-11 flex-none items-center text-[15px] font-semibold text-brand underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              {COPY.home.seeMore}
              <span className="sr-only"> {section.name}</span>{' '}
              <span aria-hidden className="ml-1.5">→</span>
            </Link>
          </div>
          {section.description && (
            <p className="mb-6 max-w-[640px] text-[15.5px] text-ink-soft">{section.description}</p>
          )}
          <div className={OFFER_GRID}>
            {section.offers.map((offer) => (
              <SpecialOfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

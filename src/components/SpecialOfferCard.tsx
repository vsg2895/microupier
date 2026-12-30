import Link from 'next/link'
import Image from 'next/image'
import { resolveImageUrl } from '@/lib/images'
import { Stars } from '@/components/CasinoCard'
import { COPY } from '@/constants/copy'
import type { SpecialOffer } from '@shared/types/specialOffer'

/**
 * The grid the slides sit in — the mockup's `.offers`:
 * `minmax(min(100%,350px),1fr)` with a 20px gutter.
 *
 * THE CARD IS CAPPED AT 560px, and the cap is on the CARD rather than on the
 * track. A bonus type holding a single offer was being given the whole 1192px
 * row — a 96px label and two short lines stranded in a slide five times wider
 * than anything on it — and the obvious fix, a definite max on the track,
 * made it worse in the other direction: `auto-fit` counts its repetitions
 * from a definite max, so `minmax(350px, 560px)` would pin every grid on the
 * site to two columns. With `1fr` the count still comes from the 350px
 * minimum, three slides share a wide row as they should, and a lone one
 * simply stops at 560.
 *
 * `offer-grid` stays in the class list: it is the hook the `:nth-child` cycles
 * in globals.css hang off on the sibling sites, and keeping the name means a
 * caller can be moved between sites unchanged.
 */
export const OFFER_GRID = 'offer-grid grid grid-cols-1 gap-5 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,350px),1fr))]'

/**
 * THE SLIDE LABEL'S THREE TINTS — the mockup's
 * `SLAB = ['#BFEBD6','#C9D6FF','#FFD2BD']`: the mint, a periwinkle and a
 * peach. All three are PALE on purpose, because a slide label is written on:
 * ink on them is 12.68, 11.83 and 11.17 to one, and none of them would carry
 * white text at all.
 *
 * THE COLOUR IS RHYTHM AND CARRIES NO MEANING, and it is chosen from the
 * offer's own SLUG rather than from `:nth-child`, which is what the mockup
 * does. The reason: these grids are `auto-fit`, the API's ordering changes
 * whenever an offer is hidden, and a slide that changes colour between the
 * home page and /special-offers reads as a property of the offer that keeps
 * moving. From the slug it is the same slide everywhere.
 *
 * FNV-1a rather than the `h * 31 + c` polynomial: these slugs share long
 * suffixes, a 31-multiply keeps that structure in its low bits, and on a
 * sibling a whole bonus type came out with three identical labels in a row —
 * which reads as the colour MEANING something when it is meant to carry
 * nothing at all. `Math.imul` because the multiply has to wrap at 32 bits.
 */
const SLAB_TONES = ['#bfebd6', '#c9d6ff', '#ffd2bd'] as const

function slabTone(slug: string): string {
  let h = 2166136261
  for (let i = 0; i < slug.length; i += 1) {
    h ^= slug.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return SLAB_TONES[Math.abs(h) % 3]
}

/** Up to two initials, for a casino with no logo artwork. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

/**
 * An offer card for the listing grids — `.offer` in sites/microupier.html.
 *
 * A MICROSCOPE SLIDE: a white card on a 1.5px ink edge led by a coloured
 * frosted LABEL down its left side, carrying a round roundel and the bonus
 * type set small in the reading face. See `.o-kind` in globals.css.
 *
 * It is the quietest object on the site and that is correct: a slide is a
 * carrier, and what matters is what is mounted on it. The three label tints
 * are pale, the roundel is an empty ring, and the only thing with any weight
 * is the figure in the body.
 *
 * THE ORDER INSIDE IT IS THE SITE'S ORDER: whose offer it is and which
 * sample, what it is called, the figure, how it places, and only then the way
 * in — because the decision is made above the button, not at it.
 *
 * `logo` IS STILL ACCEPTED and deliberately NOT USED. A casino page passes
 * its own logo down because the offers it lists arrive without their casino
 * attached, and every sibling's card has a picture well to put it in. This
 * card has a slide label where that well would be, so there is nowhere for it
 * to go — and dropping the prop from the signature would break three call
 * sites for nothing. It stays in the type and out of the layout.
 */
export default function SpecialOfferCard({ offer }: { offer: SpecialOffer; logo?: string | null }) {
  const casinoName = offer.casino?.name ?? ''
  const kind = offer.bonus_category_name ?? 'Bonus'
  const tone = slabTone(offer.slug)
  // EVERY bonus type carries a Claim. It used to be the Special Offers type
  // alone, which meant a Free Spins or Cashback bonus with a perfectly good
  // link rendered no way to take it. Where the button GOES is decided below:
  // the offer's own link when it has one, else the offer's page, where the
  // terms and the operator are.
  const claimable = true

  return (
    <article className="offer grid max-w-[560px] grid-cols-[76px_minmax(0,1fr)] min-[26rem]:grid-cols-[96px_minmax(0,1fr)]">
      {/* THE SLIDE LABEL. `--c` is set inline because it is per-offer data,
          not a theme value — see slabTone above. `aria-hidden`: the kind is
          printed again in the kicker beside it. */}
      <div
        aria-hidden
        className="o-kind flex flex-col items-center justify-center gap-2 px-1.5 py-3 text-center"
        style={{ ['--c' as string]: tone }}
      >
        <i className="h-[34px] w-[34px]" />
        <span className="lbl text-[11px] leading-[1.2] tracking-[0.04em] [overflow-wrap:anywhere]">{kind}</span>
      </div>

      <div className="flex min-w-0 flex-col gap-1.5 px-5 py-5 sm:px-[22px]">
        {/* Whose offer it is, and which sample — the mockup's `.by`, which
            names the casino alone. The kind is added because the label beside
            it is `aria-hidden` and because this card also appears ungrouped
            on /special-offers, where nothing else says what sort of bonus it
            is. */}
        <p className="lbl min-w-0 text-[12.5px] tracking-[0.04em] text-muted [overflow-wrap:anywhere]">
          {casinoName ? `${casinoName} · ${kind}` : kind}
        </p>

        <h3 className="font-display text-[24px] leading-[1.12] text-ink [overflow-wrap:anywhere]">
          <Link href={`/special-offers/${offer.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {offer.title}
          </Link>
        </h3>

        {offer.bonuses && (
          <p className="text-[15.5px] font-semibold text-brand [overflow-wrap:anywhere]">{offer.bonuses}</p>
        )}

        {/* THE RATING, only when there IS one. An offer whose rating has
            never been set comes back as 0, and five empty stars beside a
            "0.0 / 5" does not read as "unrated" — it reads as rated zero,
            which is a worse claim than saying nothing. The mockup prints five
            filled stars on every offer regardless; this prints the figure the
            record actually holds, or nothing. */}
        {offer.rating > 0 && (
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Stars rating={offer.rating} />
            <span aria-hidden className="mono text-[13px] text-ink tabular-nums">
              {offer.rating.toFixed(1)}/5
            </span>
          </p>
        )}

        {/* THE FOOT — the mockup's `.o-foot`: the T&Cs line at the left and
            the way in at the right, wrapping to two rows when the slide is
            narrow.

            `relative z-10` lifts the control over the heading's stretched
            link, or the card-wide hit area would swallow it. */}
        <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-2">
          <p className="mono text-[12px] text-muted">T&amp;Cs apply · 18+</p>
          {claimable ? (
            offer.affiliate_url ? (
              <a
                href={offer.affiliate_url}
                target="_blank"
                rel="nofollow sponsored noopener" data-offer-id={offer.id}
                className="btn-or btn-xs"
              >
                {COPY.specialOffers.claim}
                <span className="sr-only"> — {offer.title}</span>
              </a>
            ) : (
              // No affiliate URL of its own: the offer's page is the only place
              // that can lead to the operator. An internal link, so no sponsored rel.
              <Link href={`/special-offers/${offer.slug}`} className="btn-or btn-xs">
                {COPY.specialOffers.claim}
                <span className="sr-only"> — {offer.title}</span>
              </Link>
            )
          ) : (
            <Link
              href={`/special-offers/${offer.slug}`}
              className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-brand underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              Inspect offer
              <span className="sr-only"> — {offer.title}</span>
              <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}

/**
 * An offer as a row inside a group: the logo, whose offer it is, its name and
 * amount, and on the right the way in. The whole row opens the offer (the
 * title link is stretched over it) and takes the page ground on hover.
 *
 * The SAME Claim rule as the card: Claim only for the Special Offers type —
 * to the casino when the offer has a link, to its own page when it has none.
 * Any other type shows "Details →".
 *
 * `heading` is the title's level: `h4` under a group card's `h3` (the home
 * page), `h3` where the rows sit straight under a section's `h2`.
 */
/**
 * `cta` renames the row's call to action for ONE caller — the offer page's
 * "More offers" list, which passes the admin's `more_card_cta`. Everywhere
 * else the row keeps its own word, because that key belongs to that section.
 */
export function OfferRow({ offer, logo: logoOverride, heading: Heading = 'h4', cta }: { offer: SpecialOffer; logo?: string | null; heading?: 'h3' | 'h4'; cta?: string }) {
  const logo = logoOverride ?? resolveImageUrl(offer.casino?.image_path ?? offer.image_path)
  // EVERY bonus type carries a Claim. It used to be the Special Offers type
  // alone, which meant a Free Spins or Cashback bonus with a perfectly good
  // link rendered no way to take it. Where the button GOES is decided below:
  // the offer's own link when it has one, else the offer's page, where the
  // terms and the operator are.
  const claimable = true
  const kicker = offer.casino?.name ?? offer.bonus_category_name ?? ''

  return (
    <li className="of relative grid grid-cols-[52px_minmax(0,1fr)] items-center gap-x-4 gap-y-2.5 border-b border-line px-4 py-4 last:border-b-0 sm:grid-cols-[52px_minmax(0,1fr)_auto] sm:px-5">
      {/* The plate is a small `.clogo` — the same glass lens a specimen card
          gives its logo, at 52px. */}
      <span aria-hidden className="clogo flex h-[52px] w-[52px] items-center justify-center p-2 text-xs font-bold text-ink">
        {logo ? (
          <Image src={logo} alt="" width={104} height={104} sizes="52px" className="h-full w-full object-contain" />
        ) : (
          initials(kicker || offer.title)
        )}
      </span>
      <div className="min-w-0">
        {kicker && <p className="lbl text-[12px] text-muted">{kicker}</p>}
        <Heading className="font-display mt-0.5 text-[19px] leading-[1.15] text-ink [overflow-wrap:anywhere]">
          <Link href={`/special-offers/${offer.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {offer.title}
          </Link>
        </Heading>
        {offer.bonuses && <p className="text-[15px] font-semibold text-brand [overflow-wrap:anywhere]">{offer.bonuses}</p>}
      </div>
      <div className="relative z-10 col-span-2 flex items-center justify-end gap-3 sm:col-span-1">
        {claimable ? (
          offer.affiliate_url ? (
            <a href={offer.affiliate_url} target="_blank" rel="nofollow sponsored noopener" data-offer-id={offer.id} className="btn-or btn-xs btn-flat">{cta ?? 'Claim'}</a>
          ) : (
            // No affiliate URL of its own: the offer's page is the only place
            // that can lead to the operator. An internal link, so no sponsored rel.
            <Link href={`/special-offers/${offer.slug}`} className="btn-or btn-xs btn-flat">{cta ?? 'Claim'}</Link>
          )
        ) : (
          <span aria-hidden className="inline-flex items-center text-[14px] font-bold text-brand">Details →</span>
        )}
      </div>
    </li>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { resolveImageUrl } from '@/lib/images'
import { COPY } from '@/constants/copy'
import type { CasinoWithAttachment } from '@shared/types/casino'

/** How many regions a specimen names before collapsing the rest into a count. */
const REGIONS_SHOWN = 3

/**
 * Exported so an offer slide shows the same stars a specimen does.
 *
 * `--color-gold` is #B83E0C, A DEEP ORANGE, not the mockup's #FF6A2B. That
 * value is **2.86:1 on white and 2.58 on the paper** — under even the 3:1 a
 * graphic needs — and the mockup gives it the stars. At that ratio a filled
 * star and an empty one are the same pale mark on a white card, which is the
 * one thing a star row has to do. The deep orange measures 5.63 on white,
 * 5.08 on the paper and 4.80 on the glass, so the FIGURE printed beside the
 * stars clears 4.5 on every ground they appear on too.
 *
 * The bright orange is still everywhere on this site — it is simply a FILL:
 * the button, the leader's badge, the current tab's count, the hero's eyebrow
 * dot, the 18+ ring. Ink on it is 5.80:1.
 *
 * THE EMPTY STAR NEEDS ITS OWN VALUE (#828A85, 3.55 / 3.20 / 3.02), because
 * the mockup tells a filled star from an empty one by GLYPH (★ against ☆)
 * where this network's shared `Stars` tells them apart by colour.
 */
export function Stars({ rating, onDark = false }: { rating: number; onDark?: boolean }) {
  // `Math.round` rather than a partial star: the ratings are whole or half
  // numbers and a half-filled glyph at 15px reads as a rendering fault.
  const filled = Math.round(rating)
  const on = onDark ? 'text-accent' : 'text-gold'
  const off = onDark ? 'text-night-line' : 'text-star-empty'

  return (
    <span
      className="inline-flex items-center tracking-[1px] text-[15px] leading-none"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < filled ? on : off} aria-hidden>
          ★
        </span>
      ))}
    </span>
  )
}

/**
 * A SPECIMEN CODE, derived from the casino's own slug — the mockup's
 * `Specimen · ${slug.toUpperCase().slice(0,6)}`.
 *
 * From the SLUG and never from the row's position, which is the same rule the
 * suits and stub tones follow on the siblings: a code that changed when the
 * ordering changed would be a reference number that refers to nothing. The
 * slug never changes either, because it is in the public API path.
 *
 * Non-alphanumerics are dropped before slicing, so `7-bit-casino` reads
 * `7BITCA` rather than `7-BIT-`.
 */
function specimenCode(slug: string): string {
  return slug.replace(/[^a-z0-9]/gi, '').toUpperCase().slice(0, 6) || 'SAMPLE'
}

/**
 * The bench the specimens sit on — the mockup's `.list`: three across, two at
 * 1100px, one at 640px, with a 24px gutter.
 */
export const CASINO_LIST = 'grid grid-cols-1 gap-6 min-[40rem]:grid-cols-2 min-[69rem]:grid-cols-3'

/**
 * A casino as A SPECIMEN CARD — `.sp` in sites/microupier.html.
 *
 * A white card on a 1.5px ink edge and a 20px corner, lifting 4px into a soft
 * navy blur on hover. Top to bottom: a mono header line carrying the
 * SPECIMEN CODE and, on the leader, its badge; the operator's logo centred in
 * a 150px OBJECTIVE LENS; the name; the rating; the bonus on a mint
 * MEASUREMENT panel with a ruler along its bottom edge; the regions; and the
 * two buttons.
 *
 * Everything on it is centred, which is what an object under observation is —
 * and it is the opposite of the two light sites either side of this one in
 * the network, where a card is a left-aligned run of facts.
 *
 * ── The lens, and the one thing the mockup got lucky on ───────────────────
 *
 * `.clogo` is a glass disc with crosshairs and two concentric rings, all
 * drawn with inset shadows on one element — see globals.css. Its ground is
 * the mockup's own pale blue, and that is the lucky case: roughly half the
 * operator artwork in this catalogue is a JPEG with its own WHITE ground
 * baked in, and on a dark disc every one of those renders as a white
 * rectangle in a black circle. Every site in this network that tried a dark
 * plate hit it. On the glass a baked-in white shows only as a slightly
 * brighter patch, which is what a specimen under a lens looks like anyway.
 *
 * ── Two things the mockup draws that are not shipped ──────────────────────
 *
 * ITS `.facts` ROW — "Min. deposit" and "Payout" in two dashed boxes under
 * every measurement. No column in this project holds either, so both would be
 * invented per casino. The slot carries the REGIONS instead, which are real
 * and which are the first reading this site takes: an account opened from a
 * country the terms exclude can be closed at withdrawal.
 *
 * NO RANK NUMERAL, which is the network rule — the `<ol>` order is the
 * ranking. `rank` drives the leader's badge and is `rank === 1` rather than
 * `:first-child`, so page 2 of /casinos does not crown its own first row.
 */
export default function CasinoCard({
  casino,
  rank,
}: {
  casino: CasinoWithAttachment
  rank?: number
}) {
  // The casino's "Image" (logo), NOT the wide "Banner Image" used big on the
  // casino page. Falls back to the banner if there is no Image.
  const image = resolveImageUrl(casino.image_path ?? casino.banner_image)

  const regions = casino.countries ?? []
  const shownRegions = regions.slice(0, REGIONS_SHOWN)
  const extraRegions = regions.length - shownRegions.length
  const isLeader = rank === 1

  return (
    <li className="flex">
      <article className="ccard flex w-full flex-col gap-4 p-[22px]">
        {/* THE HEADER LINE — the specimen code, and the leader's badge at the
            far end of it. */}
        <p className="lbl flex min-h-[26px] items-center justify-between gap-3 text-[12px] text-muted">
          <span className="truncate">
            {COPY.casinos.specimenLabel} · {specimenCode(casino.slug)}
          </span>
          {isLeader && (
            <span className="flag lbl flex-none px-[11px] py-[5px] text-[12px] tracking-[0.04em]">
              {COPY.casinos.topPick}
            </span>
          )}
        </p>

        {/* THE OBJECTIVE LENS. A fixed 150px disc at every width: operator
            artwork runs from square to wide banner, and a lens that sized
            itself to each file would make one card's logo 70px and the next
            one's 150. */}
        <div className="clogo mx-auto mt-0.5 h-[150px] w-[150px] p-[22px]">
          {image ? (
            <Image
              src={image}
              alt={`${casino.name} logo`}
              width={212}
              height={212}
              sizes="150px"
              className="relative z-[1] max-h-[70px] w-full object-contain"
            />
          ) : (
            /* No artwork: the operator's name on a white chip over the
               crosshairs, which is the mockup's own fallback and reads as a
               label stuck to the slide. */
            <span className="clogo-name font-display max-w-full px-2.5 py-2 text-center text-[20px] leading-none text-ink [overflow-wrap:break-word]">
              {casino.name}
            </span>
          )}
        </div>

        <h3 className="cc-name font-display text-center text-[26px] text-ink [overflow-wrap:anywhere] sm:text-[30px]">
          {/* `inline-flex min-h-11`: the name IS a way into the review, and at
              30px its link box was 30px tall — well under the 44px tap
              target. A floor, not a fixed height, so a two-line operator name
              still grows the box. */}
          <Link href={`/casinos/${casino.slug}`} className="inline-flex min-h-11 items-center justify-center">
            {casino.name}
          </Link>
        </h3>

        <p className="-mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <Stars rating={casino.rating} />
          {/* The figure, always. A rating is the one place this design asks a
              colour to carry a VALUE, and a number beside it means the colour
              never has to. */}
          <span aria-hidden className="mono text-[13.5px] text-ink tabular-nums">
            {casino.rating.toFixed(1)}/5
          </span>
        </p>

        {/* THE MEASUREMENT — the mockup's `.meas`: the bonus figure on the
            mint panel, with the RULER printed along its bottom edge. See
            `.deep-panel` in globals.css: the scale is the mark that says the
            figure above it is a reading taken from somewhere, not a promise
            made here. */}
        {casino.bonuses && (
          <p className="deep-panel px-4 pb-5 pt-3.5">
            <span className="lbl block text-[12px] text-ink-soft">{COPY.casinos.bonusLabel}</span>
            <b className="font-display mt-1 block text-[21px] leading-[1.15] text-ink [overflow-wrap:anywhere]">
              {casino.bonuses}
            </b>
          </p>
        )}

        {/* THE REGIONS, in the slot the mockup gives its two invented facts,
            in the same dashed boxes — `.facts` in globals.css, and the one
            job the hairline has on this site. */}
        {shownRegions.length > 0 && (
          <div className="facts flex flex-wrap justify-center gap-2">
            <span className="sr-only">Accepted countries: </span>
            {shownRegions.map((c) => (
              <span key={c.id} className="mono px-2.5 py-1.5 text-[12.5px] text-ink">
                {c.name}<span className="sr-only">, </span>
              </span>
            ))}
            {extraRegions > 0 && (
              <span className="mono px-2.5 py-1.5 text-[12.5px] text-muted">+{extraRegions} more</span>
            )}
          </div>
        )}

        {/* THE ACTIONS — the mockup's `.sp-act`: two buttons side by side,
            dropping to one column below 420px, pinned to the foot of the card
            by `mt-auto` so every specimen in a row ends on the same line. */}
        <div className="mt-auto grid grid-cols-1 gap-2.5 pt-1 min-[26rem]:grid-cols-2">
          <a
            href={casino.attachment.affiliate_url}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="btn-or btn-sm px-2.5"
          >
            {COPY.casinos.visitCasino}
            <span className="sr-only"> — {casino.name}</span>
          </a>
          <Link href={`/casinos/${casino.slug}`} className="btn-ln btn-sm px-2.5">
            {COPY.casinos.readReview}
            <span className="sr-only"> of {casino.name}</span>
          </Link>
        </div>
      </article>
    </li>
  )
}

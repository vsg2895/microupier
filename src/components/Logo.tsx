import Link from 'next/link'

/**
 * Microupier brand mark, from sites/microupier.html: A MAGNIFYING GLASS WITH
 * A SPECIMEN IN IT.
 *
 * A white lens on a 2.2px navy rim with a handle running off its lower right,
 * and inside it a cobalt disc ringed by a dashed white line with an orange
 * core — a sample seen through the glass, at the moment it comes into focus.
 *
 * It is the brand in one object and it is also the page in miniature: the
 * whole site is this lens enlarged, and the specimen cards each carry the
 * same two rings round their own logos.
 *
 * ── The wordmark's tail inverts on the footer ─────────────────────────────
 *
 * The mockup sets `Micro<i>upier</i>` with the tail in the cobalt, and it
 * overrides that in its own footer (`.ftr .logo-name i{color:var(--mint)}`)
 * for a reason worth keeping: the cobalt is **2.90:1 on the navy**, under
 * even the 3:1 a 27px bold word would need. The tail takes the MINT there,
 * 12.68:1, which is also the footer's own label colour — so the mark reads as
 * the same mark in the footer's palette rather than as a different one.
 *
 * The ARTWORK does not invert: the lens carries its own white fill and navy
 * rim, so the drawing is identical in the header, on the ink footer and on a
 * tab. `onDark` otherwise only moves the focus ring's offset colour and trims
 * the size for the footer.
 *
 * Inlined SVG rather than an image: it renders instantly with no extra
 * request and stays crisp at any size. The artwork is aria-hidden; the Link's
 * name is its visible text.
 */
/*
 * The line under the wordmark, overridable from the admin.
 *
 * A DEFAULT rather than a required prop: Logo is rendered twice in the layout
 * (header and footer) and the two must never drift, and a site whose admin has
 * set nothing — or whose copy endpoint was unreachable — has to go on showing
 * this exact string. `tagline={undefined}` therefore lands here, which is what
 * the layout passes when the field is unset.
 */
const DEFAULT_TAGLINE = 'Casinos, examined closely'

export default function Logo({
  className = '',
  taglineClassName = '',
  onDark = false,
  tagline = DEFAULT_TAGLINE,
}: {
  tagline?: string
  className?: string
  taglineClassName?: string
  onDark?: boolean
}) {
  return (
    <Link
      href="/"
      className={`inline-flex min-h-11 shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        onDark
          ? 'focus-visible:ring-night-accent focus-visible:ring-offset-navy'
          : 'focus-visible:ring-brand focus-visible:ring-offset-cream'
      } ${className}`.trim()}
    >
      <svg
        viewBox="0 0 46 46"
        className={onDark ? 'h-10 w-10 shrink-0' : 'h-[46px] w-[46px] shrink-0'}
        aria-hidden="true"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* The lens, and the handle running off its lower right. */}
        <circle cx="20" cy="20" r="16" fill="#ffffff" stroke="#0f1e3a" strokeWidth="2.2" />
        <path d="M31.5 31.5L42 42" stroke="#0f1e3a" strokeWidth="4.5" strokeLinecap="round" />
        {/* The specimen: a cobalt disc, a dashed white graduation ring, an
            orange core. The dash is drawn ON the disc rather than beside it,
            so the ring reads as a measurement over the sample. */}
        <circle cx="20" cy="20" r="7.5" fill="#2f55f0" />
        <circle
          cx="20"
          cy="20"
          r="7.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeDasharray="3 2.9"
        />
        <circle cx="20" cy="20" r="3" fill="#ff6a2b" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display whitespace-nowrap text-[27px] tracking-[-0.04em] ${
            onDark ? 'text-night-ink' : 'text-ink'
          }`}
        >
          Micro
          {/* MINT on the footer, cobalt on the paper — see the note above. */}
          <i className={`not-italic ${onDark ? 'text-night-accent' : 'text-brand'}`}>upier</i>
        </span>
        {/* The strapline. `aria-hidden`: it is a second, shorter name for the
            same link, and a screen reader announcing both would read the
            brand twice over. */}
        <span
          aria-hidden
          className={`lbl mt-1.5 block text-[10.5px] tracking-[0.1em] ${
            onDark ? 'text-night-faint' : 'text-muted'
          } ${taglineClassName}`.trim()}
        >
          {tagline}
        </span>
        {/* The link's name is its visible text plus this — no aria-label that
            could disagree with what is on screen. */}
        <span className="sr-only"> home</span>
      </span>
    </Link>
  )
}

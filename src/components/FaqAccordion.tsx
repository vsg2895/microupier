type Item = { readonly question: string; readonly answer: string }

/**
 * LAB NOTES — `.faq` / `.fq` in sites/microupier.html.
 *
 * ONE WHITE CARD PER NOTE, each on a 1.5px ink edge with a NOTE NUMBER in the
 * reading face down its left margin, opened by a `+` in a RING that rotates
 * 45° into an × and fills cobalt.
 *
 * A card each rather than one sheet, which is the opposite of the two sites
 * either side of this one in the network — and it is what a page of lab notes
 * IS: separate observations, written at separate times, filed together. The
 * note number is what files them; without it they would be seven loose cards.
 *
 * THE NOTE NUMBER IS HIDDEN BELOW `sm` — the mockup's own
 * `@media(max-width:640px){.fq .q{display:none}}`. At phone width a 64px
 * column of reference numbers is a fifth of the row, spent on something
 * nobody reads, and the question needs every pixel of it.
 *
 * It sits inside the page's `WRAP_NARROW` (840px), because an answer here
 * runs to five or six lines and a 17px paragraph across the full 1240px
 * measure would be about 150 characters a line.
 *
 * Native `<details>`, no client state: every answer is in the server HTML,
 * open or closed — which the FAQPage schema built from the same array needs.
 * `[&::-webkit-details-marker]:hidden` and `list-none` drop the browser's own
 * triangle so only the `+` shows.
 *
 * The first one is open, so the set is never a column of closed cards with
 * nothing to read in it.
 *
 * The note number is `aria-hidden`: it is a filing reference, and a screen
 * reader announcing "note zero four" before every question is reading the
 * furniture.
 */
export default function FaqAccordion({ items }: { items: readonly Item[] }) {
  return (
    <div className="faq-sheet">
      {items.map((item, i) => (
        <details key={item.question} open={i === 0} className="fq group">
          <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_36px] items-center gap-3.5 p-[18px] [&::-webkit-details-marker]:hidden sm:grid-cols-[64px_minmax(0,1fr)_36px] sm:px-[22px] sm:py-5">
            <span aria-hidden className="fq-q hidden text-[12.5px] sm:block">
              NOTE {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="fq-head font-display text-[19px] leading-[1.15] text-ink [overflow-wrap:anywhere] sm:text-[22px]">
              {item.question}
            </h3>
            {/* Decoration: the <summary> already announces its own state. */}
            <span aria-hidden className="pm h-9 w-9 justify-self-end text-[20px] leading-none">
              +
            </span>
          </summary>
          {/* Indented to the question's own left edge from `sm` up — the
              mockup's `padding: 0 72px 22px 100px` — which is what makes the
              answer read as hanging off its question rather than as a second
              paragraph starting at the margin. Flush at phone width, where
              the note column is gone. */}
          <p className="fq-answer px-[18px] pb-5 text-[16px] leading-[1.7] text-ink-soft sm:pb-[22px] sm:pl-[100px] sm:pr-[72px] sm:text-[17px]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  )
}

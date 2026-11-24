import { ImageResponse } from 'next/og'
import { SHARE_IMAGE_ALT } from '@/lib/seo'

/**
 * Dynamic Open Graph / Twitter card image.
 *
 * Until now no og:image existed anywhere while twitter:card was set to
 * `summary_large_image`, so every share of these pages rendered as an empty
 * card — the single most visible SEO/social gap on the site. Generating it here
 * means it can never drift out of sync with the site name, and needs no binary
 * asset committed to the repo.
 *
 * Next.js links this file automatically on the home page only. Every other
 * page sets its own `openGraph`, which REPLACES the layout's (metadata
 * merges shallowly) and drops this card — so those pages restate it via
 * `SHARE_IMAGES` in lib/seo, which also holds the alt text below.
 */
export const alt = SHARE_IMAGE_ALT
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/**
 * THE LENS, at card size.
 *
 * ── Satori has no Bricolage Grotesque and no optical size axis ───────────
 *
 * This card is rendered by Satori, which draws only fonts it is handed as
 * binary data. `next/font/google` fetches the family at build time into
 * `.next` under a hashed name, so there is no stable path to read it from
 * here, and fetching a font over the network inside an image route makes the
 * build depend on a third party being up. An `opsz` axis is beyond it in any
 * case — which is a small irony on a card for a site about what changes when
 * you look closer, and is worth stating rather than pretending otherwise.
 *
 * So the brand signal is THE INSTRUMENT: the magnifying glass drawn large
 * with its specimen in focus, and the graph-paper grid behind everything. The
 * type is whatever Satori has.
 *
 * ── What it does not use ─────────────────────────────────────────────────
 *
 * No `box-shadow` rings (the scope's three-ring stack), no `mask`, no
 * pseudo-elements: Satori renders none of them. The grid is drawn as
 * explicit 1px divs — about fifty of them, which is cheap at build time and
 * is the only way to get a ruled ground into a Satori tree.
 *
 * Every element with more than one child carries an EXPLICIT `display`, which
 * Satori requires and a browser would have defaulted for us.
 */
export default function OpenGraphImage() {
  // The graph paper, 32px as on the page itself.
  const cols = Array.from({ length: Math.ceil(1200 / 32) }, (_, i) => i * 32)
  const rows = Array.from({ length: Math.ceil(630 / 32) }, (_, i) => i * 32)

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
        background: '#f2f4ef',
        color: '#0f1e3a',
        fontFamily: 'Helvetica, Arial, sans-serif',
        padding: '0 76px',
      }}
    >
      {/* THE GRID. One div per rule, which is what Satori can draw. */}
      {cols.map((x) => (
        <div key={`c${x}`} style={{ display: 'flex', position: 'absolute', left: x, top: 0, width: 1, height: 630, background: '#dce2da' }} />
      ))}
      {rows.map((y) => (
        <div key={`r${y}`} style={{ display: 'flex', position: 'absolute', left: 0, top: y, width: 1200, height: 1, background: '#dce2da' }} />
      ))}

      <div style={{ display: 'flex', flexDirection: 'column', width: 620, position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 19,
            fontWeight: 600,
            letterSpacing: 1.6,
            textTransform: 'uppercase',
            color: '#2f55f0',
          }}
        >
          <div style={{ display: 'flex', width: 12, height: 12, borderRadius: 999, background: '#ff6a2b' }} />
          Casino reviews at 100× magnification
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            marginTop: 26,
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: '-0.03em',
          }}
        >
          <span>The small print,&nbsp;</span>
          <span style={{ color: '#2f55f0' }}>made big.</span>
        </div>

        <div style={{ display: 'flex', marginTop: 26, fontSize: 25, lineHeight: 1.4, color: '#3b4760' }}>
          At a glance they are all the same. The differences are a degree smaller.
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 38 }}>
          <div style={{ display: 'flex', width: 40, height: 2, background: '#2f55f0' }} />
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 700, letterSpacing: '-0.04em' }}>
            <span>Micro</span>
            <span style={{ color: '#2f55f0' }}>upier</span>
          </div>
        </div>
      </div>

      {/* THE LENS, drawn as one SVG so the handle keeps its round cap. */}
      <div style={{ display: 'flex', marginLeft: 46, position: 'relative' }}>
        <svg width="340" height="340" viewBox="0 0 46 46">
          <circle cx="20" cy="20" r="16" fill="#ffffff" stroke="#0f1e3a" strokeWidth="2.2" />
          <path d="M31.5 31.5L42 42" stroke="#0f1e3a" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="20" cy="20" r="7.5" fill="#2f55f0" />
          <circle cx="20" cy="20" r="7.5" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="3 2.9" />
          <circle cx="20" cy="20" r="3" fill="#ff6a2b" />
        </svg>
      </div>

      {/* The navy foot, which is where the page ends too. */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 62,
          padding: '0 76px',
          background: '#0f1e3a',
          color: '#aeb8cc',
          fontSize: 21,
        }}
      >
        18+ · Gamble responsibly · microupier.com
      </div>
    </div>,
    size,
  )
}

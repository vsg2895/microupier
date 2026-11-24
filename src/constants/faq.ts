/**
 * Frequently asked questions — the mockup's "Lab notes", each filed on its
 * own white card with a NOTE NUMBER down the left margin.
 *
 * Rendered VISIBLY on the home page and emitted as FAQPage structured data
 * from this same array. Google requires the two to match; markup-only FAQ is a
 * guidelines violation, which is why the page maps over this constant rather
 * than duplicating the text.
 *
 * The wording is unique to this site: these answers are indexable page content,
 * and they are exactly the kind of text an answer engine quotes. Here they
 * argue one thing — that at the distance a casino is designed to be read at
 * they are all the same, and everything that separates them is a degree
 * smaller. Its siblings answer the neighbouring questions (affliliate: what
 * one offer is worth in money; linkshareasale: what a bonus costs;
 * bigbrightday: whether the terms can be read in one go; starspinly: one
 * scale for every operator; rollofjoy: what an offer costs in evenings;
 * bonanzasmile: the catch; slottering: the slot rules; bettingbetway: which
 * casino to trust; gladjackpot: how the money gets out; luckycatsmile: that
 * luck is the wrong word; spinsunny: when you get to read the small print;
 * goodnewsdrop: what changed since last time; avantlinks: what must be true
 * before the link is pressed; baccardrooms: which kind of contract you are
 * walking into) and none of them may be echoed.
 *
 * NOTHING BELOW CLAIMS A FIGURE THIS SITE CANNOT SHOW. The mockup's own first
 * note is "We open real accounts, deposit, claim the bonus and request a
 * withdrawal", and its fifth is "We publish the times we observed". Neither
 * ships in any wording: nothing in this project records a funded account or a
 * timed payment. The SECOND note is written precisely so the answer can say
 * so outright, and the withdrawal note is answered by naming whose commitment
 * the figure actually is.
 *
 * The THIRD note is this site's own, and it is the one no sibling asks: why
 * two casinos that look identical are not. On a site built around
 * magnification, that answer is the product.
 */
export const FAQ_ITEMS = [
  {
    question: 'How do you rank the casinos?',
    answer:
      'On three readings, in the order they decide whether the rest is worth taking. Provenance first: the regulator named in the operator’s footer, checked on that regulator’s own public register, and the list of countries the operator says it accepts — a specimen with no provenance is not a specimen, and an account opened from an excluded country can be closed at withdrawal. Then the reading itself: the wagering multiplier and whether it runs on the bonus alone or on the deposit as well, the maximum stake allowed while clearing it, which games count, and the expiry. Then recovery: the withdrawal methods, the ceilings, the stated processing window and the point at which identity documents are demanded. An operator that publishes all of it plainly places above one that publishes a bigger number.',
  },
  {
    question: 'Do you actually play at these casinos?',
    answer:
      'No, and we will not print a figure we did not read somewhere you can read it too. The laboratory is a way of enlarging what operators publish, not a claim to have run a trial. Everything here comes from pages the operator puts up itself — the promotion page, the bonus terms, the general terms, the cashier page and the regulator’s own register — quoted so it can be checked against the source. That is the method rather than a limitation of it: a site claiming its own deposits and withdrawals is asking to be believed about the one thing nobody else can check, where a published term is a matter of record anyone can go and look at.',
  },
  {
    question: 'Why do two casinos that look the same get different scores?',
    answer:
      'Because at the distance a casino front page is designed to be read at, they are the same page. A few hundred in welcome money, some free spins, a licence badge, a row of payment logos — six operators, one layout. Everything that separates them is a degree smaller. One runs its wagering on the bonus and the next runs it on the deposit and the bonus together, which is the same headline at twice the work. One caps your stake at £5 while you clear it and the next at £2, which decides how long it takes and whether a single spin can void the lot. One pays out to the ceiling per transaction and the next per week. One accepts your country and the next does not. None of that is hidden; it is printed at a size nobody reads at, and enlarging it is the whole job.',
  },
  {
    question: 'Are the bonuses really worth it?',
    answer:
      'Sometimes, and the figure that decides it is never the one in the headline. Read four things first: the multiplier and what it runs on, the maximum stake allowed while clearing, the cap on what may be withdrawn from the bonus, and how long you have. A headline of 100% up to €500 at 25x on the bonus and the same headline at 40x on deposit plus bonus are the same advertisement and roughly three times the work. Those sit next to the offer here, quoted from where the operator published them — and where they are hard to find at all, treat the difficulty itself as a reading.',
  },
  {
    question: 'How quickly can I withdraw a win?',
    answer:
      'That depends on your method and your verification status, and we publish no timings of our own because we have measured none. What we do publish is the window the operator commits to in writing on its own cashier page, together with the ceilings it applies and the point at which it will ask for documents. That is a commitment you could hold it to, which is worth more before you deposit than any average we could quote.',
  },
  {
    question: 'Which casinos are licensed?',
    answer:
      'Every casino on the bench holds a gaming licence, and each review names the regulator so the claim can be checked on that authority’s own register rather than taken on trust. Check the countries as well: a licence is not the same thing as permission for you personally to hold an account, and the list an operator publishes of the places it accepts is the first reading taken here.',
  },
  {
    question: 'Do you earn money from these links?',
    answer:
      'Yes. We may earn a commission when you register through a link on this site, and that is what pays for the reading. It buys nothing else: positions are set editorially, every operator is read against the same three readings, and no operator sees a ranking before you do. It is said here, and under the hero, and again under the three readings, because a site whose whole argument is that the decisive things are printed too small cannot print its own in the footer.',
  },
] as const

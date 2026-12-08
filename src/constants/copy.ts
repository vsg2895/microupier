/**
 * All user-facing and SEO-facing wording for this site.
 *
 * The KEY STRUCTURE is identical across every site in the network — same
 * groups, same keys, same order — so the apps stay interchangeable and a
 * component written for one works on all of them.
 *
 * The WORDS are deliberately unique to this site. That is not decoration: the
 * brands are separate domains serving the same catalogue, and if they shipped
 * the same titles, descriptions and headings, Google would treat them as
 * duplicate content and suppress all but one. Every string that reaches a
 * <title>, a meta description, an <h1>/<h2> or a JSON-LD field must therefore
 * read differently here than on the sibling sites.
 *
 * ── microupier's angle: AT A GLANCE THEY ARE ALL THE SAME ─────────────────
 *
 * Its unit is RESOLUTION — the smallest difference that still matters — and
 * that is the one stance no sibling takes.
 *
 * The thought is this. Open six casino front pages side by side and they are
 * the same page six times: a welcome offer of a few hundred, some free spins,
 * a licence badge, a row of payment logos. At that distance there is nothing
 * to choose between them, which is exactly the distance the industry is
 * designed to be read at. Everything that actually separates one from another
 * is a degree smaller — whether the multiplier runs on the bonus or on the
 * bonus plus the deposit, whether the stake cap is £2 or £5 while clearing,
 * whether the withdrawal ceiling is weekly or per transaction, whether your
 * country is on the list at all. None of it is hidden. It is simply printed
 * at a size nobody reads at.
 *
 * So this site is a laboratory, and its whole job is MAGNIFICATION. A casino
 * is a SPECIMEN with a code; its logo sits in an objective lens; its bonus is
 * a MEASUREMENT on a panel with a ruler printed along the bottom; the top
 * three are observed through a scope with compass ticks; the FAQ is a page of
 * LAB NOTES. The instrument is the argument: nothing here is interpreted,
 * scored differently or spun — it is the operator's own figures, enlarged.
 *
 * The clean lines against the nearest siblings, all of which are close enough
 * to matter: affliliate DECODES one offer and works out what it is worth —
 * this site adds no interpretation at all, it only enlarges; linkshareasale
 * names what a bonus COSTS; bigbrightday asks whether the terms can be read
 * in ONE GO, which is about compression where this is about resolution;
 * starspinly owns one SCALE for every operator, which is about comparing
 * ratings honestly rather than about what is too small to see; spinsunny owns
 * WHEN an operator lets you see a figure. Never write "decoded", "what it's
 * really worth", "the catch", "in one go" or "in daylight" here.
 *
 * ── The laboratory is a metaphor, not a claim ─────────────────────────────
 *
 * The mockup leans on first-person play, and NONE OF IT SHIPS:
 *
 *   "Like a croupier who sees every card, we watch every detail — deposit,
 *   bonus, wagering, withdrawal"; both proof figures ("Real money / tested at
 *   every casino" and "Weekly / terms re-measured"); the lab notes' "We open
 *   real accounts, deposit, claim the bonus and request a withdrawal"; "We
 *   publish the times we observed"; the top bar's "every bonus measured
 *   before it's listed"; and "Every term checked before we list it".
 *
 * This project reads published pages. It does not fund accounts, clear
 * wagering or time withdrawals. A site whose entire claim is that it only
 * ENLARGES what the operator already published cannot be the one that invents
 * a reading, and the three-reading band says so in as many words.
 *
 * Three more mockup elements are absent for the same family of reasons:
 *
 *   - the per-card "Min. deposit" and "Payout" facts, and the glance sheet's
 *     "Avg. payout time: Under 1 hour" — no column in this API holds either,
 *     so both would be invented per casino. The slot carries the REGIONS,
 *     which are real and which are the first reading this site takes;
 *   - the country <select>, because the catalogue filters by category and not
 *     by geography, and a control that silently does nothing is worse than no
 *     control;
 *   - the top bar's "Lab update", which dates a page that is generated once
 *     and would still say it in March.
 *
 * What IS kept, because it claims nothing: the specimen codes, the lens, the
 * ruler, the compass ticks, the note numbers, and "Sharpest pick" as the
 * leader's badge — an editorial label the way a sibling uses "Top pick".
 */

export const COPY = {
  // SEO identity. These three reach the <title>, the meta description and the
  // keywords tag on EVERY page that does not set its own — which is most of
  // them — so they are the strings most likely to be read as duplicate content
  // if a sibling domain ships the same words.
  site: {
    titleTail: 'Casinos Examined Closely',
    description:
      'magnifies the parts of an online casino that decide it and are printed smallest — whether the wagering runs on the bonus or the deposit too, what the stake cap is while clearing, where the withdrawal ceiling sits, and whether your country is on the list.',
    keywords: [
      'casino bonus terms compared in detail',
      'wagering on bonus or deposit plus bonus',
      'max bet while clearing a bonus',
      'casino withdrawal limits and caps',
      'independent casino rankings',
    ],
    // The strapline under the wordmark, in the header and the footer. The
    // mockup's own: three words, and it says what the instrument does.
    editionLabel: 'Casinos, examined closely',
    mastheadStrapline: 'Casinos, examined closely',
    // The wordmark, split so the tail can take the cobalt — the mockup's
    // `Micro<i>upier</i>`. On the ink footer the tail goes MINT, which the
    // mockup also does (`.ftr .logo-name i{color:var(--mint)}`): the cobalt
    // is 2.90:1 on the navy and would be close to invisible there.
    wordmarkHead: 'Micro',
    wordmarkTail: 'upier',
  },
  // ── The top bar ──────────────────────────────────────────────────────────
  // The mockup's strip above the header. Its left-hand line is "Lab update:
  // new casinos under the lens — every bonus measured before it's listed",
  // which dates a statically generated page AND claims a measurement this
  // site does not perform as a gate. Replaced with the one sentence that is
  // true on every build and is also the whole method.
  topBar: {
    note: 'Every figure on this site is the operator’s own, enlarged — quoted from its bonus terms, cashier and licence pages.',
    meta: 'Independent reviews · 18+ only',
  },
  nav: {
    casinos: 'Casinos',
    // The page lists every visible bonus, flat and ungrouped, so the menu says
    // what is behind it. winpalack keeps "Special Offers": its page is the
    // grouped bonus-area view and is a different thing.
    specialOffers: 'Bonuses',
    categories: 'Categories',
    // First row inside the header and footer dropdowns: the parent's own page.
    allCasinos: 'All Casinos',
    allOffers: 'All Offers',
  },
  home: {
    // The heading over the home page's offers — the mockup's own.
    bonus: 'Bonuses, Up Close',
    // The line under it. The mockup's is "Every term checked before we list
    // it", a gate this site does not operate. This says what is on the card.
    bonusesSubtitle:
      'Each one carrying the figure its operator leads with — and, wherever the operator states it, what that figure is measured against.',
    seeMore: 'See more',
    seeAllBonuses: 'See All Bonuses',
    /**
     * The VISIBLE heading over the bonus-type panel.
     *
     * The row used to carry no heading at all — the cells were taken to
     * speak for themselves. They do not: arriving mid-page at a panel of
     * unlabelled links, there is nothing saying what the set IS, and
     * nothing a screen reader can announce for the landmark.
     */
    bonusTypesTitle: 'Browse By Sample',
    // The hero's eyebrow — the mockup's own.
    heroEyebrow: 'Casino reviews at 100× magnification',
    // ── THE HEADLINE ──────────────────────────────────────────────────────
    // The mockup's own, plus the superscript its CSS defines and its markup
    // never uses: `h1 .tiny`, a mono magnification set at 0.36em. It is the
    // headline doing to itself what the site does to a bonus.
    heroHeadline: 'The small print,',
    heroHighlight: 'made big',
    heroHeadlineTail: '.',
    heroMagnify: '×100',
    heroSubtitle:
      'Open six casino front pages side by side and they are the same page six times: a few hundred in welcome money, some free spins, a licence badge. Everything that actually separates one from another is a degree smaller — whether the wagering runs on the bonus or on the deposit as well, what the stake cap is while you clear it, where the withdrawal ceiling sits, whether your country is on the list at all. None of it is hidden. It is printed at a size nobody reads at, so this site enlarges it.',
    // The exact phrase inside heroSubtitle that takes the EMPHASIS. Kept as a
    // key rather than as markup so the string above stays plain text,
    // readable in a <title> and in JSON-LD with no tags to strip. The page
    // splits on it; if it ever stops matching, the deck simply renders
    // unmarked rather than breaking.
    heroSubtitleMark: 'a degree smaller',
    // The byline under the hero. The mockup has two proof figures there, both
    // claims about testing — see the file header. What belongs above the fold
    // on a site that earns a commission is the commission.
    heroBylineName: 'Independently ranked',
    heroBylineNote: 'Our links earn a commission. They change no reading and no position.',
    // ── THE SCOPE ─────────────────────────────────────────────────────────
    podiumBadge: 'In focus today',
    podiumTitle: 'Top 3 casinos',
    podiumSubtitle: 'The three highest-placed casinos in this ranking.',
    // The label on a top-three entry's rating. The mockup prints a minimum
    // deposit there; nothing in the API holds one, so the slot carries the
    // rating.
    podiumRatingLabel: 'Rated',
    // The four compass ticks round the lens — the mockup's own. Pure
    // instrument furniture, `aria-hidden` wherever they are drawn.
    scopeTicks: ['0°', '90°', '180°', '270°'],
    podiumAll: 'See the whole set',
    topCasinosTitle: 'Casinos Under The Lens',
    topCasinosSubtitle:
      'Every operator here, ordered on what it publishes about its licence, its bonus terms and its cashier. Filter by category.',
    featuredCasinos: 'See the casinos',
    specialOffers: 'Browse bonuses',
    viewAll: 'View all',
    // Leads the home <title>; the year and brand are appended in page.tsx.
    homeTitle: 'Casino Bonus Terms, Magnified',
    faqTitle: 'Notes From The Bench',
    faqSubtitle: 'What gets read, what will not be claimed, and what the link at the end of a card does.',
    metaDescription:
      'Online casinos examined at the size the decisive terms are actually printed: the wagering multiplier and what it runs on, the stake cap while clearing, the withdrawal ceiling and the countries accepted — each quoted from the operator’s own pages.',
    // ── The "How a casino gets measured" band ─────────────────────────────
    // THREE READINGS, named the way a laboratory names them, in the order
    // they decide whether anything below is worth reading. Provenance comes
    // first because a specimen with no provenance is not a specimen; the
    // reading is the measurement itself; the recovery is how much of what you
    // put in comes back, which is the one figure an operator never leads
    // with.
    //
    // The mockup's own method describes a funded account and a timed
    // withdrawal. See the file header: none of that ships.
    methodTitle: 'How a casino gets measured',
    methodSubtitle: 'Three readings, in the order they decide whether the rest is worth taking.',
    methodSteps: [
      {
        no: '01',
        verb: 'Provenance',
        title: 'Where it is licensed, and who it admits',
        body:
          'The regulator named in the operator’s footer, checked against that regulator’s own public register, and the list of countries the operator itself says it accepts. This is first because a specimen with no provenance is not a specimen: an account opened from a country the terms exclude can be closed at withdrawal with the balance forfeited, and every operator reserves that right in writing. Nothing further down is worth reading until this one is clear.',
      },
      {
        no: '02',
        verb: 'The reading',
        title: 'What the bonus is measured against',
        body:
          'The wagering multiplier and exactly what it runs on — the bonus alone, or the bonus and the deposit together, which is the same headline figure at twice the work. Then the maximum stake allowed while clearing it, which games count and at what weighting, and when the offer expires. A multiplier with no stated base is not a reading, it is a number; where an operator gives one without the other, that is what gets recorded.',
      },
      {
        no: '03',
        verb: 'Recovery',
        title: 'How much of it comes back out',
        body:
          'The withdrawal methods the operator publishes, the minimum and maximum it will process, any weekly or monthly ceiling, the processing window it states, and the point at which identity documents are demanded. We do not time a payout and we do not print one. What is recorded is what the operator has committed to in writing — which is the part you could hold it to, and the part a headline figure never mentions.',
      },
    ],
    // NOT 'How a casino gets measured': that is `methodTitle`, and a kicker
    // printing the heading again two lines above it is a second name for the
    // section that happens to be the same name.
    methodLabel: 'The three readings',
    // Under the three readings: the one thing left to say, and the reason it
    // sits here rather than in a policy page.
    methodLoop:
      'One reading we will take on ourselves: we earn a commission when you join through a link here. It pays for the reading. It changes no figure on this page, no position in any list, and no operator sees a ranking before you do.',
    // ── What one review covers ────────────────────────────────────────────
    monitorTitle: 'What a review covers',
    monitorStatus: 'Every specimen',
    monitorReads: [
      { label: '01 · Provenance', text: 'The regulator, its register, and the countries accepted' },
      { label: '02 · The reading', text: 'The multiplier and its base, the stake cap, the expiry' },
      { label: '03 · Recovery', text: 'Methods, ceilings, the stated window, when ID is asked for' },
    ],
    monitorNote:
      'A lapsed offer comes off the bench. A reading changes when the operator’s own pages change, and for no other reason.',
    // The kickers over each section head.
    rankingLabel: 'Under the lens',
    bonusTypesKicker: 'Samples',
    bonusesLabel: 'Measured offers',
    faqLabel: 'Lab notes',
  },
  casinos: {
    pageTitle: 'Every Casino On The Bench',
    pageDescription:
      'The full set, each operator with the bonus it is running, the countries it says it accepts and where it places once its licence, its terms and its cashier have been read.',
    // H2 over the offers block on a casino page. The literal 'Special Offers'
    // was hardcoded in the component on all six sites — an identical H2 on
    // every review page in the network.
    offersHeading: 'Bonuses On This Specimen',
    // Tail of the summary-panel H2: `{casino.name} at a glance`.
    glanceHeadingTail: 'at a glance',
    moreHeading: 'Other Casinos On The Bench',
    reviewTitleTail: 'Licence, Bonus Terms And Withdrawals',
    reviewSignature:
      'Every figure on this page is quoted from this operator’s own terms, cashier and licence pages.',
    reviewSummary:
      'with the three readings that decide it — where it is licensed and who it admits, what its bonus is measured against, and how much of it comes back out — taken from the operator’s own pages rather than its banner.',
    // The word before a specimen's code on a card — the mockup's `.sp-head`.
    specimenLabel: 'Specimen',
    // The kicker over the bonus figure on a card — the mockup's `.meas
    // small`, which says "Welcome bonus". Nothing in the API says the figure
    // on `casino.bonuses` IS a welcome bonus, so this does not claim it is.
    bonusLabel: 'Measured bonus',
    // The badge on the leader's card — the mockup's own, and an editorial
    // label rather than a figure. No rank numeral anywhere on this network:
    // the <ol> order is the ranking.
    topPick: 'Sharpest pick',
    visitCasino: 'Open Casino',
    readReview: 'Read Review',
    rating: 'Microupier Score',
    noResults: 'Nothing under the lens for this filter yet.',
  },
  /**
   * The page behind one bonus type — one SAMPLE (/bonuses/[slug]).
   *
   * `metaSuffix` is appended to the sample's name when the admin wrote no
   * description, so the meta line is still specific to the page rather than
   * boilerplate shared by eight of them.
   */
  bonusCategory: {
    metaSuffix:
      'every offer of this kind on the bench, with whose casino it is and the figure the operator leads with — plus what that figure is measured against.',
    countOne: 'offer',
    countMany: 'offers',
  },

  specialOffers: {
    pageTitle: 'Every Bonus On The Bench',
    pageDescription:
      'All of the bonuses in one place, each with the casino behind it and the figure it leads with — and, wherever the operator states them, the wagering, the ceiling and the expiry that figure comes with.',
    // Appended to an offer's (shared) bonus text so the sibling sites do not
    // ship an identical meta description for the same offer.
    offerMetaSuffix: 'Read from the operator’s own bonus terms, not its banner.',
    claim: 'Claim Bonus',
    noResults: 'Nothing on the bench right now.',
  },
  categories: {
    pageTitle: 'Casinos By Category',
    pageDescription: 'The same three readings behind every list — pick the category you came for.',
    // Meta-description tail for a single category page. Category records are
    // shared master data, so this is what keeps the sites distinct there.
    categoryMetaSuffix:
      'ordered on what each operator publishes about its licence, its bonus terms and its cashier — enlarged rather than interpreted.',
    noResults: 'Nothing in this category yet.',
  },
  newsletter: {
    title: 'The weekly findings.',
    subtitle: 'New casinos on the bench, the bonuses worth a closer look, and any reading that changed — one short email.',
    placeholder: 'you@example.com',
    // The field's ACCESSIBLE NAME, separate from the placeholder above. A
    // placeholder is NOT a label: it disappears on the first keystroke, so
    // this is the only name the field has once somebody starts typing — and
    // it should name the field, not do the selling the placeholder does.
    emailLabel: 'Email address',
    button: 'Subscribe',
    // The two halves of the line in the HEADER STRIP — a band directly under
    // the header, outside it, so it scrolls away once it has been seen.
    barLead: 'The weekly findings.',
    barTail: 'New casinos on the bench, the bonuses worth a closer look, and any reading that changed — one short email a week.',
    // The band above the footer — the site's second capture point, so its
    // heading is a real <h2> rather than the form's own label.
    bandKicker: 'The findings',
    bandTitle: 'One email a week, before you look anywhere else.',
    bandSubtitle:
      'New casinos on the bench, the bonuses we think are worth a second reading, and any figure that moved — short, and never more than once a week.',
    // Shown while the address is being checked. The subscribe request waits on
    // a live address-validation call, so the button has to say so rather than
    // just dimming for a second or two.
    checking: 'Checking…',
    // The spam line is NOT optional wording. This is a double opt-in list: an
    // unconfirmed subscriber never receives anything again, and the verify mail
    // is the single most likely message to be filtered — new sender, one link,
    // no history. Telling people where to look is the difference between a
    // signup and a dead row.
    success:
      'Nearly there — check your inbox and confirm your address to finish. '
      + 'If nothing arrives, it may be sitting in spam or junk.',
    // Shown when the API reports email_sent=false — the site is still
    // collecting addresses but its sending is switched off in the admin.
    successNoEmail:
      'You’re on the list. We are not sending confirmation emails from this site at the moment.',
    error: 'That did not send. Please try again.',
  },
  footer: {
    // Short brand blurb in the footer's first column. The mockup gives that
    // column 1.6fr of a four-track grid — roughly 360px — so this runs to two
    // or three lines there by design.
    tagline:
      'Independent casino reviews and rankings, built by enlarging what each operator already publishes about its licence, its bonus terms and its cashier. We earn a commission from links on this site; it never changes a reading or a position.',
    // Registered postal address, shown beside the copyright line. A physical
    // address in the footer is what mailbox providers and the gambling
    // affiliate compliance checks both look for, and it must match the address
    // used in the email templates.
    //
    // Supplied 2026-11-24, and written to this site's `registered_address`
    // in the same change (`php artisan sites:set-legal-identity <slug>
    // --address=...`). THE TWO MUST STAY IDENTICAL: that column is what the
    // legal pages and the email templates print, and two different addresses
    // for one brand is a compliance problem, not a typo. The footer omits the
    // whole <address> element while this is blank.
    postalAddress: '54 Orchard Road, Worcester, WR5 1AB, United Kingdom',
    disclaimer:
      'Gambling is for adults aged 18 or over and carries real financial risk. Set deposit limits, never chase losses, and only stake what you can afford to lose.',
  },
  errors: {
    notFound: 'That page is not here.',
    apiError: 'Could not load this content. Please try again in a moment.',
  },
  reviews: {
    heading: 'What Players Report',
    empty: 'No reports yet — be the first to add one.',
    formTitle: 'Add Your Report',
    formIntro: 'Your report appears on this page as soon as you post it.',
    nameLabel: 'Your name',
    emailLabel: 'Email (optional, never published)',
    ratingLabel: 'Rating',
    titleLabel: 'Headline (optional)',
    bodyLabel: 'Your report',
    namePlaceholder: 'First name or nickname',
    emailPlaceholder: 'you@example.com',
    titlePlaceholder: 'One line on whether the terms read as published',
    bodyPlaceholder: 'Which bonus did you take, what did its terms say, and did the operator hold to them?',
    submit: 'Post Report',
    // Two outcomes, because the site can run pre- or post-moderation
    // (Sites -> Publish reviews immediately). The API reports which one
    // applied; promising the wrong one is a promise the page then breaks.
    success: 'Thanks — your report is now live. Scroll up to see it.',
    successPending: 'Thanks — your report has been submitted and will appear once approved.',
    error: 'That did not send. Please check the form and try again.',
    ratingSummary: (avg: number, total: number) =>
      `${avg.toFixed(1)} out of 5 from ${total} ${total === 1 ? 'report' : 'reports'}`,
  },
  // Labels on the phone-only hide / show toggle above each chip list.
  collapse: {
    casinoCategories: 'Casino categories',
    bonusTypes: 'The samples',
  },
} as const

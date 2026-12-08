# Social Edge site: agent handoff guide

Read this together with `AGENTS.md` and `BRAND_GUIDELINES.md` before touching anything. It covers what exists, how it is built, the rules the owner enforces, and the traps already hit.

## 0. Where we left off (2026-12-08)

Copy pass across **About**, **Work** and the **service pages**, driven by owner-supplied "Content
Replacement Table" screenshots, one section at a time. Nothing was verified in a browser: lint +
`curl` status codes only.

The session ran in two halves. The first half (About, Work, four service heroes) rewrote the
**shared** `brandServiceContent.js`; the second half took **four shoot pages fully self-contained**
(Campaign, Event, Project, Interviews & Testimonials) without touching the shared file again. If you
are picking this up mid-pass, read "Shoot pages" below before anything else - it is the current
working pattern.

**Commit state:** the owner committed the About-page work mid-session as `f321cad` ("changes").
Everything after it - Work page, all service pages, `brandServiceContent.js`, the scoping props,
`SayHello` offices and this guide - is **uncommitted**. The owner commits when they choose; do not
commit for them.

**The owner's working method this session:** they paste a screenshot of a live section plus a
replacement table, section by section. Apply the table's **text only**. They said twice, explicitly,
"ignore any design/layout change it mentions, only content".

### Rules established this session (these override what a table says)

1. **Never rename a service page's big title away from its navigation label.** Several tables tried
   (Project Video Shoot -> "Video Production", Social Media Marketing -> "Social Media & Strategy",
   Performance Marketing -> "Paid Campaigns & Collaborations"). All were applied, then reverted on
   instruction. The H1, the breadcrumb and `metadata.title` must match `SERVICE_GROUPS` in
   `Navbar.js`. Apply the eyebrow, tags, body and CTA from the table; leave the title.
2. **Every service page gets its own data.** Stated when the Creative Shoot deck arrived: "only
   specifically for creative shoot, don't change it anywhere else, every service will have different
   data on these". Do not edit `lib/brandServiceContent.js` for one page's copy - give the page its
   own constants (see Creative Shoot below for the pattern).
3. Keep accented characters (`décor`). Straight apostrophes elsewhere, matching the codebase.
4. Never invent an address. Two office addresses were wanted; the agent asked and waited.

### Props added so shared components could be scoped (all default to previous behaviour)

| Component | New prop | Default |
|---|---|---|
| `AboutTeam` | `body` | the old recruiting paragraph |
| `AboutFaq` | `faqs` | its own 11-question default set |
| `ServiceHero` | `eyebrow`, `cta` | `Services · {title}`, "Start a project" |
| `ServiceSplitHero` | `cta` | "Start a project" |
| `ServiceGuide` faq chapter | `chapter.showCount`, `chapter.cta` | hidden, "Ask us a question" |
| `AboutFaq` | `lines` (the two-line heading) | `["Common", "questions"]` |
| `AboutStats` | `stat.pad` (zero-pads the big figure) | off; `1` renders `01` at `pad: 2` |

Reach for this pattern whenever a table targets one page but the component is shared. Check the
usage count first (`AboutFaq` is on 17 pages, `ServiceHero` on 4, `ServiceSplitHero` on 15).

### About page

- **`AboutValues`**: the four cards became the owner's **six** (Keep your point of view / Make
  reviews easy / Choose the right format / Keep timelines clear / Check the details / Clear
  reporting). This fixes the lone-card-on-row-2 problem from the last session: six fill
  `lg:grid-cols-3` as two clean rows. No layout change was needed - `TONES` already held six colours
  and the reveal stagger was already `grid: [2, 3]`.
- **`AboutVision`**: statement -> "We want architects, interior designers and design brands to be
  known for their point of view and found by people who value it."
- **`AboutTeam`**: headline -> THE PEOPLE / BEHIND / THE WORK; new three-role paragraph. Careers
  passes the old paragraph explicitly via the new `body` prop and keeps its own two-line headline.
- **`AboutFaq`**: the About page now passes its own four questions (`FAQS` in `about/page.js`). The
  16 service pages still render the default set.
- **`AboutMore`**: chapter 01 -> "From brief to publish" (Find the story / Make and review / Publish
  and learn); chapter 02 -> "What we help studios do" (two cards).

### Work page

- **`WorkHero`**: "Stories behind" + typewriter `spaces. / collections. / design practices.`
  (five words down to three), new support line, CTA label "Explore the work".
- **`WorkStudio`**: eyebrow "Campaign shoots", headline "WE FILM" + cycling
  `Spaces. / Furniture. / Collections.`, new paragraph, CTA "Plan a shoot", secondary link
  "Watch the showreel". `DISCIPLINES` marquee cut 8 -> 5 (Design for social / Websites / Social media
  & strategy / Paid campaigns & collaborations / Video production); the owner kept Websites against
  the table's instruction to remove it.

### Service pages

Hero copy applied to `social-media-marketing`, `project-video-shoot`, `website-development` and
`performance-marketing` - eyebrow, tags, blurb, CTA each time, titles untouched.

**Shared `lib/brandServiceContent.js` was rewritten** before rule 2 above was stated, so these
changes hit all 15 split-hero pages:

- `STATS` -> 350+ Clients Served / 7+ Years of Experience / 5M+ Instagram Followers Added /
  100M+ Total Views Clocked. (This removed the last "Jaipur" from the service pages.)
- `PROCESS` -> Get to know your work / Agree on a plan / Create and review / Publish and refine,
  and the heading on all 15 pages -> "From the first brief" / "to the next post."
- `STEPS` -> Review your channels / Build the calendar / Create the content / Review together /
  Schedule and publish / Review performance. **`GUIDE.marquee` is derived from these titles**, so
  the outline marquee changed too and now repeats the word "Review" twice.
- Guide chapters 01-05 rewritten (The story behind the work / How we manage your social channels /
  Where your work belongs / What we handle for you / Social Media & Strategy FAQs, six questions).
  The FAQ count line was deleted and the CTA renamed to "Ask us a question" **in the component**;
  both are now opt-in per chapter.

**`creative-shoot` is the reference for a fully self-contained service page.** It imports only
`EXPLORE`, `GUIDE` and `STATS` from the shared file and defines its own `WHAT_WE_DO`, `PROCESS`,
`FAQS` and `CREATIVE_GUIDE`. The guide object is built by spreading the shared one and overriding
`eyebrow`, `tag`, `statement`, `marquee` and a `CHAPTERS` array merged per index
(`GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] }))`), so a chapter can override
just its title or its whole body. Chapters 01-05 are Creative Shoot's own; **06 and 07 still carry
shared bodies under new labels**. `CreativeMood`'s three panel labels were rewritten too (the
top-left one is animated and is rewritten by the GSAP loop each cycle).

### Offices

`OFFICES` in `SayHello.js` - Mumbai is now the real address
(Shah Industrial Estate, 1001 Parinee I, 7-A, Andheri West, Mumbai, Maharashtra 400053) and Dubai is
"Design Bay, Dubai". Two offices only. The owner noted Mumbai is shared with Karan Desai Architecture
+ Design - two companies in one unit - but **only the Social Edge name is to appear**. Both phone
numbers are still placeholders.

### Still open from this session

1. **`AboutTeam`'s image strip was not done.** The table asks for verified Social Edge imagery with
   the captions "Planning a project story", "Designing a carousel", "Editing a project reel" used
   only where the activity is visible. No real photos exist in the repo, so the ten Unsplash stock
   shots remain and no captions were added - labelling stock photos with those lines would state
   something false. There is also no caption UI yet; building one is a design change.
2. **`AboutMore` chapter 03 is knowingly stale.** Its table would have made it a second section
   headed "How we work with you" with four cards that duplicate three `AboutValues` titles. Flagged;
   the owner said **"leave it for now"**. Do not apply it without asking again.
3. **`AboutMore`'s outline marquee** still scrolls "Transparency · Honest Communication ·
   Results-Driven Partnerships" - the retired chapter-01 card titles. Owner has not supplied
   replacements.
4. **Two `AboutMore` anchor ids no longer match their headings** (`redefining-trust`,
   `story-mission`). Nothing links to them, so they are invisible; renaming is cosmetic.
5. **CTA labels that promise the wrong destination.** `WorkHero`'s "Explore the work" and
   `WorkStudio`'s "Watch the showreel" both still point at `/contact` and Instagram respectively,
   with the old arrow icons. The owner was told; no destination supplied yet.
6. **Possible mobile overflow in `WorkHero`.** Line 2 is `whitespace-nowrap` at `text-[15vw]` and
   "design practices." is much wider than the longest old word. Never checked at phone width.
7. **One invented word.** Creative Shoot's "What We Do" card 04 ends "...grow its **presence**." -
   the screenshot was cut off mid-word at "presen". Confirm it.
8. **The other 14 split-hero pages now show Creative-Shoot-adjacent headings that do not fit them** -
   notably the guide's "Social Media & Strategy FAQs" chapter and the social-media-specific guide
   bodies. Expected: the owner is working through services one at a time.
9. **SEO questions were dropped.** The 11-question FAQ included the reference's search-targeted
   wording ("social media management cost in India", "agency in Jaipur", "local vs freelance"). The
   six replacements are all generic. Deliberate, but it changes what these pages can rank for.

## 0b. Previous session (2026-12-07): home page copy + typography

Home page copy + typography pass, driven by owner-supplied reference screenshots of the Sage Media
site and a written copy deck. Everything below is uncommitted (owner commits when they ask).

**Fonts: swapped site-wide, then swapped back.** The roles ended where they started — `font-display`
(headings) = **Glacial Indifference**, body/`font-sans` = **Poppins** — with two deliberate
exceptions pinned by class:

- The **hero typewriter keyword** carries `font-sans` so it stays Poppins against its Glacial headline.
- The **services marquee strip** carries `font-sans`; the owner reads it as UI, not a title.

Change the roles by editing the two token lines in `globals.css`, never component classes. Things
learned while the swap was live, which still matter if anyone tries it again:

- Glacial ships **only 400 and 700** (`src/app/fonts/`), so body text at `font-medium` (500, ~79
  places) snaps to 400 and `font-semibold` (600, ~80 places) snaps to **700** — everything looks
  overweight. Poppins has 300-700 and is the reason body copy sits on it.
- **Poppins sets wider than Glacial**, so hand-tuned line breaks and `whitespace-nowrap` measured
  against one font overflow under the other.

**Hero** (`Hero.js`): new badge, headline "Good design deserves to be", typewriter words
`Seen. / Discovered. / Recognised. / Discussed. / Remembered.`, new trust line. Desktop type was
re-scaled to the reference (headline `3.46vw`→`2.95vw`, keyword `10vw`→`8.4vw`); keyword weight
settled at `font-medium` after 700 and 600 both read too heavy. Headline line 1 keeps
`whitespace-nowrap` (added when Poppins made it wrap; harmless now it is back on Glacial).

**Showreel** (`ShowreelFilm.js`): new eyebrow/title/CTA, a `wall-fade-bottom` scrim at `h-[42%]`,
and `text-shadow` on the eyebrow and heading (the overlay deliberately has no shade of its own, so
copy sat on raw video).

**Marquee** (`SERVICES` in `Navbar.js`): renamed per the owner's table and grown to 9 items.
Note: it renders plain `<span>`s, so the `href` values are **only React keys** — six of them no
longer describe their label. Remap before ever making them links.

**WhyChooseUs / WhatWeDo**: new eyebrow, headlines, pillar cards, badge ring text and body copy.

**WhatWeDo tiles went 8 → 6** — the owner's final service categories (Social Media Management,
Personal Branding, Creative Direction & Design, Content & Film Production, Brand & Influencer
Collaborations, Event & Performance Marketing). The grid moved `lg:grid-cols-4` → `lg:grid-cols-3`
so six tiles make two clean rows; four columns would leave two dead cells. Stat **labels** are the
owner's, the **figures are invented placeholders** awaiting real numbers.

**CaseStudies**: new heading ("The work." / "The impact." in stone), CTA, agency stats, and the six
real clients with their AID categories. **A hover result line is new behaviour** — a paused GSAP
timeline per card (`sine.inOut`, 0.6s, `play()` in, `timeScale(1.6).reverse()` out), the pattern
the owner approved. Stat labels lost `whitespace-nowrap`; the new ones are far longer.

**SayHello**: new headline, paragraph, primary CTA ("Let's connect"), and the
"replies within 1 business day" line was deleted on the owner's instruction. **The email changed to
`hello@digitalsocialedge.com`** in `lib/contact.js` — one constant, so Say Hello, the Footer and the
contact form all follow.

**Locations**: Pune is gone everywhere — the About metadata, `AboutHero`, two `AboutMore` stats,
`AboutStats` and the `OFFICES` list — and the counts that depended on it were corrected (3 → 2
offices/locations, "Three offices" → "Two offices"). Mumbai and Dubai remain, still 2 timezones.
The navbar's **Locations** item no longer points at the unbuilt `/locations`; it is `#offices` and
Lenis-scrolls to the offices block in the footer's Say Hello, wired in both the desktop nav and the
mobile menu via `useOfficesJump()` in `Navbar.js`. Note `lib/brandServiceContent.js` still has six
links to `/locations#jaipur|mumbai|dubai` that 404, and Jaipur contradicts the two-office story.

**About page** (owner-supplied copy deck, content only):
- `AboutHero`: headline "Social media for / the design industry.", new paragraph, eyebrow and CTA
  retained. **A client credit over the film is new** — stone credit, metric and descriptor bottom
  right over a `wall-fade-bottom` falloff, clearing the unmute button at bottom left.
- `AboutValues`: heading → "How we work with you", six cards → the owner's four. **Design left
  untouched on instruction**: the 01-04 labels, the oversized background numerals and their hover,
  the per-card tones and the `lg:grid-cols-3` grid all stay, so the fourth card sits alone on row 2.

**Partners → "Our industry associations"**: five certification badges replaced by four association
slots. Only **Design Milestone** is confirmed; 02-04 are literal placeholders. All four show the same
lucide `BadgeCheck` standing in for a real logo, and the grid is `sm:grid-cols-2` for four items.

### Still open

1. **A ~7px strip of the media wall shows past the right edge of the expanded hero film.** Not
   solved. `COVER_BLEED` (`Hero.js`) makes the film overshoot the stage and is at 32 — a 16px-a-side
   overshoot that *should* make a gap impossible, yet the owner still reports it. That means the
   diagnosis is wrong and it is probably not the film at all. Get these numbers before touching the
   animation again: `document.querySelector('[data-hero-stage]').getBoundingClientRect()` vs
   `window.innerWidth` vs `document.documentElement.scrollWidth`. If the stage stops short of the
   window, the cause is elsewhere on the page and no change inside `FilmTile` will fix it.
2. `WhatWeDo` lost its stone `lead` highlight (the old copy opened "At Social Edge,"; the new copy
   has no brand phrase). Ask the owner which words to pick out if they want it back.
3. The left column of `WhyChooseUs` ends well above the right one, leaving a void under the badge.
   Flagged, not changed — it needs a layout decision.
4. **Case study imagery is wrong.** The owner asked for their own portfolio; those files were never
   supplied, so the six cards reuse the old stock Unsplash photos — a jewellery shot now sits under
   an architecture practice. Replace every `src` in `CASES`.
5. **"XX+" is live text.** Four case study cards reveal "XX+ verified …" on hover because the owner
   has not compiled those figures yet. Same for the WhatWeDo stat values.
6. **`AboutHero` credits Karan Desai over the Sage Media film.** The panel now names a real client
   while playing someone else's footage. Swap `FILM_SRC` as soon as the real clip arrives.
7. **`AboutValues` has four cards in a three-column grid**, leaving one alone on the second row.
   The owner knows and chose to leave it; do not "fix" it without being asked.
8. The rest of the About page (`AboutStats`, `AboutValues` aside, `AboutVision`, `AboutTeam`,
   `AboutFaq`, `AboutMore`) still carries Sage-derived copy and placeholder figures (50+ people,
   2 offices), which now reads oddly against a hero that claims design-industry specialism.

### How the owner works (learned during the 2026-12-07 session)

- **"Only content" means only content.** A copy table may still ask for things that are design
  changes — removing numerals, dropping cards, regrouping a grid. Apply the copy, leave the design,
  and say what you skipped. An `AboutValues` edit that removed the numerals and went 2x2 had to be
  reverted in full.
- Reference screenshots are for **measuring**, not for inferring intent. Measure at a matching
  viewport width before changing a size or a gap.
- When the owner says something looks wrong, get the specific gap or element named before changing
  anything. Three separate guesses at "weird spacing" in one section were all wrong.

## 1. Stack

- Next.js 16 App Router (APIs differ from older versions: check `node_modules/next/dist/docs/` first), React 19, plain JavaScript. **Cache Components is on**: `dynamicParams` etc. are unavailable; page files may only export Next's allowed names (`metadata`, `default`, …), so shared page data lives in `src/lib/`.
- Tailwind CSS v4 (`@theme inline` in `src/app/globals.css`, no tailwind.config).
- Animation: GSAP 3.15 (`ScrollTrigger`, `SplitText`, `MorphSVGPlugin` all bundled) via `@gsap/react` `useGSAP`; framer-motion for simple enter/exit fades.
- Smooth scroll: Lenis (`lenis/react`), synced to ScrollTrigger in `src/components/SmoothScroll.js`.
- Icons: `lucide-react` only, outline, `strokeWidth` 1.5–2. lucide 1.x has no brand logos; social icons are hand-drawn outline SVGs in `Footer.js`.
- Fonts: loaded in `src/app/layout.js`, **roles assigned in `globals.css`**. Glacial Indifference =
  `font-display` (headings, only 400/700 available), Poppins = body/`font-sans` (300-700). Swap the
  two token lines to change this everywhere; never edit component classes for it. Two elements opt
  out with an explicit `font-sans`: the hero keyword and the services marquee.

## 2. Owner preferences (enforced, read carefully)

1. **Brand guidelines win over references.** Palette (Edge Black / White / Soft Ivory core, greys for structure, Edge Stone accent sparingly), status colours only for status, approved 135° gradients only (`bg-black-depth`, `bg-warm-stone`, `bg-ivory-fade`), outline icons only. When rebuilding a reference screenshot, swap its off-brand colours for brand tokens and say so (reference green → Edge Stone, pink/purple/yellow → stone/greys, filled icons → outline).
2. **Explicit colour exceptions (card colours copied "as is"):** About "What we stand for" cards (`AboutValues.js`); Work "Work by service" cards (`WorkServices.js` `SERVICES[].colors`); and everything derived from those colours: service gradient heroes (`ServiceHero`), brand/website cards (`BrandGrid`), "What's included" cards (`ServiceIncluded`), "More of our work" accents (`ServiceNext`). Don't extend further without asking.
3. **Match references closely.** Measure the reference. Use the copy they give exactly; don't invent extra items. When a screenshot is cut off or an image didn't arrive, say so and mark placeholders.
4. **Animation: "subtle, smooth, spacious".**
   - **Use GSAP (or framer-motion) for hover/interaction animation, not CSS transitions** (the owner asked for this). Pattern that was approved: one paused GSAP timeline per card, `ease: "sine.inOut"`, ~0.6s, `play()` on enter and `timeScale(1.6).reverse()` on leave (quicker return).
   - Scroll reveals on long grids (e.g. 35 brand cards) glitched (late, black flashes): the owner asked for **no scroll animation** there. Keep reveals for headings/small groups only.
   - Accordions: animate `grid-template-rows` 0fr→1fr with `cubic-bezier(0.45,0,0.2,1)`.
   - When asked to make something smoother, adjust timing/curves. **Never remove the effect itself** (unless they ask).
5. **Never open or use Chrome** (no Playwright screenshots). Verify with lint and `curl` status codes, and say what wasn't seen.
   **Do not run `next build` to check a copy change** — the owner called it out as a waste of their
   machine. Lint the touched file at most; ask before a full build.
6. **Typography is fixed — do not reassign it.** Headings and titles are **Glacial Indifference**
   (`font-display`); body copy, UI and anything that reads as interface is **Poppins** (the default /
   `font-sans`). Two elements deliberately opt out with an explicit `font-sans` and must stay Poppins:
   the **hero typewriter keyword** and the **services marquee strip**. The owner tried the reverse
   arrangement and rejected it. If a new section needs a font, pick by role — is it a title or is it
   interface — and never edit `globals.css` font tokens to solve a one-component problem.
7. **A service page's big title always matches its navigation label.** Content decks will try to
   rename it; apply everything else in the table and leave the H1, breadcrumb and `metadata.title`
   alone. See section 0.
8. **Per-service data.** Each service page gets its own `What we do` / process / FAQ / guide copy.
   Scope it to the page rather than editing `lib/brandServiceContent.js`, which 15 pages share.
   `creative-shoot/page.js` is the worked example.
9. **"Only content" also means "only the text in the table".** When a table's current-text column
   does not match what is on screen, say so rather than applying it - the owner sometimes sends an
   older revision of a deck (it happened twice this session).
10. **Communication:** short updates, be honest about what was and was not verified.

## 3. Pages and sections

| Route | File | Sections (components, in order) |
|---|---|---|
| `/` | `src/app/page.js` | `Hero` → `ServicesMarquee` → `WhyChooseUs` → `WhatWeDo` → `CaseStudies` → `Testimonials` → `Partners` |
| `/about` | `src/app/about/page.js` | `AboutHero` → `AboutStats` → `AboutValues` → `AboutVision` → `AboutTeam` → `AboutFaq` → `AboutMore` |
| `/work` | `src/app/work/page.js` | `WorkHero` → `WorkCases` → `WorkServices` → `WorkIndustries` → `WorkStudio` |
| `/contact` | `src/app/contact/page.js` | `ContactForm` (intro + direct links with `#schedule`, form → "send with" step: email app / Gmail / Outlook.com) |
| `/blog` | `src/app/blog/page.js` | `BlogIndex` (header, category pills, featured carousel through every post in the filter, 4-col grid of the rest, 15 per page, numbered pagination). Posts in `lib/blogPosts.js` |
| `/career` | `src/app/career/page.js` | `CareerHero` → `ServiceIncluded` ("Why Social Edge" cards, copy in the page file) → `AboutTeam` (with `lines` + `cta` props) |
| `/services/*` | one folder per service | see below |
| all | `src/app/layout.js` | `Navbar`, page, `Footer` (which renders `SayHello` first) inside `SmoothScroll` |

**Service pages** (each is its own `page.js` composing shared sections; no `[slug]` template, the owner prefers per-page composition):

- *Portfolio style* (gradient card hero): `social-media-marketing` (`ServiceHero` → `BrandGrid` (Instagram cards) → `ServiceCases` → `ServiceNext`), `website-development` (same, `BrandGrid columns={5}` with `site` items), `project-video-shoot` and `event-marketing` (`ServiceHero` → `SelectedWork` → `ServiceCases` → `ServiceNext`).
- *Split-hero style* (copy left, animated panel right) then shared sections `AboutStats` → `ServiceIncluded` → `ServiceProcess` → `AboutFaq` → `ExploreMore` → `ServiceGuide`, all fed from `src/lib/brandServiceContent.js`:
  `social-media-management` (`LiveFeed`), `original-content-copy` (`DraftTyper`), `graphic-designing` (`PenToolCanvas`), `video-editing-animation` (`VideoTimeline`), `campaign-planning` (`CampaignGantt`), `brand-launch-rebranding` (`RebrandMorph`, MorphSVG), `performance-marketing` (`RoasChart`), `custom-web-development` (`WebBuild`), `email-marketing` (`EmailFlow`), `marketing-automation` (`AutomationJourney`), `creative-shoot` (`CreativeMood`), `campaign-shoot` (`CampaignCrop`), `event-shoot` (`EventCoverage`), `project-shoot` (`ShootCallSheet`), `interviews-testimonials` (`InterviewStories`, combines two reference heroes with a toggle).
- New split-hero page = copy any of these page files, change hero props and the `visual` component. Panels share a frame: `surface-dark aspect-[1.25] rounded-lg border border-white/12 bg-black-depth` + two blurred glows, loop with GSAP and offer a reduced-motion still.

Notes on the trickier ones:
- **`Hero.js`**: desktop is a pinned scroll sequence (`lib/heroTimeline.js`). Below `lg` a separate `MobileHero` renders. Don't merge them.
- **`Navbar.js`**: exports `SERVICE_GROUPS` (single source for the mega menu, phone drill-down `MobileMenu`, `ServiceNext`, `serviceTheme`, contact form). Mega menu sits in the `max-w-372` container on a 5-column grid like the reference.
- **`SayHello.js`**, **`Footer.js`**, **`AboutMore.js`**, **`WorkIndustries.js`**: see component comments.
- **`ServiceGuide.js`**: long-form block with chapter pills (Lenis scroll), outline marquee and chapter renderers by `type`: `article` (marker highlight sweep, sticky left), `steps` (snake of 6 cards with flowing dashed connectors), `timeline`, `faq` (sticky left), `articles`, `related`.

## 4. Shared building blocks

- `components/Magnetic.js`: eases a button toward the cursor; `data-magnetic-inner` drifts further.
- `components/Typewriter.js`: `<Typewriter words={[...]} />`.
- `lib/marquee.js`: `leftwardMarquee(track, { trigger, duration })`.
- `lib/contact.js`: email, WhatsApp, calendar link, socials (Say Hello, Footer, contact page).
- `lib/serviceTheme.js`: `serviceTheme(href)` → `{ number, colors }` from the service's position in the navbar menu (colours from `WorkServices` `SERVICES`).
- `lib/sampleWork.js`: shared sample case lists (`PROOF_CASES`, `WEB_CASES`, `SELECTED_FILMS`).
- `lib/brandServiceContent.js`: `STATS`, `INCLUDED`, `PROCESS`, `EXPLORE`, `GUIDE` for split-hero service pages. The guide's "Latest" articles come from `lib/blogPosts.js` via `postsBySlug`.
- `lib/blogPosts.js`: `BLOG_POSTS` (newest first, `no` counts up from the oldest), `BLOG_CATEGORIES`, `postsBySlug`.
- `components/BlogCover.js`: the ivory grid-paper post cover (blog cards, featured card, ServiceGuide articles). Hover timelines move its `.cover-blob`.
- `components/ServiceSplitHero.js`: `crumb` (optional breadcrumb), `eyebrow`, `lines`, `body`, `visual`.
- `AboutStats` takes an optional `stats` prop (About uses its defaults).
- Scoping props added 2026-12-08, all defaulting to the old hardcoded value: `AboutTeam` `body`,
  `AboutFaq` `faqs`, `ServiceHero` `eyebrow`/`cta`, `ServiceSplitHero` `cta`, and on a
  `ServiceGuide` faq chapter `showCount`/`cta`.
- Recurring patterns: eyebrow label with a stone dot; masked headline lines that rise in; breadcrumb row on inner pages.

## 5. Theming (light/dark)

- `globals.css` defines raw values and **theme roles**. In light theme `edge-black`↔canvas and `white`↔ink swap, greys swap, `bg-black-depth` becomes a light gradient.
- `.surface-dark` pins an area to dark roles in both themes (photo/video cards, service cards, all hero panels).
- Use `text-ink` / `bg-snow` for colours that must not swap. Pair `bg-white` with `text-edge-black` so both swap together.

## 6. Known traps (already hit)

- **A broken rule in `globals.css` silently drops every rule after it.** After editing globals, confirm the new class reaches the compiled CSS (`grep` `.next/static/**/*.css`).
- Per-element dynamic gradients: set inline via `style={{ backgroundImage }}`.
- **Tailwind v4 `translate-*`/`scale-*`/`rotate-*` use the CSS `translate`/`scale`/`rotate` properties**, so `transition-[transform,...]` does NOT animate them (they snap). `transition-transform` is fine; arbitrary lists must name `translate`, `scale`, `rotate`. Several older components still list `transform` (WorkServices, SayHello, AboutStats, AboutMore, AboutFaq, Footer); converting their hovers to GSAP was offered, not done.
- **`position: sticky` fails inside an `overflow: hidden` ancestor.** Use `overflow-x-clip` for sections that only need to clip a marquee.
- **The footer persists across client navigations**: its ScrollTriggers need `ScrollTrigger.refresh()` after route/height changes (handled in `SmoothScroll.js`; don't remove it).
- Don't let a GSAP scroll reveal and a hover animate the same element: reveal on the wrapper, hover on the inner.
- **Lenis overrides native scrolling.** Use `lenis.scrollTo(absoluteY)`. Scrollable panels inside the page need `data-lenis-prevent`.
- Deleting a route folder while `next dev` runs can freeze its file watcher (stale 500s): ask the owner to restart dev.
- Run `next build` from the project root; a shell sitting inside `.next/` makes the build fail with `EBUSY`.
- `react-hooks/refs` lint flags `contextSafe(() => ref.current...)` at render: use plain handlers (`() => tl.current?.play()`).
- Next `<img>` lint warnings are expected; not errors.
- **The `next dev` watcher goes stale and silently serves old CSS.** It compiled some edits to
  `globals.css` and then ignored every later one, so a font swap "did nothing" for several rounds.
  Verify a change actually reached the browser by curling the compiled CSS chunk linked from the
  page HTML before concluding your edit was wrong. Restart dev (and delete `.next` if needed).
- **Near-black gradients band.** `#090909` → transparent crosses only a few 8-bit steps and shows as
  horizontal stripes on panels that do not dither. The hero falloffs are dithered with `--grain`
  (`globals.css`). **The grain must be masked by the same gradient it sits on** — an unmasked noise
  layer covers its element evenly and turns the overlay's own edge into a visible hard line.
- **Opening the dev server from another PC by LAN IP serves HTML with no JS.** Next blocks dev-only
  assets cross-origin; `allowedDevOrigins` in `next.config.mjs` now lists the private ranges. The
  symptom is a black hero with the "SCROLL" cue visible and nothing else — because framer-motion
  entrance animations ship as `opacity:0` in SSR HTML and only the scroll-bound cue renders at 1.
- **Do not hand-set line breaks for body copy.** `WhyChooseUs` and `WhatWeDo` used arrays of fixed
  lines with `text-align-last: justify`. They are brittle (correct at one viewport, wrapping at the
  next), they broke outright when the font changed, and shortening the lines made justification
  stretch the word spacing into a mess. Both now use flowing paragraphs with a ragged right edge,
  which is what the reference actually shows. Do not reintroduce the pattern.

## 7. Verifying work

- `npx eslint src` (warnings for `<img>` are fine) and `npx next build`.
- The owner usually has `next dev` running on `http://localhost:3000`; don't start another. `curl` the route for a 200.
- No browser checks (see owner preference 5).

## 8. Placeholder content to replace before launch

- All stats, testimonials, case studies, client names/handles/sites (many from the Sage Media reference), office addresses/phones, email (`hello@socialedge.in`, the contact form sends there), WhatsApp number, social URLs (`lib/contact.js`).
- Locations disagree: service pages say Jaipur, Mumbai, Dubai (reference copy); About/Say Hello say Mumbai, Pune, Dubai.
- Stock media: Unsplash photos (incl. the Careers hero, which should be the real team photo), Mixkit videos, About hero video (Sage Media URL).
- Draft copy: all FAQ answers, Social Media Management FAQ questions 01–03/10/11, hero copy for Event Shoot / Project Shoot / Interviews & Testimonials, Draft Typer lines 2–3, all hero-panel labels and figures.
- Blog posts (`lib/blogPosts.js`): 19 placeholder posts. Titles/excerpts of 12 follow the Sage Media reference (excerpts completed where cut off), 4 are invented drafts, 3 are the existing service-guide articles.
- Website Development grid shows 10 sites while the eyebrow says 15 (only 10 were visible in the reference).
- Partner/association slots 02-04 and their logo files; `public/logos` is still empty.
- Case study `src` images (see "Still open"), the `XX+` hover figures, and every WhatWeDo stat value.
- Office phone numbers in `SayHello.js` (`+91 98765 43210`, `+971 50 123 4567`). The Mumbai and
  Dubai **addresses are now real**; do not revert them to the old placeholders.
- `AboutStats`' own defaults still show the pre-2026-12-08 figures (2 locations / 1000+ brands /
  7x ROAS / 95% retention) on the **About page**, while the service pages show the new four.
- **Home page copy is now the owner's own, not Sage placeholder** (hero, showreel overlay, marquee,
  WhyChooseUs, WhatWeDo). It positions the agency around the **architecture, interiors and design
  (AID)** industry — "Trusted by 100+ brands across the architecture, interiors and design
  industry". Other pages still carry the old growth-agency placeholder copy and now contradict it.

## 9. Not built yet (links point here)

`/services` index, related-service links that aren't in the menu (`/services/influencer-marketing`, `/services/martech`, `/services/media-buying`, `/services/media-planning`), `/work/<slug>`, `/work/industries/<slug>`, `/blog/<slug>` (post pages), `/locations` (incl. `#jaipur` etc.), `/career/full-time` and `/career/freelance` (linked from the Careers page buttons), `/terms`, `/privacy`.

# Social Edge site: agent handoff guide

Read this together with `AGENTS.md` and `BRAND_GUIDELINES.md` before touching anything. It covers what exists, how it is built, the rules the owner enforces, and the traps already hit.

## 0. Where we left off (2026-12-09, second pass)

**All six remaining split-hero service pages were taken fully self-contained**, and the Email
Marketing mismatch below was resolved. This pass was **not** deck-driven: the owner asked to "fill in
the rest of the content text stuff as per their pages title and such" and supplied **two PDFs in
`public/`** (`Social Edge Deck_Clients.pdf`, `Social Edge Deck_Hiring.pdf`) as source material.
**All of the copy in these six pages is the agent's words, grounded in those decks** - flag it if the
owner reviews. Verified with `npx eslint src` (0 errors; the 8 `<img>` warnings are pre-existing and
in untouched components) and `curl` 200 on all 15 service routes. **Nothing was seen in a browser.**

| Page | H1 (unchanged) | Stats strip |
|---|---|---|
| `social-media-management` | Social Media Management | agency figures |
| `original-content-copy` | Original Content & Copywriting | agency figures |
| `campaign-planning` | Campaign Planning | agency figures |
| `brand-launch-rebranding` | New Brand Launch & Rebranding | agency figures |
| `marketing-automation` | Marketing Automation | **01-04 stages** |
| `email-marketing` | Email Marketing | **01-04 stages** |

Each page now holds its own `*_STATS`, `*_INCLUDED`, `*_PROCESS`, `*_FAQS` (mid-page), `GUIDE_FAQS`
(eight in the guide), `CHAPTERS`, `*_MARQUEE`, `*_GUIDE` and `*_EXPLORE`, following the
`campaign-shoot` pattern exactly: `CHAPTERS` is sparse, indices 0-4 and 6 are the page's own and
**index 5 is literal `undefined`** so chapter 06 "Latest articles" keeps the shared body.
**`src/lib/brandServiceContent.js` was not touched** - confirmed with `git diff --stat src/lib/`.
All 15 split-hero pages are now either self-contained or (the four below) partly scoped.

### What the PDFs gave us

Both decks share an About/Services/Clients section; the hiring deck adds culture and process.
Material worth reusing:

- **Tagline** "Connect and Convert". **Mumbai | Dubai** only - consistent with the two-office story.
- **The four agency figures are real and already live**: 350+ clients served, 7+ yrs experience,
  5M+ IG followers added, 100M+ total views clocked. The shared `STATS` matches the deck exactly.
- **Six-stage pipeline** (hiring deck, "How work flows"): Discovery + Strategy → Content Ideation →
  Production → Review + QC → Delivery + Posting → Analytics + Insights. This became
  `social-media-management`'s guide chapter 02, and the model for the other five pages' six-step
  chapters. **The `steps` renderer slices `[0,3]` and `[3,6]`, so that chapter needs exactly six.**
- **Platform rationale**, used almost verbatim as `social-media-management`'s timeline chapter:
  Instagram (showcase designs, attract premium clients), LinkedIn (industry expert, connect with
  developers), Pinterest (immersive project stories, brand authority), YouTube (shareable
  inspiration-led visuals, long-term project enquiries).
- **Roles**: Social Media Manager (client communication, strategy, timelines), Graphic Designer
  (visual quality, brand consistency, turnaround), Video Editor (pacing, retention, storytelling).
- **Named clients**: Karan Desai Architecture + Design, Sumessh Menon Associates, Studio Osmosis,
  Komal Sachdev. **Real before/after case figures are in the client deck** (Karan Desai 20.3K→73.1K
  followers and 32.1%→80.4% engagement in <1yr; Sumessh Menon 64.2K→74.4K and 48.6%→78.1% in <6mo;
  LinkedIn 1K→7.2K followers in 3 months). **None of these were put on the site** - no deck asked
  for them and they belong to case studies, which still carry invented `XX+` figures. **This is the
  obvious source for fixing that.**

### Email Marketing: resolved

The page had carried content-strategy copy applied from a deck written for another service (see the
2026-12-09 first-pass notes further down). The owner said "email marketing is included rework on that
too", so **every section is now email copy**. Specifically fixed:

- "What's Included" card 03, which was literally headed **"Social Media Management"**.
- The headline stat **"5M+ Instagram Followers Added"** - replaced by the 01-04 stage strip rather
  than an invented open rate. Same reasoning on `marketing-automation`: follower and view counts say
  nothing about an enquiry process, and no email or automation metrics were invented anywhere.
- `metadata.description`, which still quoted the deleted "the channel you own" hero line.
- **Explore More links 01 and 04**, whose labels ("Marketing & Brand Promotion", "Content &
  Strategy") named no real service. **Every link label on all six pages is now an exact
  `SERVICE_GROUPS` name on its own route** - verified by diffing the labels against `Navbar.js`, and
  all 14 referenced route folders exist.
- **`EmailFlow` was deliberately left untouched.** Its envelope icons and "06 STAGES" dial now fit
  the page again, because the copy is about email. The dial could go back to an open-rate percentage,
  but that is rewiring an animation, and the owner said "no redesign of anyway just the text content".

### Deliberate choices worth knowing

- **No platform, tool or CMS is named** on `marketing-automation` or `email-marketing`, and no price,
  timeline or performance claim appears anywhere in the six pages' FAQs - same discipline as the
  `custom-web-development` answers.
- **Both FAQ sets were kept per page** (four mid-page, eight in the guide), as on the shoot pages.
  Don't deduplicate them.
- **Process headings are two masked lines**, as always: "From the first brief / to the next post.",
  "From the first draft / to the final word.", "From one idea / to every channel.",
  "From where you stand / to what you stand for.", "From first enquiry / to signed project.",
  "From your first list / to a send worth opening."
- `tag` in the guide header is per page now: "Brand & Creative" on the four Brand Solution pages,
  **"Tech & Automation"** on `email-marketing` and `marketing-automation`.
- **`original-content-copy`'s H1 and navbar label still differ** ("Original Content & Copywriting" vs
  `SERVICE_GROUPS`' "Original Content & Copy"). Pre-existing; left alone under preference 7, which
  says not to touch the title. Worth an owner ruling.

### Still open after this pass

1. **The two PDFs are sitting in `public/`**, so they are publicly served at
   `/Social Edge Deck_Clients.pdf` and `/Social Edge Deck_Hiring.pdf` (16 MB and 8 MB, untracked).
   They were put there to share them with the agent. **Ask the owner whether to keep, move out of
   `public/` or delete them** before launch.
2. **The real case-study figures above are still not on the site**; `XX+` hover text remains.
3. **`STATS` and `EXPLORE` are still shared** on `video-editing-animation`, `graphic-designing` and
   `performance-marketing`; `STATS` on `custom-web-development`. Those four also **still spread the
   shared `GUIDE`**, so they remain the only pages showing the "Social Media & Strategy FAQs"
   chapter. They were left untouched on instruction ("the other ones untouched").
4. **The shared `brandServiceContent.js` is now used by only those four pages.** Its copy is social
   media management copy, which fits none of them. Scoping them is the last service-page job.
5. Everything from the first 2026-12-09 pass below that was not about these six pages still stands -
   blog dates and read times, `/blog/<slug>`, the hero film edge strip, case-study imagery.

## 0a. Earlier on 2026-12-09 (first pass: five pages + the blog)

Copy pass across **five split-hero service pages**, same method as 2026-12-08: the owner pastes a
screenshot of a live section plus a "Content Replacement Table", one section at a time, and the
table's **text only** gets applied. Verified with `npx eslint` on each touched file and `curl` status
codes (all 200). **Nothing was seen in a browser.**

**Commit state:** the owner committed and pushed everything as `2652ed0` ("changes") at the end of
the session - the 2026-12-08 work and all of 2026-12-09. Working tree clean, branch up to date with
`origin/master`. The owner commits when they choose; do not commit for them.

Two blocks of work: **five service pages** (the table further down this section) and **the whole blog index**
(immediately below).

### The blog: all 19 posts rewritten, categories renamed

The entire `/blog` index was taken from Sage-reference placeholder to the owner's own copy, in five
decks of 3-4 cards each plus the featured card. **All 19 posts now carry owner copy**; no placeholder
vocabulary survives (`grep -in "D2C|ChatGPT|Navratri|retainer|ROAS|chatbot|jewellery|SEO"`
on `lib/blogPosts.js` returns nothing).

**The five category pills were renamed**, in `BLOG_CATEGORIES` and on every post:

| Was | Now |
|---|---|
| Brand Solutions | Brand & Positioning |
| Film & Photography | Content & Strategy |
| Media Solutions | Film & Production |
| SEO | Platform Insights |
| Tech Solutions | AID Perspectives |

**The rename table was positional, so it scrambled four posts' categories** - a Film & Photography
post became "Content & Strategy", Media Solutions posts became "Film & Production". Every one of
those was corrected by a later deck, which reassigned categories per post. Final spread:
Brand & Positioning 5, Content & Strategy 5, AID Perspectives 4, Film & Production 3,
Platform Insights 2. **If another bulk rename ever arrives, expect the same scramble and check each
post's category against its subject afterwards.**

**Static labels changed** (not in `blogPosts.js`): `{posts.length} posts` → `articles` and the
featured eyebrow "Latest" → "Featured" and its CTA "Read" → "Read article", all in `BlogIndex.js`;
"Social Edge · Blog" → "Social Edge · Journal" in `BlogCover.js`. **The grid cards' own "Read →" was
left alone** - the deck's CTA row sat in the featured-card section, and later decks confirmed
"READ →" unchanged for cards.

**Slugs were renamed to match the new titles.** The old ones described the old placeholder subjects
(`b2b-social-media-strategy-india` for a post now called "Why Every Design Business Needs Its Own
Digital Strategy"). Free to do now because **`/blog/<slug>` does not exist** - all 19 cards 404
either way - and nothing external links to them. It will not be free later.

**⚠ Three of those slugs are referenced by `postsBySlug` in `brandServiceContent.js`** (the guide's
"Latest articles" chapter): they were updated in the same pass to
`why-design-business-needs-digital-strategy`, `managing-social-media-design-studio`,
`social-media-mistakes-design-studios`. **`postsBySlug` filters out misses silently**, so a stale
slug there empties that chapter on every shared-guide page with no error. Always
`grep -rn "<old-slug>" src` before renaming a post.

**Numbering was asked about twice and left alone.** `no` is computed (`length - i`, oldest = 1), so it
is not text. The featured deck asked for "No. 01" and a later deck asked to swap No. 6 and No. 4;
both would need the sort flipped or posts reordered against their dates. **Two later decks then said
"dynamic article numbers", settling it.** The featured card renders the word "Featured" instead of a
number anyway, so its "No. 01" never appears.

**Dates and read times were never supplied** - every deck marked them `[ACTUAL PUBLICATION DATE]` and
`[ACTUAL READING TIME]`. All 19 keep their original placeholder dates (Mar-Oct 2026) and 2-5 min read
times. **These are the blog's remaining placeholders.**

**The featured post was rewritten in place rather than inserted.** Its deck described a new article
with a placeholder date, which would also have forced the numbering question. The existing newest
post (the Google AI Mode one) was simply given the new title, excerpt and category, keeping its
27 Oct 2026 date and No. 19 slot. The owner approved this.

**The last "Jaipur" in the blog is gone** (the Jaipur agency post became "Beyond Followers: Building
Relationships in the Design Industry"). With the shared guide's locations fixed the same day, the
site-wide Jaipur cleanup is complete.

### Pages taken off the shared copy today

| Page | Sections now scoped to the page | Still shared |
|---|---|---|
| `email-marketing` | stats, included, process, FAQs, Explore More + hero + its panel | `GUIDE` |
| `video-editing-animation` | process, included, FAQs | stats, Explore More, `GUIDE` |
| `graphic-designing` | process, included, FAQs | stats, Explore More, `GUIDE` |
| `performance-marketing` | process, included, FAQs | stats, Explore More, `GUIDE` |
| `custom-web-development` | hero, process, included, FAQs, Explore More | stats, `GUIDE` |

Constants are named `EMAIL_*`, `VIDEO_*`, `GRAPHIC_*`, `PERFORMANCE_*`, `WEB_*` and sit above
`metadata` in each `page.js`. None of these five pages rebuilt its `ServiceGuide` yet - they all still
spread the shared `GUIDE`, including the chapter headed "Social Media & Strategy FAQs".

### ⚠ Email Marketing is carrying copy written for a different service

**Unresolved, and the owner said "ignore email marketing for now".** Every section applied to
`email-marketing` is content-strategy / social-media copy. The words "email", "newsletter", "inbox",
"subscriber" and "open rate" appear **zero times** in the applied prose - every `email` match in that
file is a variable name, a comment, the H1 or the old metadata description.

The tell: the deck's first instruction was to rename the H1 to **"Content & Strategy"**, and its
Explore More row lists "Content & Strategy" as a *sibling link*. The rename was refused under the
standing rule, so the page now has an email title on a content-strategy body. Visible symptoms:

- "What's Included" card 03 is literally headed **"Social Media Management"**, the name of another
  service in the nav.
- The headline stat is **"5M+ Instagram Followers Added"** on a page about the channel you own.
- The hero panel (`EmailFlow`) still flies **envelopes into an inbox** under the label "Our creative
  process" (see below).
- `metadata.description` still says "the channel you own, working every week" - the old hero line,
  which no longer appears on the page.

Options put to the owner, none chosen: keep it there; revert the page and move the deck to
`original-content-copy`; or keep it and get real email copy later. The change is scoped to
`email-marketing/page.js` and `EmailFlow.js` (used only there), so a revert is clean.

### Hero panels: a counter's text is part of its wiring

`EmailFlow` is imported by one page only, so it was edited in place. Its dial **animated 0% → 42%
labelled "Open rate"**; the table replaced that with "06 STAGES", which is not a percentage, so it
had to be rewired rather than relabelled - the third time this has happened (`EventCoverage`'s
`Shots 0408`, `AboutStats`' `pad`). It now counts stages against a `TOTAL_STAGES = 6` constant,
zero-padded, three envelope steps stepping it 2 / 4 / 6.

**Consequence worth knowing:** the ring now fills *completely* each loop where it used to stop at 42%
of the circle. That follows from "06" being the final readout and could not be avoided.

**Two things in that panel were deliberately NOT done** (owner: "no design change either btw"):

1. The table asked for a "creative storyboard / content frames icon". Icons are design, so the panel
   still shows `Mail` / `MailCheck`. The metaphor no longer matches the words.
2. The bottom-right slot has **no `uppercase` class**, unlike the left label which gets caps from CSS.
   "MADE FOR THE DESIGN INDUSTRY" is therefore **hardcoded in capitals** so the caps in the table
   could be honoured without adding a style. It renders without the left label's letter-spacing.

### Dead links fixed in the shared `GUIDE` (the one shared-file edit)

The `related` chapter (07) pointed at **four services that were never built**
(`influencer-marketing`, `martech`, `media-buying`, `media-planning`) and at `/locations`, which does
not exist. That is a real 404 on every page still using the shared guide. Rule 2 says don't edit the
shared file, but this is not one page's copy - it is a 404 across ten pages - so it was fixed centrally
and the owner was told they can ask for it to be scoped instead.

| Was (404) | Now |
|---|---|
| Influencer Marketing & ORM | Social Media Management |
| Best Martech For Media | Marketing Automation |
| Best Media Buying Services | Performance Marketing |
| Best Media Planning Services | New Brand Launch & Rebranding |
| `/locations#jaipur|mumbai|dubai` | `#offices`, Jaipur dropped |

The two surviving links were relabelled to their `SERVICE_GROUPS` names. The intro sentence lost
Jaipur. **`#offices` here is a plain anchor jump, not the Lenis scroll `useOfficesJump()` does** -
same caveat as the shoot pages. `grep 'href: "' src/lib/brandServiceContent.js` now returns real
routes only.

### Explore More labels keep naming services that do not exist

Decks supply **labels but never hrefs**, and the labels drift from `SERVICE_GROUPS`. Rule used today:
**if a label exactly names a real service, point it there; otherwise keep the existing href and flag
it.** On `custom-web-development` that moved two links:

- "Project Shoots" → `/services/project-shoot` (was `video-editing-animation`)
- "Creative Shoots" → `/services/creative-shoot` (was `project-video-shoot`)

**Still wrong, needs an owner decision:** `email-marketing`'s **"Marketing & Brand Promotion" points at
`/services/project-video-shoot`**, and its "Content & Strategy" at `original-content-copy`. No service
carries either name, so there is nothing to repoint them to. Same open question as Event Shoots'
"Strategy & Content".

### Agent-written copy on the site (flag if the owner reviews it)

**The four `custom-web-development` FAQ answers are the agent's words, not the owner's.** The deck gave
the four questions and the "Good to Know" heading and **no answers at all**; the owner then said
"make and answer web dev faqs by yourself". They are marked with a comment in the file. They
deliberately contain no price, timeline, platform or CMS name and no performance claim.

This joins the four guide statements on the shoot pages (2026-12-08) as copy the owner has not
written. Everything else applied today is verbatim from the decks.

### Patterns confirmed again today

- **Every deck was a revision behind.** All five showed `Four steps, no surprises.` /
  Discover·Strategise·Create·Deliver and Content strategy·Design & reels·Community·Reporting in the
  current-text column, and the stats deck showed `3 / 1000+ / 7x / 95%`. The live pages have had the
  2026-12-08 set all along. The replacement column has been right every time (owner preference 9).
- **The Email Marketing stats table's replacement figures and labels were byte-identical to the live
  shared `STATS`.** Only the four descriptions actually changed.
- **Process headings arrive as one sentence and render as two masked lines.** Split this session:
  "From understanding your work / to telling its story.", "From raw footage / to final cut.",
  "From brief / to final artwork.", "From campaign brief / to results.", "From portfolio / to launch."
- **Decks open or close with instructions to a writer**, not page copy ("Keep the four-step layout…",
  "leave platform names, reporting frequency and performance claims out until the campaign scope
  confirms them"). None of it goes on the page.
- Pasted copy arrives with **curly apostrophes**; convert to straight to match the codebase. Keep
  `décor` accented.
- A table row whose replacement equals the current text (eyebrows, "EXPLORE MORE", "What's included")
  is common - verify rather than assume a change is wanted.

### Still open from this session

1. **Email Marketing's service mismatch** (above) - the big one.
2. **`email-marketing` Explore More links 01 and 04** point at pages their labels do not describe.
3. **`email-marketing`'s `metadata.description`** still quotes the deleted hero line.
4. **`EmailFlow`'s envelope icons** under creative-process copy.
5. **The five pages still spread the shared `GUIDE`**, so each still shows the "Social Media &
   Strategy FAQs" chapter and social-media guide bodies. Only the links inside chapter 07 were fixed.
6. **`STATS` and `EXPLORE` are still shared** on video-editing, graphic-designing and
   performance-marketing - no deck arrived for those two sections on those pages.
7. **The blog's dates and read times are still placeholders** - no deck supplied either. 19 posts
   carry Mar-Oct 2026 dates and 2-5 min read times that were invented for the reference build.
8. **`/blog/<slug>` still does not exist**, so all 19 cards 404. Slugs were renamed freely today on
   that basis; once post pages ship, renaming costs redirects.
9. **Remaining split-hero pages still fully on shared copy:** `social-media-management`,
   `original-content-copy`, `campaign-planning`, `brand-launch-rebranding`, `marketing-automation`.
   Done so far: the five shoot pages (2026-12-08) and the five above.

## 0b. Previous session (2026-12-08)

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

### Shoot pages: Campaign, Event, Project, Interviews & Testimonials

Four pages were taken from "shared copy everywhere" to **fully self-contained**, following the
`creative-shoot` pattern. Each now defines its own constants in its `page.js` and imports **nothing**
from `brandServiceContent.js` except `GUIDE`, which it spreads and overrides:

```js
const X_GUIDE = {
  ...GUIDE,
  eyebrow, statement, marquee: X_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};
```

`CHAPTERS` is a sparse array indexed to the shared chapters: 0-4 are the page's own, index 5 is
literal `undefined` (chapter 06 "Latest articles" keeps the shared body - `{...undefined}` spreads to
nothing, which is why the hole is safe), index 6 is the rebuilt Related services. Each page holds:
`X_STATS`, `X_INCLUDED`, `X_PROCESS`, `X_FAQS` (the mid-page `AboutFaq`), `GUIDE_FAQS` (the eight in
the guide), `CHAPTERS`, `X_MARQUEE`, `X_GUIDE`.

**The two FAQ sets are deliberate.** Every one of these pages has a short four-question block
mid-page and a separate eight-question chapter in the guide, with overlapping subjects in different
words. The owner supplied both decks; don't "deduplicate" them.

**Hero panels were edited in place** - `CampaignCrop`, `EventCoverage`, `ShootCallSheet` are each
imported by exactly one page, so there is nothing to scope. Check the import count before doing this
on any other panel. Two had **live counters whose text was part of the label**, and both had to be
rewired, not just relabelled:

- `EventCoverage` counted `Shots 0408` upward; it now reads `Frame 01 / 05`, driven off the existing
  `SHOTS` constant so the total stays correct if the thumb count changes.
- `AboutStats` animates each figure from 0. For `01`-`04` cards that count-up looks odd but was kept
  (owner preference 4: never remove an effect unasked); `pad` only makes it zero-pad while counting.

**Chapter 07 was rebuilt on all four.** The shared version links to four services that were never
built (`influencer-marketing`, `martech`, `media-buying`, `media-planning`) and to `/locations`,
which does not exist either. The replacements use **real routes with their `SERVICE_GROUPS` labels**,
drop Jaipur, and point the city links at `#offices` (the footer block the navbar's Locations item
uses). Note `#offices` is a plain anchor jump here, not the Lenis scroll `useOfficesJump()` does -
route these through that helper, or at `/locations` once it exists. **The other 11 split-hero pages
still carry the Jaipur sentence and the four dead links.**

**Eyebrow and statement**: the owner approved rewriting the guide header on Campaign Shoots, and the
same was applied to the other three. **Those four statements are the agent's words, not the owner's**
- no deck covered them. Flag them if the owner reviews the guide block.

Also from these decks, as patterns worth reusing:

- **Headings arrive as one sentence but render as two masked lines.** "Every moment has its place.",
  "Good conversations make great stories.", "Every space has a story. We know where to look." were
  each split across the existing two lines; the owner was told each time and has not objected.
- **Article chapters split their opening paragraph** into `highlight` (the marker-swept sentence) and
  `lead`. Split at the first full stop; where the first sentence is the whole paragraph, split at a
  comma so `lead` is not empty.
- **The decks' prose sections are instructions to a writer, not page copy** ("This section should
  explain…", "Retain the existing four blocks"). None of it goes on the page.
- Decks keep asking to "retain the **ASK US YOURS** CTA". There is no such CTA; the button reads
  "Ask us a question". Left alone each time, owner told.
- **Mockups show card grids the renderers don't have** (2x2 for chapter 03, three-up for 02). The
  owner says "ignore any design changes no matter what instructions say" - apply copy, say what you
  skipped.

Cut-off screenshots whose wording is still **unconfirmed**: Interviews step 04 ends
"...allowing room for genuine, **unscripted moments**" - the last two words are invented, the deck
was clipped. (Creative Shoot's "...grow its **presence**", from the earlier session, is still open
too.)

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
8. **The remaining 10 split-hero pages still show social-media copy that does not fit them** -
   the guide's "Social Media & Strategy FAQs" chapter, the social-media guide bodies, the shared
   `STATS`/`INCLUDED`/`PROCESS`, the "Review"-repeating marquee and chapter 07's dead links.
   Expected: the owner is working through services one at a time. Done so far: `creative-shoot`,
   `campaign-shoot`, `event-shoot`, `project-shoot`, `interviews-testimonials`.
8a. **Screenshots in the decks are consistently one revision behind.** Every stats table this
   session showed `3 / 1000+ / 7x / 95%` while the live pages had the newer four. The replacement
   column has been right each time; apply it and say the current-text column did not match
   (owner preference 9).
8b. **Explore More rows are uneven.** Project Shoots and Interviews have **three** links because
   their tables listed three; every other page has four. Possibly clipped tables - worth asking.
   Campaign Shoots uses the decks' pluralised labels ("Creative Shoots"), while Event and Project
   chapter 07 use the exact `SERVICE_GROUPS` labels ("Creative Shoot"). Pick one before launch.
8c. **"Strategy & Content" on Event Shoots is a guess.** No service has that name; it points at
   `social-media-management`. "Video Production" on the same row points at `project-video-shoot`,
   whose own H1 is "Project Video Shoot" - a label/title mismatch the owner has not ruled on.
9. **SEO questions were dropped.** The 11-question FAQ included the reference's search-targeted
   wording ("social media management cost in India", "agency in Jaipur", "local vs freelance"). The
   six replacements are all generic. Deliberate, but it changes what these pages can rank for.

## 0c. Previous session (2026-12-07): home page copy + typography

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
   alone. See sections 0 and 0b.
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
| `/blog` | `src/app/blog/page.js` | `BlogIndex` (header, category pills, featured carousel through every post in the filter, 4-col grid of the rest, 15 per page, numbered pagination). Posts in `lib/blogPosts.js`. Categories renamed 2026-12-09: Brand & Positioning / Content & Strategy / Film & Production / Platform Insights / AID Perspectives |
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
  `AboutFaq` `faqs` and `lines`, `ServiceHero` `eyebrow`/`cta`, `ServiceSplitHero` `cta`, a
  `ServiceGuide` faq chapter's `showCount`/`cta`, and `AboutStats`' per-stat `pad`.
- **Eleven service pages are fully self-contained**: `creative-shoot`, `campaign-shoot`,
  `event-shoot`, `project-shoot`, `interviews-testimonials` (2026-12-08), plus
  `social-media-management`, `original-content-copy`, `campaign-planning`,
  `brand-launch-rebranding`, `marketing-automation` and `email-marketing` (2026-12-09, second
  pass). Copy one of them for the next service rather than a page that still reads from
  `brandServiceContent.js`. `campaign-shoot` is the clearest worked example of the sparse
  `CHAPTERS` guide override.
- `video-editing-animation`, `graphic-designing`, `performance-marketing` and
  `custom-web-development` are **partly** scoped: their included/process/FAQ sections are local, but
  they still spread the shared `GUIDE` (and `STATS`, plus `EXPLORE` on the first three). Good
  templates for the section constants, not for the guide block. **They are the only four pages still
  using `brandServiceContent.js`, and its copy is social media management copy that fits none of
  them.**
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
- Blog posts (`lib/blogPosts.js`): **titles, excerpts, categories and slugs are all the owner's as of
  2026-12-09**; the Sage-reference copy is gone. **Still placeholder: every `date` and `read` value.**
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

`/services` index, `/work/<slug>`, `/work/industries/<slug>`, `/blog/<slug>` (post pages), `/locations` (incl. `#jaipur` etc.; **nothing links here any more** - the shared guide was repointed at `#offices` on 2026-12-09, and `/services/influencer-marketing`, `/martech`, `/media-buying`, `/media-planning` are likewise no longer linked from anywhere), `/career/full-time` and `/career/freelance` (linked from the Careers page buttons), `/terms`, `/privacy`.

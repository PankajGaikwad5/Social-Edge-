import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import DraftTyper from "@/components/DraftTyper";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Original Content & Copy's own four-card strip. Figures are the agency figures from
// the Social Edge client deck; the descriptions are written for this page.
const CONTENT_STATS = [
  {
    value: 350,
    suffix: "+",
    label: "Clients Served",
    body: "Brand voices developed across architecture, interiors, design and businesses beyond the industry.",
  },
  {
    value: 7,
    suffix: "+",
    label: "Years of Experience",
    body: "Years spent writing about design work for the people who commission it.",
  },
  {
    value: 5,
    suffix: "M+",
    label: "Instagram Followers Added",
    body: "Audience growth across the accounts whose content and copy we have written.",
  },
  {
    value: 100,
    suffix: "M+",
    label: "Total Views Clocked",
    body: "Cumulative views on the content our writing has carried.",
  },
];

// Original Content & Copy's own "What's Included" cards.
const CONTENT_INCLUDED = [
  {
    title: "Brand Voice & Messaging",
    body: "How your studio sounds in writing, what it says first and the words it uses, set down so every piece reads as the same practice.",
  },
  {
    title: "Social Copy & Captions",
    body: "Captions, carousel copy and hooks that give a project context instead of describing what the image already shows.",
  },
  {
    title: "Scripts & Narration",
    body: "Scripts for reels, walkthroughs, project films and interviews, written to the length and pacing the edit needs.",
  },
  {
    title: "Long-Form & Website Copy",
    body: "Project narratives, studio profiles, service pages and case studies for your site, portfolio and proposals.",
  },
];

// Original Content & Copy's own "How we work" stages.
const CONTENT_PROCESS = [
  {
    title: "Read the Work",
    body: "We go through your projects, drawings and existing material, and talk to you about the decisions behind them, because that is where the writing comes from.",
  },
  {
    title: "Find the Angle",
    body: "We agree on what each piece is actually about, who it is for and what it should leave the reader understanding.",
  },
  {
    title: "Write the Draft",
    body: "We write it in your voice, at the length the format needs, and send it to you with the reasoning behind any choice you might question.",
  },
  {
    title: "Refine & Finalise",
    body: "We take your corrections, tighten the copy and hand over final text ready for design, edit or publication.",
  },
];

// Original Content & Copy's own mid-page questions.
const CONTENT_FAQS = [
  {
    q: "Will the writing sound like us?",
    a: "That is the point of the first stage. We start from how you already talk about your work, in your notes, your proposals and your conversations with clients, and write from there. Where no voice has been set down yet, we agree on one before the first draft.",
  },
  {
    q: "Do you write only social captions?",
    a: "No. Captions and carousel copy are part of it, but so are scripts for reels and films, project narratives, website and profile copy, newsletters and case studies. Most studios need the same voice across all of them.",
  },
  {
    q: "How much do you need to know about a project?",
    a: "Enough to write something only your studio could have written. Usually that means the brief, the constraints, what changed along the way and the detail you are proudest of. A short conversation with whoever led the project is worth more than a long document.",
  },
  {
    q: "Can you work with copy we have already written?",
    a: "Yes. We can edit, restructure and tighten existing text, or use it as the basis for a voice to apply more widely. Tell us what has to stay and we will work around it.",
  },
];

// Guide FAQ chapter: eight questions for the long-form block, separate from the
// mid-page four. Written for this page.
const GUIDE_FAQS = [
  {
    q: "What does original content and copywriting cover?",
    a: "Everything your brand says in words. Brand voice and messaging, social captions and carousel copy, scripts for reels and films, project narratives, website and profile copy, newsletters, and case studies. We agree on which of these a project includes before work starts.",
  },
  {
    q: "Why does writing matter when the work is visual?",
    a: "Because images are read quickly and forgotten quickly. A photograph of a finished space tells someone it looks good; it does not tell them why the plan changed, which material took three attempts, or how the brief was solved. Those are the things that make a prospective client trust a studio enough to call it.",
  },
  {
    q: "How do you establish a brand voice?",
    a: "By listening to how you already describe your own work, then deciding what to keep. We look at your existing material and talk to the people who present to clients. From that we set down the tone, the vocabulary, the things you claim and the things you never say, so the writing stays consistent whoever is briefing it.",
  },
  {
    q: "Do you write in both English and other languages?",
    a: "We write in English. Where a campaign needs another language, tell us at the briefing stage and we will confirm what we can cover for that scope before it is agreed.",
  },
  {
    q: "How many rounds of revision are included?",
    a: "We agree the number of review rounds in the scope, so it is clear from the start. In practice most copy settles in one or two rounds once the voice and the angle have been agreed, because the disagreements that cause rewriting tend to surface before the writing does.",
  },
  {
    q: "Can you write scripts for content we are shooting ourselves?",
    a: "Yes. We can write to a planned shoot or to footage you already have. For a script we need to know the intended length, the platform and who is speaking; for existing footage we write to what is actually in the edit.",
  },
  {
    q: "What determines the cost?",
    a: "The volume of copy, the formats involved, how much research or project access each piece needs, and whether brand voice work is part of the engagement. Once the scope is clear we share a proposal setting out the deliverables.",
  },
  {
    q: "How do we get started?",
    a: "Send us a project or two you would like written about, and anything you have already written that you like or dislike. That is usually enough for a first conversation about voice, scope and where the writing would make the most difference.",
  },
];

// Chapters 01-05 and 07, merged per index over the shared GUIDE chapters.
// 06 Latest articles keeps the shared body.
const CHAPTERS = [
  {
    title: "The Caption Is Doing More Work Than You Think",
    highlight: "Most design studios post an image and describe it. The image already did that.",
    lead: "What the reader cannot see is the part worth saying: the constraint that shaped the plan, the material that was tried and abandoned, the reason a wall moved two feet to the left.",
    quote: "Write the part the photograph cannot show.",
    paragraphs: [
      "Copy for a design practice is not decoration around a picture. It is the only place the thinking becomes legible. A prospective client scrolling past a finished room is deciding whether you are a studio that produces nice images or a studio that solves problems, and the words are what settles that question.",
      "So we write from the project, not from the photograph. That means asking what changed, what was difficult and what you would do differently, then finding the version of that story which belongs in a caption, a script or a case study. The same project can carry all three, as long as each one is written for how it will actually be read.",
    ],
  },
  {
    title: "How a Piece of Writing Gets Made",
    intro:
      "Writing goes through the same six stages whether it is a caption or a case study. The early stages are where the disagreements get resolved, which is why the later ones rarely need rewriting.",
    steps: [
      {
        title: "Brief & Brand Voice",
        body: "We agree what the piece is for, who it addresses, and how your studio sounds in writing before anything is drafted.",
      },
      {
        title: "Research & Access",
        body: "We go through the project material and talk to whoever led the work, to find the detail that makes it specific to you.",
      },
      {
        title: "Angle & Outline",
        body: "We decide what the piece is actually about and structure it, so the shape is agreed before the sentences are.",
      },
      {
        title: "Writing the Draft",
        body: "We write to the format and length required, in your voice, with the reasoning behind any choice you might question.",
      },
      {
        title: "Review & Refine",
        body: "You mark up the draft; we take the corrections, tighten the copy and resolve anything factual that needs confirming.",
      },
      {
        title: "Final Handover",
        body: "Final text is delivered ready for design, edit or publication, with any variants the format needs.",
      },
    ],
  },
  {
    title: "What We Write",
    steps: [
      {
        title: "Social Copy",
        body: "Captions, carousel copy and hooks that give a project context rather than narrating the image.",
      },
      {
        title: "Scripts",
        body: "Reels, walkthroughs, project films and interviews, written to the pacing and length the edit needs.",
      },
      {
        title: "Project Narratives",
        body: "The story of a project told properly, for case studies, awards submissions and portfolio pages.",
      },
      {
        title: "Website & Profile Copy",
        body: "Studio profiles, service pages and about copy that explain how you work to someone deciding whether to enquire.",
      },
    ],
  },
  {
    title: "One Voice, Across Everything",
    highlight: "A studio that sounds different on every platform reads as a studio that has not decided what it is.",
    lead: "The point of agreeing a voice early is that it travels. The same practice should be recognisable in a caption, a proposal and a newsletter, even though each one is read in a completely different frame of mind.",
    paragraphs: [
      "That does not mean writing the same sentence everywhere. A caption is read in two seconds while someone is scrolling; a case study is read by someone who has already decided to take you seriously. The register changes, the length changes and the amount of detail changes. What stays constant is the vocabulary, the claims you are willing to make and the things you never say.",
      "Once that is set down, the writing scales. New content can be briefed quickly, several people can work on it without the tone drifting, and you can tell immediately when something does not sound like your studio. It also means the copy on your website, in your deck and in your feed stop contradicting one another, which is more common than most practices realise.",
    ],
  },
  { title: "Content & Copywriting FAQs", faqs: GUIDE_FAQS },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    intro: [
      { text: "Content and copywriting is handled by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", writing for architecture, interiors and design brands across India and the UAE." },
    ],
    links: [
      { label: "Social Media Management", href: "/services/social-media-management" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
      { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
      { label: "Campaign Planning", href: "/services/campaign-planning" },
      { label: "New Brand Launch & Rebranding", href: "/services/brand-launch-rebranding" },
      { label: "Interviews / Testimonials", href: "/services/interviews-testimonials" },
      { label: "Custom Web Development", href: "/services/custom-web-development" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Original Content & Copy's own outline marquee.
const CONTENT_MARQUEE = [
  "Brand Voice",
  "Messaging",
  "Captions & Social Copy",
  "Scripts & Narration",
  "Project Narratives",
  "Website & Profile Copy",
  "Case Studies",
];

// Original Content & Copy's own Explore More row. Real SERVICE_GROUPS labels and routes.
const CONTENT_EXPLORE = [
  { label: "Social Media Management", href: "/services/social-media-management" },
  { label: "Graphic Designing", href: "/services/graphic-designing" },
  { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
  { label: "Interviews / Testimonials", href: "/services/interviews-testimonials" },
];

const CONTENT_GUIDE = {
  ...GUIDE,
  eyebrow: "More about content & copywriting",
  tag: "Brand & Creative",
  statement: [
    { text: "Social Edge writes for architecture, interiors and design brands, turning the decisions behind a project into captions, scripts and narratives that read as " },
    { text: "one studio with one voice.", accent: true },
  ],
  marquee: CONTENT_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Original Content & Copywriting | Social Edge",
  description:
    "Content and copywriting for architecture, interiors and design brands: brand voice, captions, scripts and project narratives from Social Edge.",
};

export default function OriginalContentCopyPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Original Content & Copywriting"
        eyebrow="Brand voice, captions, scripts & long-form"
        lines={["Original Content", "& Copywriting"]}
        body="Writing that explains the thinking behind your work, in a voice that stays the same wherever people read it."
        cta="Start a Project"
        visual={<DraftTyper />}
      />
      <AboutStats stats={CONTENT_STATS} />
      <ServiceIncluded title="What's Included" items={CONTENT_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From the first draft", "to the final word."]} steps={CONTENT_PROCESS} />
      <AboutFaq lines={["Common", "Questions"]} faqs={CONTENT_FAQS} />
      <ExploreMore links={CONTENT_EXPLORE} />
      <ServiceGuide {...CONTENT_GUIDE} />
    </main>
  );
}

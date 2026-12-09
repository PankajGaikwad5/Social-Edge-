import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import ExploreMore from "@/components/ExploreMore";
import RebrandMorph from "@/components/RebrandMorph";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Brand Launch & Rebranding's own four-card strip. Figures are the agency figures
// from the Social Edge client deck; the descriptions are written for this page.
const BRAND_STATS = [
  {
    value: 350,
    suffix: "+",
    label: "Clients Served",
    body: "New practices, established studios and design brands repositioning for a different kind of client.",
  },
  {
    value: 7,
    suffix: "+",
    label: "Years of Experience",
    body: "Years spent launching and relaunching brands in the design industry.",
  },
  {
    value: 5,
    suffix: "M+",
    label: "Instagram Followers Added",
    body: "Audience growth across the accounts we have built from launch or rebuilt after a rebrand.",
  },
  {
    value: 100,
    suffix: "M+",
    label: "Total Views Clocked",
    body: "Cumulative views on the launch and relaunch content we have produced.",
  },
];

// Brand Launch & Rebranding's own "What's Included" cards.
const BRAND_INCLUDED = [
  {
    title: "Positioning",
    body: "What your practice is for, who it is for and what it should be known for, settled before anything is designed or written.",
  },
  {
    title: "Verbal & Visual Direction",
    body: "The voice, vocabulary and visual language your brand uses online, set down so it stays consistent as it is applied.",
  },
  {
    title: "Launch Content",
    body: "The announcement, the first body of work and the content that explains the change to people who knew the old brand.",
  },
  {
    title: "Rollout & Migration",
    body: "A sequenced plan for updating profiles, handles, bios, highlights and existing content without losing what already works.",
  },
];

// Brand Launch & Rebranding's own "How we work" stages.
const BRAND_PROCESS = [
  {
    title: "Audit & Discovery",
    body: "We look at where you stand now, what the existing presence is doing for you and what people already associate with your name.",
  },
  {
    title: "Decide the Position",
    body: "We agree what the brand stands for, which work leads and which audience it is addressing, before a single asset is made.",
  },
  {
    title: "Build the Direction",
    body: "We develop the voice and the visual language for your channels and show you how they look applied to real content.",
  },
  {
    title: "Launch & Roll Out",
    body: "We produce the launch content, sequence the changes across your channels and keep publishing through the transition.",
  },
];

// Brand Launch & Rebranding's own mid-page questions.
const BRAND_FAQS = [
  {
    q: "Do you design logos and full visual identities?",
    a: "Our work centres on how a brand behaves and looks across its digital presence: positioning, voice, visual direction for content, and the launch itself. If a new logotype or complete identity system is needed, tell us early so we can scope that part properly or work alongside whoever is delivering it.",
  },
  {
    q: "We have followers and old posts. Do we lose them?",
    a: "Not if the change is sequenced properly. In most cases the account stays and the brand around it changes, which keeps your audience and your history. We agree what is archived, what is kept and what is reworked before anything is removed.",
  },
  {
    q: "How long does a rebrand take to show up publicly?",
    a: "The decisions take longer than the execution. Positioning and direction are the slow part; once they are agreed, the visible rollout happens to a dated plan you can see. We would rather spend an extra fortnight on the position than relaunch twice.",
  },
  {
    q: "We are a new practice with no work published yet. Can you still help?",
    a: "Yes, and it is often easier. Launching means there is nothing to undo. We work from the projects you have, including early or unbuilt ones, and set up a presence that will still fit when the portfolio has grown.",
  },
];

// Guide FAQ chapter: eight questions for the long-form block, separate from the
// mid-page four. Written for this page.
const GUIDE_FAQS = [
  {
    q: "What is the difference between a brand launch and a rebrand?",
    a: "A launch starts from nothing: no audience, no history, no expectations to manage. A rebrand has all three, which makes it the harder of the two. The work is similar, but a rebrand has to account for what people already believe about you and decide what to carry forward.",
  },
  {
    q: "How do you know a rebrand is the right answer?",
    a: "Often it is not. If the work is strong and the presence is simply inconsistent, that is a content and strategy problem, not an identity one. A rebrand is worth it when the name, the positioning or the audience has genuinely changed, or when the brand is actively attracting the wrong enquiries.",
  },
  {
    q: "What does positioning mean in practice?",
    a: "Deciding what you want to be called first for, and accepting what you are giving up by choosing it. A studio that positions around hospitality interiors will be remembered for that and asked about it; one that positions around everything is remembered for nothing. The uncomfortable part of the process is the narrowing.",
  },
  {
    q: "Do we have to change our handle and name?",
    a: "Only if the name itself has changed. Where it has, the handle, bio, highlight covers and linked destinations all need sequencing so people who search for the old name still find you. Where the name stays, the brand can change around it without breaking anything.",
  },
  {
    q: "What happens to our existing content?",
    a: "We go through it and decide what holds up, what can be reworked and what should be archived. A feed that jumps from the old brand to the new one with no acknowledgement reads as a mistake, so part of the launch content is usually about explaining the change rather than pretending it did not happen.",
  },
  {
    q: "Will you work with our architect, designer or existing agency?",
    a: "Yes. Many practices already have a designer they trust or an identity in progress. Tell us who is doing what and we will scope our part around it, so the digital brand follows the identity rather than contradicting it.",
  },
  {
    q: "What determines the cost?",
    a: "How much is being decided versus executed, whether the identity work is included, how much launch content is produced, and how much existing material has to be migrated or reworked. Once the scope is clear we share a proposal with the stages and deliverables set out.",
  },
  {
    q: "How do we get started?",
    a: "Tell us where the brand stands now and what has changed, whether that is the work, the audience or the name. We will go through the current presence and tell you honestly whether what you need is a rebrand or a better-run version of what you already have.",
  },
];

// Chapters 01-05 and 07, merged per index over the shared GUIDE chapters.
// 06 Latest articles keeps the shared body.
const CHAPTERS = [
  {
    title: "Most Studios Do Not Need a New Logo",
    highlight: "They need to decide what they want to be known for, which is a harder and cheaper problem.",
    lead: "A rebrand is often reached for when the real issue is that the practice is presenting itself as capable of everything, and is therefore memorable for nothing.",
    quote: "Deciding what you are for means accepting what you are not.",
    paragraphs: [
      "We start by being honest about which problem you actually have. If the work is good and the presence is simply inconsistent, a rebrand will not fix it and will cost you your existing recognition in the process. If the name, the audience or the direction of the practice has genuinely changed, then the brand is the thing that needs to move.",
      "Where a change is warranted, the valuable part is the narrowing. A studio that commits to being known for hospitality interiors, or for material-led residential work, gets asked about that work specifically. That is what positioning buys: not a wider audience, but a more accurate one, and enquiries that are already pointed at what you want to do.",
    ],
  },
  {
    title: "How a Launch or Rebrand Runs",
    intro:
      "The first three stages are decisions and the last three are execution. Rushing the decisions is what causes a practice to relaunch twice in two years.",
    steps: [
      {
        title: "Audit & Discovery",
        body: "We assess the current presence, what it is doing for you and what your name already means to the people who know it.",
      },
      {
        title: "Positioning",
        body: "We agree what the practice is for, who it addresses and what it should be known for first.",
      },
      {
        title: "Verbal & Visual Direction",
        body: "We develop the voice, vocabulary and visual language for your channels, and show them applied to real content.",
      },
      {
        title: "Launch Content",
        body: "We produce the announcement and the first body of work, including the content that explains the change.",
      },
      {
        title: "Rollout & Migration",
        body: "Profiles, bios, handles, highlights and existing content are updated in sequence so nothing breaks or disappears.",
      },
      {
        title: "Review & Settle",
        body: "We watch how the new presence performs, correct what is not landing and hand over a brand that can be run consistently.",
      },
    ],
  },
  {
    title: "What We Launch",
    steps: [
      {
        title: "New Practices",
        body: "A first presence for a studio with no audience yet, built to still fit once the portfolio has grown.",
      },
      {
        title: "Rebrands & Repositioning",
        body: "An established practice changing its name, its direction or the kind of client it wants to attract.",
      },
      {
        title: "New Verticals & Collections",
        body: "A product line, collection or sub-brand that needs its own identity without detaching from the parent.",
      },
      {
        title: "Founder & Personal Brands",
        body: "A principal or founder building recognition in their own name alongside the practice.",
      },
    ],
  },
  {
    title: "The Week After Is the Part That Decides It",
    highlight: "A relaunch is judged by what follows it, not by the announcement post.",
    lead: "The most common failure is a brand that changes convincingly for a fortnight and then reverts, because nobody decided who would run it once the launch was over.",
    paragraphs: [
      "So the rollout is built to be sustainable rather than impressive. We set down the voice and the visual direction in a form your team can actually apply, agree the posting rhythm the practice can genuinely keep, and make sure the first month of content exists before the announcement goes out rather than after.",
      "We also keep publishing through the transition. A feed that goes quiet during a rebrand loses the momentum that made the rebrand worth doing, and an audience that was told something is changing expects to see what. The launch content is therefore planned as a sequence that explains the change, shows the work behind it and gives people a reason to keep paying attention.",
    ],
  },
  { title: "Brand Launch & Rebranding FAQs", faqs: GUIDE_FAQS },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    intro: [
      { text: "Brand launches and rebrands are handled by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", working with architecture, interiors and design practices across India and the UAE." },
    ],
    links: [
      { label: "Social Media Management", href: "/services/social-media-management" },
      { label: "Original Content & Copy", href: "/services/original-content-copy" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
      { label: "Campaign Planning", href: "/services/campaign-planning" },
      { label: "Custom Web Development", href: "/services/custom-web-development" },
      { label: "Creative Shoot", href: "/services/creative-shoot" },
      { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Brand Launch & Rebranding's own outline marquee.
const BRAND_MARQUEE = [
  "Brand Audits",
  "Positioning",
  "Verbal Identity",
  "Visual Direction",
  "Launch Content",
  "Channel Migration",
  "Founder Branding",
];

// Brand Launch & Rebranding's own Explore More row. Real SERVICE_GROUPS labels and routes.
const BRAND_EXPLORE = [
  { label: "Social Media Management", href: "/services/social-media-management" },
  { label: "Original Content & Copy", href: "/services/original-content-copy" },
  { label: "Graphic Designing", href: "/services/graphic-designing" },
  { label: "Custom Web Development", href: "/services/custom-web-development" },
];

const BRAND_GUIDE = {
  ...GUIDE,
  eyebrow: "More about brand launches & rebranding",
  tag: "Brand & Creative",
  statement: [
    { text: "Social Edge launches and relaunches design brands, settling what a practice is known for and then building the voice, visual direction and content " },
    { text: "that make the change stick.", accent: true },
  ],
  marquee: BRAND_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "New Brand Launch & Rebranding | Social Edge",
  description:
    "Brand launches and rebranding for architecture, interiors and design practices: positioning, voice, visual direction and launch rollout from Social Edge.",
};

export default function BrandLaunchRebrandingPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="New Brand Launch & Rebranding"
        eyebrow="Positioning, voice & launch"
        lines={["New Brand Launch", "& Rebranding"]}
        body="Launch a new practice, or reposition an established one, without losing the recognition you have already earned."
        cta="Discuss a Rebrand"
        visual={<RebrandMorph />}
      />
      <AboutStats stats={BRAND_STATS} />
      <ServiceIncluded title="What's Included" items={BRAND_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From where you stand", "to what you stand for."]} steps={BRAND_PROCESS} />
      <AboutFaq lines={["Common", "Questions"]} faqs={BRAND_FAQS} />
      <ExploreMore links={BRAND_EXPLORE} />
      <ServiceGuide {...BRAND_GUIDE} />
    </main>
  );
}

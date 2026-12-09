import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import ExploreMore from "@/components/ExploreMore";
import LiveFeed from "@/components/LiveFeed";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Social Media Management's own four-card strip. Figures are the agency figures from
// the Social Edge client deck (350+ / 7+ yrs / 5M+ / 100M+); the descriptions are
// written for this page. Scoped through AboutStats' `stats` prop.
const SOCIAL_STATS = [
  {
    value: 350,
    suffix: "+",
    label: "Clients Served",
    body: "Architects, interior designers, design studios and product brands, alongside work beyond the design industry.",
  },
  {
    value: 7,
    suffix: "+",
    label: "Years of Experience",
    body: "Years spent planning, producing and publishing content for design-led brands.",
  },
  {
    value: 5,
    suffix: "M+",
    label: "Instagram Followers Added",
    body: "Cumulative audience growth across the Instagram accounts we have managed.",
  },
  {
    value: 100,
    suffix: "M+",
    label: "Total Views Clocked",
    body: "Cumulative views on the content and campaigns we have produced for our clients.",
  },
];

// Social Media Management's own "What's Included" cards.
const SOCIAL_INCLUDED = [
  {
    title: "Strategy & Planning",
    body: "A monthly plan built around your projects, launches and the people you want to reach, so you can see what is going out and why.",
  },
  {
    title: "Content & Creative",
    body: "Captions, carousels, statics and reels produced in house, in your studio's voice and visual language.",
  },
  {
    title: "Account Management",
    body: "Scheduling, publishing, comments and messages handled day to day, so your channels stay active without you chasing them.",
  },
  {
    title: "Reporting & Insights",
    body: "A plain-language monthly read on what people watched, saved and responded to, and what that means for the next plan.",
  },
];

// Social Media Management's own "How we work" stages.
const SOCIAL_PROCESS = [
  {
    title: "Discovery & Strategy",
    body: "We go through your portfolio, your current channels and your upcoming work, then agree on who you want to reach and what your channels should be doing for you.",
  },
  {
    title: "Content Ideation",
    body: "We decide which projects, details and ideas are worth a post, and map them into a calendar you can see before anything is made.",
  },
  {
    title: "Production & Review",
    body: "We write, design and edit each piece, then share it with you for approval before it goes anywhere near a feed.",
  },
  {
    title: "Publishing & Insights",
    body: "We schedule and publish the approved content, then look at how it performed and use that to shape the following month.",
  },
];

// Social Media Management's own mid-page questions.
const SOCIAL_FAQS = [
  {
    q: "Which platforms do you manage?",
    a: "Most often Instagram and LinkedIn, with Pinterest and YouTube added where they suit the work. We agree on the channels at the start, based on who you want to reach rather than on covering everything at once.",
  },
  {
    q: "How often will you post?",
    a: "We agree on a posting rhythm your studio can sustain and your audience can follow. You will see the planned content in a calendar before it is produced, so the frequency is clear and nothing goes live unapproved.",
  },
  {
    q: "Do we need professional photographs or videos before starting?",
    a: "Not necessarily. We begin by reviewing the project material you already have, identify what can be used and tell you where new visuals would make a difference. If a shoot is needed, we can plan one.",
  },
  {
    q: "How much of our time will this take?",
    a: "The early conversations and the monthly approvals. Beyond that we need project details and access to your material; the planning, production, publishing and reporting sit with us.",
  },
];

// Guide FAQ chapter: eight questions for the long-form block, separate from the
// mid-page four above. Both sets are deliberate; they cover overlapping ground in
// different words. These eight were written for this page.
const GUIDE_FAQS = [
  {
    q: "What does social media management actually include?",
    a: "Planning what to post, producing it, publishing it and reporting on it. In practice that means a monthly content plan, captions and copy, design and short-form editing, scheduling, replying to comments and messages, and a monthly read on performance. We confirm the channels, formats and frequency in the scope before work begins.",
  },
  {
    q: "Why do you focus on architecture, interiors and design?",
    a: "Because the work needs explaining, not just showing. A finished photograph rarely conveys the decision behind a layout, the reason a material was chosen or how a space is actually used. Knowing the industry means we can find those stories in a project without having to be walked through them each time.",
  },
  {
    q: "We already post, but nothing happens. What changes?",
    a: "Usually the problem is not frequency, it is that each post stands alone. We start by agreeing what your channels are meant to achieve, then build a plan where posts relate to one another, so a project reveal, a process detail and a studio story add up to a clear picture of how you work.",
  },
  {
    q: "Who writes the captions and makes the content?",
    a: "Our own team. A social media manager owns the strategy and the schedule, a designer owns the visual quality and brand consistency, and an editor owns the pacing and storytelling of anything that moves. You approve the work before it is published.",
  },
  {
    q: "How involved do we need to be?",
    a: "Enough to keep the content accurate. We need project details, your material and your approvals; we do not need you in the day-to-day. Most studios settle into a monthly review of the plan and a quick round of approvals before publishing.",
  },
  {
    q: "How do you measure whether it is working?",
    a: "Against what you said you wanted. For a project reveal that might be reach, saves and watch time. If the aim is enquiries, we agree upfront on what can honestly be tracked, report it plainly and use the result to guide the next round rather than claiming credit for everything that follows.",
  },
  {
    q: "What determines the cost?",
    a: "The channels involved, how much content is produced each month, the formats it takes and how much production is required. Once we understand the brief we share a proposal with the scope set out, so you can see what is included before committing.",
  },
  {
    q: "How do we get started?",
    a: "Tell us about your practice, the work you want to be known for and what you would like your channels to do. We will go through your current presence, discuss what is realistic and take you through how we would approach it.",
  },
];

// Chapters 01-05 and 07, merged per index over the shared GUIDE chapters so each one
// keeps its renderer type and only the copy changes. 06 Latest articles keeps the
// shared body. The platform chapter below follows the Social Edge client deck.
const CHAPTERS = [
  {
    title: "Showing the Work Is Not the Same as Explaining It",
    highlight: "A photograph shows the finished room. It rarely shows why the room works.",
    lead: "That gap is where most design studios lose the people who would have hired them. The image gets admired, scrolled past and forgotten, because nothing in it explains the thinking that produced it.",
    quote: "Show the decisions that shaped the work, not only the result.",
    paragraphs: [
      "A carousel can explain why a layout changed halfway through. A reel can show how two rooms connect in a way no single frame manages. A caption can name the material you tested and rejected before you found the right one. None of that requires new photography; it requires someone to notice which parts of a project are worth spending time on.",
      "That is the work we do. We go through a project the way a prospective client would, looking for the decisions, details and constraints that make it specific to your studio. Then we build content around them, so that what people see in the feed accumulates into a clear sense of how you think rather than a gallery of unrelated images.",
    ],
  },
  {
    title: "How We Manage Your Channels",
    intro:
      "Work moves through the same six stages every month, with one person accountable at each one. You see the plan before anything is produced and approve the content before anything is published.",
    steps: [
      {
        title: "Discovery & Strategy",
        body: "We review your portfolio, your channels and your upcoming work, then agree on the audience, the platforms and what success looks like.",
      },
      {
        title: "Content Ideation",
        body: "We identify the projects, details and stories worth posting and map them into a monthly calendar for your review.",
      },
      {
        title: "Production",
        body: "Our writers, designers and editors produce the captions, layouts, carousels and reels in your brand's voice and visual language.",
      },
      {
        title: "Review & QC",
        body: "Every piece is checked for accuracy, brand consistency and quality internally, then shared with you for approval.",
      },
      {
        title: "Delivery & Posting",
        body: "Approved content is formatted for each platform, scheduled and published, with comments and messages handled day to day.",
      },
      {
        title: "Analytics & Insights",
        body: "We report on what people watched, saved and responded to, and carry what we learn into the following month's plan.",
      },
    ],
  },
  {
    title: "Where Your Work Belongs",
    steps: [
      {
        title: "Instagram",
        body: "Showcase designs through engaging, aesthetic content and build a practice that attracts premium clients.",
      },
      {
        title: "LinkedIn",
        body: "Position yourself as an industry expert and connect with developers, consultants and collaborators.",
      },
      {
        title: "Pinterest",
        body: "Share immersive project stories and strengthen brand authority with people gathering references.",
      },
      {
        title: "YouTube",
        body: "Create shareable, inspiration-led visuals that drive long-term project enquiries.",
      },
    ],
  },
  {
    title: "What Sits With Us, and What Sits With You",
    highlight: "You should not have to manage the people managing your social media.",
    lead: "The planning, writing, design, editing, scheduling, publishing and reporting sit with us. What we need from you is the material and the approvals.",
    paragraphs: [
      "In practice that means we ask for your brand guidelines, the project images or footage you already hold, and a view of what is coming up in the studio. From there we build the plan, bring it to you to agree, produce the content and send it for approval before anything is published.",
      "Where something falls outside the monthly scope, we say so rather than absorbing it quietly. A project shoot, a paid campaign, a creator collaboration or a launch film can each be planned around the ongoing work and quoted separately, so you always know what you are paying for and what is already covered.",
    ],
  },
  { title: "Social Media Management FAQs", faqs: GUIDE_FAQS },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    intro: [
      { text: "Social media management is delivered by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", working with architecture, interiors and design brands across India and the UAE." },
    ],
    links: [
      { label: "Original Content & Copy", href: "/services/original-content-copy" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
      { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
      { label: "Campaign Planning", href: "/services/campaign-planning" },
      { label: "New Brand Launch & Rebranding", href: "/services/brand-launch-rebranding" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "Creative Shoot", href: "/services/creative-shoot" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Social Media Management's own outline marquee. The sparkle between words is
// ServiceGuide's own lucide icon, so only the words are supplied here.
const SOCIAL_MARQUEE = [
  "Content Strategy",
  "Monthly Calendars",
  "Captions & Copy",
  "Design & Reels",
  "Community Management",
  "Scheduling & Publishing",
  "Reporting & Insights",
];

// Social Media Management's own Explore More row. Every label is a real
// SERVICE_GROUPS name pointing at its own route.
const SOCIAL_EXPLORE = [
  { label: "Original Content & Copy", href: "/services/original-content-copy" },
  { label: "Graphic Designing", href: "/services/graphic-designing" },
  { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
  { label: "Campaign Planning", href: "/services/campaign-planning" },
];

const SOCIAL_GUIDE = {
  ...GUIDE,
  eyebrow: "More about social media management",
  tag: "Brand & Creative",
  statement: [
    { text: "Social Edge plans, produces and manages social media for architecture, interiors and design brands, turning the thinking behind your projects into " },
    { text: "content that reaches the people who value it.", accent: true },
  ],
  marquee: SOCIAL_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Social Media Management in India | Social Edge",
  description:
    "Social media management for architecture, interiors and design brands: strategy, content, daily account handling and reporting from Social Edge.",
};

export default function SocialMediaManagementPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Social Media Management"
        eyebrow="Instagram, LinkedIn, Pinterest & YouTube"
        lines={["Social Media", "Management"]}
        body="Strategy, content and day-to-day handling of your channels, built around the projects you want to be known for."
        cta="Start a Project"
        visual={<LiveFeed />}
      />
      <AboutStats stats={SOCIAL_STATS} />
      <ServiceIncluded title="What's Included" items={SOCIAL_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From the first brief", "to the next post."]} steps={SOCIAL_PROCESS} />
      <AboutFaq lines={["Common", "Questions"]} faqs={SOCIAL_FAQS} />
      <ExploreMore links={SOCIAL_EXPLORE} />
      <ServiceGuide {...SOCIAL_GUIDE} />
    </main>
  );
}

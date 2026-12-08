import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import EventCoverage from "@/components/EventCoverage";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Event Shoots' own four-card strip. Scoped to this page: AboutStats is shared,
// so the cards come in through its `stats` prop and no other page is affected.
const EVENT_STATS = [
  {
    value: 1,
    pad: 2,
    label: "Event Documentation",
    body: "Capturing the spaces, atmosphere and key moments that define the event.",
  },
  {
    value: 2,
    pad: 2,
    label: "Design & Detail Coverage",
    body: "Documenting installations, products, materials and the design details worth a closer look.",
  },
  {
    value: 3,
    pad: 2,
    label: "People & Conversations",
    body: "From designers and speakers to visitors and collaborators, capturing the people behind the event.",
  },
  {
    value: 4,
    pad: 2,
    label: "Event Content & Highlights",
    body: "Turning event footage into reels, highlights and visual stories for your digital platforms.",
  },
];

// Event Shoots' own "What's Included" cards, passed to the shared ServiceIncluded.
const EVENT_INCLUDED = [
  {
    title: "Event Photography",
    body: "Photographic coverage of the event, from venue installations and design details to key moments and people.",
  },
  {
    title: "Event Videography",
    body: "Video coverage capturing the atmosphere, experiences and interactions that unfold throughout the event.",
  },
  {
    title: "Live Content Creation",
    body: "On-ground content creation for stories, reels and event updates while the event is underway.",
  },
  {
    title: "Post-Event Highlights",
    body: "Edited highlight reels and visual recaps that bring together the most significant moments of the event.",
  },
];

// Event Shoots' own "How we work" steps, passed to the shared ServiceProcess.
const EVENT_PROCESS = [
  {
    title: "Understanding the Event",
    body: "We begin with the event's purpose, programme, venue and the moments that matter most to your brand.",
  },
  {
    title: "Planning the Coverage",
    body: "From key sessions and installations to content requirements, we map out what needs to be captured and when.",
  },
  {
    title: "Capturing the Event",
    body: "Our team documents the spaces, details, people and interactions as the event unfolds, following the planned coverage.",
  },
  {
    title: "Editing & Delivery",
    body: "We review and edit the footage into event highlights, reels and visual recaps, prepared for the intended platforms.",
  },
];

// Event Shoots' own questions, passed to the shared AboutFaq.
const EVENT_FAQS = [
  {
    q: "What types of events can you cover?",
    a: "We cover design exhibitions, product launches, installations, brand events and industry gatherings. Our focus is on capturing the spaces, people, interactions and moments that make each event distinctive.",
  },
  {
    q: "Can you cover multi-day events?",
    a: "Yes, multi-day coverage can be planned based on your event's schedule and requirements. We can discuss photography, videography and content creation across different days, with the team and deliverables tailored to the event.",
  },
  {
    q: "Can we receive content during the event?",
    a: "Yes, live content creation and editing can be included in the event coverage plan. From Instagram stories and reels to event highlights, we can plan content for sharing while the event is happening, with delivery timelines agreed in advance.",
  },
  {
    q: "How far in advance should we book?",
    a: "We recommend reaching out as early as possible, especially for large exhibitions and multi-day events. Share your event dates, location and coverage requirements so we can discuss availability and plan accordingly.",
  },
];

// Event Shoots' own Explore more links, passed to the shared ExploreMore.
const EVENT_EXPLORE = [
  { label: "Creative Shoots", href: "/services/creative-shoot" },
  { label: "Campaign Shoots", href: "/services/campaign-shoot" },
  { label: "Video Production", href: "/services/project-video-shoot" },
  { label: "Strategy & Content", href: "/services/social-media-management" },
];

// Guide FAQ chapter: the owner's eight event questions, replacing the shared six.
const GUIDE_FAQS = [
  {
    q: "What types of events can you cover?",
    a: "We cover design exhibitions, product launches, installations, brand events and industry gatherings. Our focus is on capturing the spaces, people, interactions and key moments that make each event distinctive.",
  },
  {
    q: "Can you cover multi-day events and exhibitions?",
    a: "Yes, we can plan coverage for multi-day events based on the schedule and requirements. From exhibitions and installations to speaker sessions and launches, we coordinate the coverage to capture important moments across different days and venues.",
  },
  {
    q: "Do you provide both photography and videography?",
    a: "Yes, our event shoots can include photography, videography or a combination of both. From event photographs and highlight videos to interviews, reels and behind-the-scenes content, we plan the coverage around your requirements.",
  },
  {
    q: "Can we receive content while the event is happening?",
    a: "Yes, we can include live content creation and editing as part of the event coverage. This can include Instagram stories, reels, event updates and short highlights that can be shared while the event is underway. Delivery timelines are discussed and agreed upon beforehand.",
  },
  {
    q: "How do you plan coverage for large events?",
    a: "We begin by understanding the event schedule, venue layout, key activities and coverage priorities. Based on this, we plan the team, shooting schedule and responsibilities across different areas to ensure important moments and experiences are captured.",
  },
  {
    q: "What kind of content can we receive after the event?",
    a: "Depending on your requirements, we can create event photographs, highlight films, recap reels, speaker interviews, behind-the-scenes videos and shorter edits for social media. The final formats and deliverables are discussed before the event.",
  },
  {
    q: "What determines the cost of an event shoot?",
    a: "Every event has different requirements. Pricing depends on the event's duration, location, scale, production team, coverage requirements, editing needs and final deliverables. Once we understand your event, we can recommend an approach and share a quotation accordingly.",
  },
  {
    q: "How far in advance should we book an event shoot?",
    a: "We recommend reaching out as early as possible, especially for large exhibitions and multi-day events. Share your event dates, location, schedule and coverage requirements so we can discuss availability and plan everything accordingly.",
  },
];

// Chapters 01-05, merged per index over the shared GUIDE chapters so each one keeps
// its renderer type and only the copy changes. 06 and 07 keep their shared bodies.
const CHAPTERS = [
  {
    title: "More Than Just an Event",
    highlight: "A design event brings together much more than an audience and a venue.",
    lead: "There are installations to explore, products being introduced, conversations taking place and people experiencing a brand's work firsthand. Capturing an event means recognising these different elements and understanding how they contribute to the larger experience.",
    quote: "An event lasts a few days. The stories it creates can go much further.",
    paragraphs: [
      "Every event has moments that deserve individual attention. It could be the unveiling of a new furniture collection, the detailing of an immersive installation, a conversation between industry professionals or the energy of visitors discovering something for the first time. Together, these moments help communicate the character of the event.",
      "At Social Edge, we connect event coverage with digital storytelling. We look at how photographs, videos, interviews and on-ground content can present different aspects of an event, both while it is happening and after it concludes. The aim is to create content that captures what took place and gives brands meaningful ways to share the experience with a wider audience.",
    ],
  },
  {
    title: "From Brief to Event Coverage",
    intro:
      "Every event has its own programme, spaces and moments worth capturing. From understanding the brief and planning the coverage to documenting the event and preparing the final content, each stage is organised around what matters most.",
    steps: [
      {
        title: "Event Brief & Objectives",
        body: "We understand the event's purpose, programme, audience and the moments you want to highlight.",
      },
      {
        title: "Coverage Planning",
        body: "We map out key sessions, installations, launches and activities to create a clear coverage plan.",
      },
      {
        title: "Team & Shoot Coordination",
        body: "We discuss production requirements, schedules, locations and coverage responsibilities before the event.",
      },
      {
        title: "On-Ground Event Coverage",
        body: "We document the event through photographs and videos, capturing its spaces, details, people and interactions.",
      },
      {
        title: "Live Content & Editing",
        body: "Where included in the scope, we create and edit content for sharing while the event is underway.",
      },
      {
        title: "Post-Event Content Delivery",
        body: "We review and prepare the agreed event highlights, recaps and edited visuals for digital platforms.",
      },
    ],
  },
  {
    title: "What We Capture",
    steps: [
      {
        title: "The Event & Atmosphere",
        body: "Capturing the venue, spatial experiences, audience and overall energy that define the event.",
      },
      {
        title: "Installations & Design Details",
        body: "Documenting exhibition spaces, products, materials and the creative details behind each presentation.",
      },
      {
        title: "People & Conversations",
        body: "Highlighting designers, speakers, collaborators and the interactions that bring the event together.",
      },
      {
        title: "Key Moments & Highlights",
        body: "Capturing launches, presentations, important announcements and memorable moments as they unfold.",
      },
    ],
  },
  {
    title: "Beyond the Event",
    highlight: "An event may take place over a day or a few days,",
    lead: "but the content created around it can continue to tell its story long after the last visitor leaves.",
    paragraphs: [
      "A design exhibition might be introduced through an event highlight film, followed by individual stories about its installations, participating brands, speakers and the conversations that took place. A product launch might extend into content highlighting the collection, materials, craftsmanship and the people behind its creation.",
      "At Social Edge, we connect event coverage with content strategy, allowing photographs, videos and recorded moments to be developed into reels, carousels, stories and other digital formats. Different pieces of content can highlight different aspects of the event while maintaining a consistent visual narrative.",
      "This gives organisers and participating brands a way to revisit important moments, acknowledge the people involved and continue sharing the work, ideas and experiences that made the event meaningful.",
    ],
  },
  { title: "Event Shoots FAQs", faqs: GUIDE_FAQS, showCount: true },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    // Only services that exist, with their navigation labels. The shared version linked
    // to /services/influencer-marketing, /martech, /media-buying and /media-planning,
    // none of which are built, and to /locations, which is not built either.
    intro: [
      { text: "Event coverage is produced by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", working with architecture, interiors and design brands across India and the UAE." },
    ],
    links: [
      { label: "Creative Shoot", href: "/services/creative-shoot" },
      { label: "Campaign Shoot", href: "/services/campaign-shoot" },
      { label: "Project Shoot", href: "/services/project-shoot" },
      { label: "Project Video Shoot", href: "/services/project-video-shoot" },
      { label: "Interviews / Testimonials", href: "/services/interviews-testimonials" },
      { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
      { label: "Event Marketing", href: "/services/event-marketing" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Event Shoots' own outline marquee. The ✦ between words is ServiceGuide's own
// lucide Sparkle, so only the words are supplied here.
const EVENT_MARQUEE = [
  "Event Photography",
  "Event Videography",
  "Design Exhibitions",
  "Product Launches",
  "Live Content Creation",
  "Event Highlights",
  "Post-Event Editing",
];

const EVENT_GUIDE = {
  ...GUIDE,
  eyebrow: "More about event shoots",
  statement: [
    { text: "Social Edge covers design exhibitions, installations, product launches and brand events, documenting the spaces, details and people behind them, then turning that coverage into " },
    { text: "highlights, reels and stories for your digital platforms.", accent: true },
  ],
  marquee: EVENT_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Event Shoots | Social Edge",
  description: "Event coverage for design from Social Edge: exhibitions, installations, product launches and brand events, captured as they happen.",
};

// Hero copy is the owner's. Every section after it still shares the Social Media Management copy
export default function EventShootPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Event Shoots"
        eyebrow="Event coverage for design"
        lines={["Event Shoots"]}
        body="From design exhibitions and installations to product launches and brand events, we capture the moments, details and people that bring them to life."
        cta="Plan Your Event Coverage"
        visual={<EventCoverage />}
      />
      <AboutStats stats={EVENT_STATS} />
      <ServiceIncluded title="What's Included" items={EVENT_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["Every moment", "has its place."]} steps={EVENT_PROCESS} />
      <AboutFaq lines={["Before the", "Event"]} faqs={EVENT_FAQS} />
      <ExploreMore links={EVENT_EXPLORE} />
      <ServiceGuide {...EVENT_GUIDE} />
    </main>
  );
}

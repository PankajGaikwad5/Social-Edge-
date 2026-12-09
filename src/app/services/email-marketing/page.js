import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import EmailFlow from "@/components/EmailFlow";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Email Marketing's own mid-page FAQ block, passed to the shared AboutFaq.
const EMAIL_FAQS = [
  {
    q: "Who do you work with?",
    a: "We work with architects, interior designers, design studios, furniture and décor brands, and other businesses within the design industry. Our wider portfolio also includes brands beyond AID.",
  },
  {
    q: "Do we need professional photographs or videos before starting?",
    a: "Not necessarily. We begin by reviewing the content and project material you already have, identifying what can be used and where additional visuals may be needed.",
  },
  {
    q: "How is pricing structured?",
    a: "Pricing depends on the scope of work, platforms, content requirements and level of production involved. We discuss your requirements before preparing a tailored proposal.",
  },
  {
    q: "How do we get started?",
    a: "Start by sharing a little about your brand, your work and what you're looking to achieve. We'll discuss your requirements and explore how Social Edge can support your digital presence.",
  },
];

// Email Marketing's own Explore More row. Labels are the deck's; the hrefs are the
// existing real routes, unchanged.
const EMAIL_EXPLORE = [
  { label: "Content & Strategy", href: "/services/original-content-copy" },
  { label: "Graphic Design", href: "/services/graphic-designing" },
  { label: "Video Production & Editing", href: "/services/video-editing-animation" },
  { label: "Marketing & Brand Promotion", href: "/services/project-video-shoot" },
];

// Email Marketing's own "How we work" steps, passed to the shared ServiceProcess.
const EMAIL_PROCESS = [
  {
    title: "Understand",
    body: "We get to know your practice, your projects and the people you want to reach. The thinking behind your work is where our process begins.",
  },
  {
    title: "Shape the Strategy",
    body: "We identify the stories worth sharing, choose the right platforms and plan content around your work, objectives and audience.",
  },
  {
    title: "Create & Refine",
    body: "Our designers, editors and content team bring each idea to life through visuals, reels and storytelling, reviewing every detail before it goes live.",
  },
  {
    title: "Publish & Evolve",
    body: "We publish, monitor performance and use what we learn to guide the next round of content, keeping your digital presence moving forward.",
  },
];

// Email Marketing's own "What's Included" cards, passed to the shared ServiceIncluded.
const EMAIL_INCLUDED = [
  {
    title: "Content Strategy & Planning",
    body: "Content plans built around your projects, design philosophy, collections and audience, with a clear direction for what to communicate and when.",
  },
  {
    title: "Creative Direction & Production",
    body: "From project walkthroughs and process-led reels to carousels and visual narratives, we bring your work to life through purposeful content.",
  },
  {
    title: "Social Media Management",
    body: "From content scheduling and publishing to audience engagement, we manage your digital presence with consistency and attention to your brand's identity.",
  },
  {
    title: "Performance & Insights",
    body: "We track reach, engagement, audience growth and content performance to understand what's working and inform the strategy ahead.",
  },
];

// Email Marketing's own four-card strip. Scoped to this page: AboutStats is shared,
// so the cards come in through its `stats` prop and no other page is affected.
// Figures and labels match the shared STATS; only the descriptions are this page's own.
const EMAIL_STATS = [
  {
    value: 350,
    suffix: "+",
    label: "Clients Served",
    body: "Experience across architecture, interiors, design-led brands and businesses beyond the AID industry.",
  },
  {
    value: 7,
    suffix: "+",
    label: "Years of Experience",
    body: "Years spent building digital identities, developing content strategies and telling brand stories.",
  },
  {
    value: 5,
    suffix: "M+",
    label: "Instagram Followers Added",
    body: "Cumulative audience growth achieved across client Instagram accounts.",
  },
  {
    value: 100,
    suffix: "M+",
    label: "Total Views Clocked",
    body: "Cumulative views generated through digital content across our work.",
  },
];

export const metadata = {
  title: "Email Marketing | Social Edge",
  description: "Email marketing services in India from Social Edge: the channel you own, working every week.",
};

// Every section after the hero shares the Social Media Management copy
export default function EmailMarketingPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Email Marketing"
        eyebrow="Content strategy for design-led brands"
        lines={["Email Marketing"]}
        body="From architectural projects to furniture collections, we shape the stories, visuals and ideas that give design-led brands a distinct digital identity."
        cta="Start a Project"
        visual={<EmailFlow />}
      />
      <AboutStats stats={EMAIL_STATS} />
      <ServiceIncluded title="What's Included" items={EMAIL_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From understanding your work", "to telling its story."]} steps={EMAIL_PROCESS} />
      <AboutFaq lines={["Common", "Questions"]} faqs={EMAIL_FAQS} />
      <ExploreMore links={EMAIL_EXPLORE} />
      <ServiceGuide {...GUIDE} />
    </main>
  );
}

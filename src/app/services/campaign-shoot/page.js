import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import CampaignCrop from "@/components/CampaignCrop";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { EXPLORE, GUIDE } from "@/lib/brandServiceContent";

// Campaign Shoots' own four-stage strip. Scoped to this page: AboutStats is shared,
// so the numbers come in through its `stats` prop and no other page is affected.
const CAMPAIGN_STATS = [
  {
    value: 1,
    pad: 2,
    label: "Concept Development",
    body: "Campaign ideas shaped around your brand, its design language and what you want to communicate.",
  },
  {
    value: 2,
    pad: 2,
    label: "Creative Direction",
    body: "From moodboards and visual references to the details that define the final creative direction.",
  },
  {
    value: 3,
    pad: 2,
    label: "Visual Production",
    body: "Bringing spaces, furniture, products and collections into focus through photography and video.",
  },
  {
    value: 4,
    pad: 2,
    label: "Content Adaptation",
    body: "Campaign visuals adapted into reels, stories, carousels and other formats for different platforms.",
  },
];

// Campaign Shoots' own "What's Included" cards, passed to the shared ServiceIncluded.
const CAMPAIGN_INCLUDED = [
  {
    title: "Campaign Planning",
    body: "Moodboards, visual references and content planning shaped around the campaign's concept and objectives.",
  },
  {
    title: "Shoot Direction",
    body: "Planning the frames, compositions and visual details that bring the campaign's creative direction together.",
  },
  {
    title: "Photo & Video Content",
    body: "Campaign visuals capturing products, spaces, materials and the details that define your brand.",
  },
  {
    title: "Campaign Assets",
    body: "Edited visuals prepared for reels, social posts, stories and other digital campaign placements.",
  },
];

// Campaign Shoots' own "How we work" stages, passed to the shared ServiceProcess.
const CAMPAIGN_PROCESS = [
  {
    title: "The Brief",
    body: "We begin with your brand, the product or project, the campaign objectives and what the visuals need to communicate.",
  },
  {
    title: "The Treatment",
    body: "We develop the visual direction through references, moodboards, compositions and a clear plan for the shoot.",
  },
  {
    title: "The Shoot",
    body: "We bring the creative direction into production, focusing on the spaces, materials, products and details that define the campaign.",
  },
  {
    title: "The Final Edit",
    body: "We review, edit and prepare the selected content for its intended digital formats, maintaining consistency across every asset.",
  },
];

// Campaign Shoots' own questions, passed to the shared AboutFaq.
const CAMPAIGN_FAQS = [
  {
    q: "What kinds of projects can you shoot?",
    a: "We create campaign content for architecture, interiors, furniture, home décor and design-led brands. From new collections and product launches to designed spaces and brand campaigns, we focus on capturing the details that make each project distinctive.",
  },
  {
    q: "Do we need a fully developed campaign idea?",
    a: "Not at all. You can come to us with a product, a collection or even an initial thought. We'll work with you to develop the concept, visual direction and content requirements before moving into production.",
  },
  {
    q: "What determines the scope of a campaign shoot?",
    a: "Every shoot is planned around its specific requirements. The scope depends on the concept, location, shoot duration, production needs and final deliverables. Once we understand your brief, we can propose an approach and quotation suited to your campaign.",
  },
  {
    q: "How do we plan a shoot with Social Edge?",
    a: "Simply reach out and tell us about your brand, project or upcoming launch. We'll discuss what you're looking to create, understand your requirements and take you through the next steps, from creative planning to production.",
  },
];

// Guide FAQ chapter: the owner's eight campaign questions, replacing the shared six.
const GUIDE_FAQS = [
  {
    q: "What exactly is a campaign shoot?",
    a: "A campaign shoot is a concept-led production created around a product, collection, launch or brand message. It brings together creative direction, photography, videography and visual storytelling to create a cohesive set of visuals that reflect your brand's identity and communicate a clear campaign idea.",
  },
  {
    q: "How is a campaign shoot different from a creative shoot?",
    a: "A creative shoot focuses on exploring a particular visual idea or brand identity, while a campaign shoot is developed around a specific objective, such as launching a collection, introducing a product or promoting a brand. Campaign shoots follow a defined creative direction to ensure all visuals work together as part of one campaign.",
  },
  {
    q: "Do we need to have a campaign concept ready?",
    a: "Not at all. You can approach us with a product, collection, upcoming launch or even an initial idea. We can help develop the concept through creative discussions, moodboards and visual references before planning the shoot.",
  },
  {
    q: "What types of campaigns can you create?",
    a: "We focus on campaigns for architecture, interiors, furniture, home décor and design-led brands. This can include new collection launches, product campaigns, brand campaigns and visual storytelling developed around a particular design concept or brand identity.",
  },
  {
    q: "Can you create both photographs and videos for a campaign?",
    a: "Yes. Campaign shoots can include photography, videography or a combination of both, depending on your requirements. From campaign photographs and product close-ups to films and short-form reels, we plan the content around your campaign's creative direction and intended use.",
  },
  {
    q: "Can one campaign shoot produce content for multiple platforms?",
    a: "Yes. We can plan a campaign shoot to create content for different digital platforms, including Instagram, LinkedIn, Pinterest and websites. The visuals can be adapted into reels, stories, carousels, photographs and other formats while maintaining a consistent campaign identity.",
  },
  {
    q: "What determines the cost of a campaign shoot?",
    a: "Every campaign has different requirements. Pricing depends on the creative concept, shoot location, production scale, duration, styling requirements and final deliverables. Once we understand your brief, we can recommend an approach and share a quotation suited to your campaign.",
  },
  {
    q: "How do we get started with Social Edge?",
    a: "Simply get in touch and tell us about your brand, product, collection or upcoming campaign. You can also share any ideas or visual references you have in mind. We'll discuss your objectives, creative direction and production requirements before planning the next steps.",
  },
];

// Chapters 01-05, merged per index over the shared GUIDE chapters so each one keeps
// its renderer type and only the copy changes. 06 and 07 keep their shared bodies.
const CHAPTERS = [
  {
    title: "The Thinking Behind the Campaign",
    highlight: "A campaign is not simply a collection of photographs and videos.",
    lead: "It is an opportunity to introduce a product, collection or brand through a distinct visual idea. For design-led brands, that idea often begins with the product itself — its form, material, craftsmanship or the thinking behind its creation.",
    quote: "A campaign needs more than good visuals. It needs an idea that holds them together.",
    paragraphs: [
      "Every campaign has a different story to tell. A furniture collection might call for a sculptural visual treatment that brings attention to its silhouette. A material-led product might need closer frames that reveal texture and finish. A collection launch might be built around a particular colour palette, setting or creative narrative.",
      "At Social Edge, we bring content strategy and visual production together to shape that direction. We think about how the campaign should look, what it needs to communicate and how its visual identity can remain consistent across photographs, films, reels and other digital content. The aim is to create a connected body of work rather than individual visuals that have little relationship with one another.",
    ],
  },
  {
    title: "From Concept to Campaign",
    intro:
      "A campaign takes shape through a series of creative decisions. From understanding the brief and developing the visual direction to planning the shoot, producing the content and preparing the final assets, each stage builds on the last.",
    steps: [
      {
        title: "Campaign Brief & Objectives",
        body: "We understand the brand, product or collection, target audience and what the campaign needs to communicate.",
      },
      {
        title: "Concept Development",
        body: "We develop the central campaign idea and visual narrative that will guide the creative direction.",
      },
      {
        title: "Moodboards & Art Direction",
        body: "We establish visual references, compositions, colour palettes and styling direction for the shoot.",
      },
      {
        title: "Shoot Planning & Production",
        body: "We plan the required frames and bring the campaign to life through photography and video production.",
      },
      {
        title: "Editing & Post-Production",
        body: "We select, edit and refine the visuals, maintaining consistency across the campaign's creative output.",
      },
      {
        title: "Campaign Asset Delivery",
        body: "We prepare the agreed visuals and edits for their intended platforms and campaign placements.",
      },
    ],
  },
  {
    title: "What We Create",
    steps: [
      {
        title: "Product & Collection Campaigns",
        body: "Visual campaigns introducing furniture, décor and design collections through their form, materials and distinctive character.",
      },
      {
        title: "Brand Campaigns",
        body: "Concept-led visuals that communicate a brand's identity, design philosophy and creative direction.",
      },
      {
        title: "Campaign Films & Reels",
        body: "Moving-image content that brings products, details and creative concepts to life through composition and movement.",
      },
      {
        title: "Multi-Format Campaign Content",
        body: "Campaign visuals adapted for social posts, stories, carousels and other digital placements while retaining a consistent identity.",
      },
    ],
  },
  {
    title: "Beyond the Campaign Shoot",
    highlight: "A campaign shoot creates more than a set of photographs and videos.",
    lead: "It establishes a visual direction that can carry through different stages of a launch, allowing the same collection or product to be presented in multiple ways.",
    paragraphs: [
      "A furniture launch might begin with a campaign film introducing the collection, followed by individual product visuals, material close-ups and shorter edits highlighting particular design features. A brand campaign might extend through a series of visuals that explore its identity, creative philosophy and distinctive design language.",
      "At Social Edge, we bring together creative production and content strategy to think about how these visuals can work across Instagram, LinkedIn, Pinterest and other digital platforms. A campaign film can introduce the larger idea, while reels, carousels and stories can bring attention to individual products, materials and details.",
      "The result is a connected collection of content that allows brands to continue communicating their campaign beyond its initial launch, without losing the visual identity that brings everything together.",
    ],
  },
  { title: "Campaign Shoot FAQs", faqs: GUIDE_FAQS },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    // Only services that exist, with their navigation labels. The old list linked to
    // /services/influencer-marketing, /martech, /media-buying and /media-planning,
    // none of which are built, and to /locations, which is not built either.
    intro: [
      { text: "Campaign shoots are produced by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", working with architecture, interiors and design brands across India and the UAE." },
    ],
    links: [
      { label: "Creative Shoot", href: "/services/creative-shoot" },
      { label: "Project Shoot", href: "/services/project-shoot" },
      { label: "Event Shoot", href: "/services/event-shoot" },
      { label: "Project Video Shoot", href: "/services/project-video-shoot" },
      { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
      { label: "Campaign Planning", href: "/services/campaign-planning" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Campaign Shoots' own outline marquee. The ✦ between words is ServiceGuide's own
// lucide Sparkle, so only the words are supplied here.
const CAMPAIGN_MARQUEE = [
  "Campaign Concepts",
  "Creative Direction",
  "Art Direction",
  "Product & Collection Shoots",
  "Brand Campaigns",
  "Photography & Videography",
  "Campaign Editing & Content",
];

const CAMPAIGN_GUIDE = {
  ...GUIDE,
  eyebrow: "More about campaign shoots",
  statement: [
    { text: "Social Edge plans and produces campaign shoots for design-led brands, developing the concept, creative direction and visual language of a launch, then turning it into " },
    { text: "photographs, films and content that work together as one campaign.", accent: true },
  ],
  marquee: CAMPAIGN_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Campaign Shoots | Social Edge",
  description: "Campaign content and production from Social Edge: campaign visuals that give your designs, products and collections a distinct identity.",
};

// Every section after the hero shares the Social Media Management copy
export default function CampaignShootPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Campaign Shoots"
        eyebrow="Campaign content & production"
        lines={["Campaign Shoots"]}
        body="From the first concept to the final frame, we create campaign visuals that give your designs, products and collections a distinct identity."
        cta="Discuss a Campaign"
        visual={<CampaignCrop />}
      />
      <AboutStats stats={CAMPAIGN_STATS} />
      <ServiceIncluded title="What's Included" items={CAMPAIGN_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From the first brief", "to the final frame."]} steps={CAMPAIGN_PROCESS} />
      <AboutFaq lines={["Before We", "Shoot"]} faqs={CAMPAIGN_FAQS} />
      <ExploreMore links={EXPLORE} />
      <ServiceGuide {...CAMPAIGN_GUIDE} />
    </main>
  );
}

import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import ShootCallSheet from "@/components/ShootCallSheet";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Project Shoots' own four-card strip. Scoped to this page: AboutStats is shared,
// so the cards come in through its `stats` prop and no other page is affected.
const PROJECT_STATS = [
  {
    value: 1,
    pad: 2,
    label: "Spatial Storytelling",
    body: "Capturing the layout, proportions and architectural relationships that define a space.",
  },
  {
    value: 2,
    pad: 2,
    label: "Material & Detail Focus",
    body: "Highlighting material combinations, finishes, craftsmanship and the details that deserve a closer look.",
  },
  {
    value: 3,
    pad: 2,
    label: "Design Perspectives",
    body: "Bringing the architect's or designer's ideas, decisions and creative process into the project's story.",
  },
  {
    value: 4,
    pad: 2,
    label: "Digital Presentation",
    body: "Turning project visuals into engaging reels, walkthroughs and content suited to different digital platforms.",
  },
];

// Project Shoots' own "What's Included" cards, passed to the shared ServiceIncluded.
const PROJECT_INCLUDED = [
  {
    title: "Architectural Photography",
    body: "Photography documenting the architecture, spatial composition and overall design of a completed project.",
  },
  {
    title: "Project Walkthroughs",
    body: "Video walkthroughs that reveal the layout, flow and design experience of a space beyond still images.",
  },
  {
    title: "Detail Documentation",
    body: "Close-up visuals highlighting materials, finishes, furniture and the smaller design details within a project.",
  },
  {
    title: "Designer-Led Content",
    body: "Interviews and design narratives that bring the architect's or designer's perspective into the project's story.",
  },
];

// Project Shoots' own "How we work" steps, passed to the shared ServiceProcess.
const PROJECT_PROCESS = [
  {
    title: "Understanding the Project",
    body: "We begin with the project's design story, spatial planning, material palette and the details the designer wants to highlight.",
  },
  {
    title: "Planning the Shoot",
    body: "We identify the key spaces, perspectives and design features to capture, shaping a shot plan around the project.",
  },
  {
    title: "Capturing the Space",
    body: "From wide spatial views to close-up details, we document the architecture, interiors and elements that define the project.",
  },
  {
    title: "Editing & Delivery",
    body: "We review and edit the selected visuals, preparing photographs, walkthroughs and project content for their intended platforms.",
  },
];

// Project Shoots' own questions, passed to the shared AboutFaq.
const PROJECT_FAQS = [
  {
    q: "What types of projects can you shoot?",
    a: "We focus on residential, commercial, hospitality and other architecture and interior design projects. From complete spaces to furniture, materials and intricate details, we capture the elements that make each project distinctive.",
  },
  {
    q: "Does the project need to be fully completed before the shoot?",
    a: "Ideally, the spaces should be finished and ready to be captured. However, if your project is nearing completion, we can discuss which areas are ready and plan the shoot accordingly to present the design at its best.",
  },
  {
    q: "What determines the scope of a project shoot?",
    a: "Every project has different requirements. The scope depends on the project's size, location, number of spaces, shoot duration and the photographs or videos required. Once we understand your requirements, we can recommend an approach and share a quotation.",
  },
  {
    q: "How do we plan a project shoot with Social Edge?",
    a: "Simply get in touch and share your project details, location and what you're looking to capture. We'll understand the design, discuss the spaces and key details to highlight, and plan the shoot around your requirements.",
  },
];

// Project Shoots' own Explore more links, passed to the shared ExploreMore.
const PROJECT_EXPLORE = [
  { label: "Creative Shoots", href: "/services/creative-shoot" },
  { label: "Campaign Shoots", href: "/services/campaign-shoot" },
  { label: "Event Shoots", href: "/services/event-shoot" },
];

// Guide FAQ chapter: the owner's eight project questions, replacing the shared six.
const GUIDE_FAQS = [
  {
    q: "What types of projects can you shoot?",
    a: "We focus on residential, commercial, hospitality and other architecture and interior design projects. From complete spaces to furniture, materials and intricate details, we capture the elements that make each project distinctive.",
  },
  {
    q: "Does the project need to be fully completed before the shoot?",
    a: "Ideally, the spaces should be finished and ready to be photographed or filmed. However, if your project is nearing completion, we can discuss which areas are ready and plan the shoot accordingly to ensure the design is presented at its best.",
  },
  {
    q: "Do you offer both photography and videography?",
    a: "Yes, project shoots can include photography, videography or a combination of both, depending on your requirements. From architectural photographs and detailed close-ups to walkthrough videos, we plan the content around how you want to showcase your project.",
  },
  {
    q: "How do you decide which spaces and details to capture?",
    a: "We begin by understanding the project's design story and the elements you want to highlight. This helps us plan the right perspectives, compositions and details, from the overall spatial layout to materials, furniture and custom-designed features.",
  },
  {
    q: "Can you create walkthroughs and reels from the project shoot?",
    a: "Yes. We can create walkthrough videos and short-form reels that bring out different aspects of the project. These could include a complete tour of the space, individual room highlights, material details or specific design features, depending on your content requirements.",
  },
  {
    q: "Do you help with shoot planning and preparation?",
    a: "Yes. We discuss the spaces to be covered, visual references, shoot requirements and schedule beforehand. This helps us establish a clear direction for the shoot and identify anything that needs to be prepared before production begins.",
  },
  {
    q: "What determines the cost of a project shoot?",
    a: "Every project has different requirements. Pricing depends on the project's size, location, number of spaces, shoot duration, production needs and final deliverables. Once we understand your requirements, we can recommend an approach and share a quotation accordingly.",
  },
  {
    q: "How do we plan a project shoot with Social Edge?",
    a: "Simply get in touch and share your project details, location and what you're looking to capture. We'll discuss the design story, spaces and key features you want to highlight, then plan the shoot around your requirements.",
  },
];

// Chapters 01-05, merged per index over the shared GUIDE chapters so each one keeps
// its renderer type and only the copy changes. 06 and 07 keep their shared bodies.
const CHAPTERS = [
  {
    title: "The Story Behind Every Space",
    highlight: "A completed project is the outcome of countless decisions, from spatial planning and material selections to furniture, lighting and the smallest architectural details.",
    lead: "A project shoot should do more than show how a space looks. It should communicate what makes the design distinctive and how its elements come together.",
    quote: "A project is more than its final appearance. The details reveal the thinking.",
    paragraphs: [
      "Every space has elements that deserve individual attention. It could be the relationship between two rooms, the way natural light interacts with a material, a custom furniture piece or a detail that reflects the designer's approach. Capturing these elements helps communicate the project as a complete design story rather than a collection of attractive images.",
      "At Social Edge, we connect project documentation with visual storytelling and content strategy. We think about how a project can be presented through photographs, walkthroughs, reels and detailed visual narratives, allowing architects and interior designers to share their work across different platforms while retaining the character of the original design.",
    ],
  },
  {
    title: "From Brief to Final Frame",
    intro:
      "Every project shoot begins with understanding the space. From identifying the design details to planning the frames, capturing the project and preparing the final visuals, each stage is shaped around the architecture and interiors being documented.",
    steps: [
      {
        title: "Project Understanding",
        body: "We study the project's design story, layout, materials and the elements the architect or designer wants to highlight.",
      },
      {
        title: "Creative & Shot Planning",
        body: "We identify the key spaces, perspectives and details to capture, developing a shot plan around the project.",
      },
      {
        title: "Shoot Preparation",
        body: "We discuss the spaces, shoot requirements, schedule and visual references before production begins.",
      },
      {
        title: "Project Photography & Video",
        body: "We document the interiors, architectural features, materials and design details through planned visual coverage.",
      },
      {
        title: "Editing & Post-Production",
        body: "We review and refine the selected visuals, maintaining consistency in composition, colour and presentation.",
      },
      {
        title: "Final Content Delivery",
        body: "We prepare the agreed photographs, walkthroughs and edited content for their intended digital formats.",
      },
    ],
  },
  {
    title: "What We Capture",
    steps: [
      {
        title: "Architecture & Spatial Views",
        body: "Capturing the layout, proportions, architectural elements and relationships between spaces.",
      },
      {
        title: "Interiors & Furniture",
        body: "Documenting furniture, spatial arrangements, lighting and the elements that define the interior.",
      },
      {
        title: "Materials & Design Details",
        body: "Highlighting finishes, textures, craftsmanship and custom details that give the project its character.",
      },
      {
        title: "Designer Perspectives",
        body: "Bringing the architect's or designer's ideas and decisions into the project story through interview-led content.",
      },
    ],
  },
  {
    title: "Beyond the Project Shoot",
    highlight: "A project shoot creates more than a collection of photographs and videos.",
    lead: "It creates a visual record of the design, one that can be presented through different stories depending on what deserves attention.",
    paragraphs: [
      "A residential project might be introduced through an overall walkthrough, followed by individual stories about its living spaces, bedrooms, material palette and bespoke details. A commercial interior might be explored through its spatial planning, brand identity, functionality and the experience it creates for the people using it.",
      "At Social Edge, we understand how to translate project visuals into content for Instagram, LinkedIn, Pinterest and other digital platforms. Wide views can establish the architecture, shorter edits can focus on individual design decisions, and detailed carousels can bring attention to materials, craftsmanship and custom elements.",
      "The result is a body of content that allows architects, interior designers and design studios to continue sharing different aspects of their work long after the project has been photographed.",
    ],
  },
  { title: "Project Shoots FAQs", faqs: GUIDE_FAQS, showCount: true },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    // Only services that exist, with their navigation labels. The shared version linked
    // to /services/influencer-marketing, /martech, /media-buying and /media-planning,
    // none of which are built, and to /locations, which is not built either.
    intro: [
      { text: "Project shoots are produced by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", working with architects, interior designers and design studios across India and the UAE." },
    ],
    links: [
      { label: "Creative Shoot", href: "/services/creative-shoot" },
      { label: "Campaign Shoot", href: "/services/campaign-shoot" },
      { label: "Event Shoot", href: "/services/event-shoot" },
      { label: "Project Video Shoot", href: "/services/project-video-shoot" },
      { label: "Interviews / Testimonials", href: "/services/interviews-testimonials" },
      { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Project Shoots' own outline marquee. The ✦ between words is ServiceGuide's own
// lucide Sparkle, so only the words are supplied here.
const PROJECT_MARQUEE = [
  "Architectural Photography",
  "Interior Videography",
  "Project Walkthroughs",
  "Spatial Storytelling",
  "Material & Detail Shots",
  "Designer Interviews",
  "Project Content & Editing",
];

const PROJECT_GUIDE = {
  ...GUIDE,
  eyebrow: "More about project shoots",
  statement: [
    { text: "Social Edge documents architecture and interior projects for the studios behind them, capturing the spaces, materials and details that carry the design, then shaping them into " },
    { text: "photographs, walkthroughs and content for every platform.", accent: true },
  ],
  marquee: PROJECT_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Project Shoots | Social Edge",
  description: "Architecture and interior shoots from Social Edge: projects captured from the larger spatial experience to the smallest design detail.",
};

// Hero copy is the owner's. Every section after it still shares the Social Media Management copy
export default function ProjectShootPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Project Shoots"
        eyebrow="Architecture & interior shoots"
        lines={["Project Shoots"]}
        body="From the larger spatial experience to the smallest design detail, we capture projects through visuals that communicate the thought behind every space."
        cta="Plan a Project Shoot"
        visual={<ShootCallSheet />}
      />
      <AboutStats stats={PROJECT_STATS} />
      <ServiceIncluded title="What's Included" items={PROJECT_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["Every space has a story.", "We know where to look."]} steps={PROJECT_PROCESS} />
      <AboutFaq lines={["Before We", "Shoot"]} faqs={PROJECT_FAQS} />
      <ExploreMore links={PROJECT_EXPLORE} />
      <ServiceGuide {...PROJECT_GUIDE} />
    </main>
  );
}

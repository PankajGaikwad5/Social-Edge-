import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import CreativeMood from "@/components/CreativeMood";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { EXPLORE, GUIDE, STATS } from "@/lib/brandServiceContent";

export const metadata = {
  title: "Creative Shoots | Social Edge",
  description: "Creative shoots in India from Social Edge: concept-first shoots that give social a reason to stop.",
};

// Creative Shoot's own "What we do" cards; every other service keeps its own set
const WHAT_WE_DO = [
  {
    title: "Strategy & Content",
    body: "From project showcases to brand narratives, we plan content that communicates your work with purpose and consistency.",
  },
  {
    title: "Creative & Design",
    body: "Distinctive visual identities, graphics and content designed to bring your brand's aesthetic to every platform.",
  },
  {
    title: "Video Production",
    body: "From project walkthroughs to behind-the-scenes stories, we create videos that bring spaces, products and people into focus.",
  },
  {
    title: "Marketing & Growth",
    body: "Campaigns, collaborations and performance insights that help your brand reach the right audience and grow its presence.",
  },
];

const PROCESS = [
  {
    title: "Understand",
    body: "We begin with your work, your design philosophy and the audience you want to reach. Understanding the brand comes before creating for it.",
  },
  {
    title: "Strategise",
    body: "We shape a content direction around your projects, expertise and brand identity, deciding what to communicate and how to tell the story.",
  },
  {
    title: "Create",
    body: "From visual design and reels to project stories and campaigns, our team brings the strategy to life through content.",
  },
  {
    title: "Publish & Evolve",
    body: "We review, refine and publish the content, track its performance and use what we learn to shape what comes next.",
  },
];

const FAQS = [
  {
    q: "Who do you work with?",
    a: "We work with architects, interior designers, furniture brands, home décor labels and design-led businesses. Our creative shoots focus on capturing spaces, products, materials and the details that make each brand's work distinctive.",
  },
  {
    q: "Can you work with our existing project content?",
    a: "Yes. If you already have professional photographs or videos, we can use them to develop reels, carousels and other visual content. We can also explore a fresh shoot when new visuals are needed to communicate your work more effectively.",
  },
  {
    q: "How do your engagements work?",
    a: "Every project begins with understanding your requirements. Whether it's a one-time creative shoot or ongoing content production, we discuss the concept, creative direction, scope and deliverables before proposing an approach suited to your brand.",
  },
  {
    q: "How do we begin working together?",
    a: "Simply reach out and tell us about your brand, project or the content you're looking to create. We'll discuss your ideas, understand your visual requirements and explore the best way to bring them to life.",
  },
];

// Creative Shoot's own guide header and chapter labels; the chapter bodies are still
// the shared Social Media Management copy until their replacements arrive.
const CHAPTERS = [
  {
    title: "The Thinking Behind the Shoot",
    highlight: "A beautiful space or product doesn't automatically make a compelling visual story.",
    lead: "What matters is how it's presented, which details are brought forward and what the viewer takes away from it. For design-led brands, every material, form and composition has something to communicate. The creative direction needs to recognise that before the camera comes out.",
    quote: "The idea behind the frame matters as much as the frame itself.",
    paragraphs: [
      "Every creative shoot begins with understanding what makes the brand distinctive. It could be the character of a furniture collection, the relationship between materials, a particular design detail or the philosophy behind the work. These elements help shape the mood, compositions and visual direction, ensuring the content communicates something beyond appearance.",
      "At Social Edge, we bring content strategy and visual production together. We think about how the final visuals will work across reels, stories, carousels and other digital formats, while keeping the brand's identity consistent. The result is content developed with an understanding of both the design and the audience it's intended for.",
    ],
  },
  {
    title: "From Concept to Camera",
    intro:
      "Every creative shoot begins with a clear direction. From understanding the brand to developing the concept, planning the visuals and producing the final content, each stage shapes what comes next.",
    steps: [
      { title: "Understanding the Brand", body: "We explore your brand's identity, design language, audience and what the shoot needs to communicate." },
      { title: "Concept Development", body: "We develop the creative idea, visual references and narrative that will guide the shoot." },
      { title: "Moodboards & Visual Planning", body: "We plan the mood, compositions, styling references and visual details that shape the content." },
      { title: "Shoot Production", body: "We bring the concept into production, capturing the products, spaces, materials and details that define the story." },
      { title: "Editing & Post-Production", body: "We select, edit and refine the visuals, shaping them into content that follows the creative direction." },
      { title: "Final Content Delivery", body: "We prepare the finished visuals for their intended formats, from reels and stories to other digital content." },
    ],
  },
  {
    title: "What We Create",
    steps: [
      { title: "Product & Collection Stories", body: "Creative visuals that bring out the form, materials, craftsmanship and distinctive character of a product or collection." },
      { title: "Spaces & Interiors", body: "Visual stories exploring spatial compositions, furniture, architectural details and the experience of a designed environment." },
      { title: "Materials & Details", body: "Close-up content focusing on textures, finishes, material combinations and the finer details behind a design." },
      { title: "Brand-Led Visual Stories", body: "Concept-led content that communicates a brand's personality, creative philosophy and the people behind its work." },
    ],
  },
  {
    title: "Beyond the Shoot",
    highlight: "A creative shoot doesn't end when the camera stops rolling.",
    lead: "What matters just as much is how the visuals are selected, edited and presented.",
    paragraphs: [
      "A furniture collection might need a film that captures its form and movement, close-up frames that reveal its materials, and shorter edits that introduce individual details. An interior space might be told through a sequence of perspectives, from its larger architectural composition to the elements that make it distinctive.",
      "At Social Edge, we connect creative production with content strategy. We look at how photographs and videos can be developed into reels, stories, carousels and other digital formats, without losing the original visual direction. Each piece should feel connected to the brand while serving a purpose of its own.",
      "The idea is to create a body of visual content that extends beyond a single post, giving brands different ways to communicate their work over time.",
    ],
  },
  {
    title: "Creative Shoots FAQs",
    showCount: true,
    cta: "Ask us yours",
    faqs: [
      {
        q: "What exactly is a creative shoot?",
        a: "A creative shoot goes beyond simply photographing a product or space. It brings together concept development, creative direction, styling and visual storytelling to create content that reflects your brand's identity. For us, it's about finding an interesting way to present your work, whether through materials, compositions, movement or design details.",
      },
      {
        q: "How is a creative shoot different from a project shoot?",
        a: "A project shoot focuses on documenting a completed architectural or interior space, highlighting its layout, materials and design details. A creative shoot is more concept-led, where we explore a particular idea, mood or visual direction to present a product, collection or brand in a distinctive way.",
      },
      {
        q: "Do we need to have a concept ready before approaching you?",
        a: "Not at all. You can come to us with a product, collection, space or even an initial thought. We can help develop the concept through creative discussions, moodboards and visual references before planning how to bring it to life.",
      },
      {
        q: "What types of content can be created during a shoot?",
        a: "Depending on your requirements, creative shoots can produce photographs, product visuals, short-form videos, reels, detailed close-ups and other content for digital platforms. We plan the formats and deliverables around your brand's objectives so the content can be used across different channels.",
      },
      {
        q: "Can you shoot furniture, products and interior spaces?",
        a: "Yes. Our creative approach is particularly suited to furniture brands, architects, interior designers and home décor labels. We focus on capturing the form, materials, craftsmanship and distinctive details of products and spaces while developing a visual direction that complements the brand.",
      },
      {
        q: "How do you maintain our brand's visual identity?",
        a: "We begin by understanding your brand's design language, aesthetic and the way you communicate. From the initial concept and moodboard to compositions and final edits, we use that understanding to guide the creative direction, ensuring the visuals feel connected to your brand.",
      },
      {
        q: "What determines the cost of a creative shoot?",
        a: "Every shoot has different requirements. The cost depends on the creative concept, location, production scale, shoot duration, styling requirements and final deliverables. Once we understand what you're looking to create, we can outline the scope and provide a quotation suited to your project.",
      },
      {
        q: "How do we get started with Social Edge?",
        a: "Simply get in touch and tell us about your brand, product or project. You can share any references, ideas or specific requirements you have in mind. We'll discuss the creative possibilities, understand what you want to achieve and work towards a shoot plan that fits your vision.",
      },
    ],
  },
  { title: "Our Creative Work" },
  { title: "Related Services" },
];

const CREATIVE_GUIDE = {
  ...GUIDE,
  eyebrow: "More about creative shoots",
  tag: "Creative production",
  statement: [
    { text: "A strong visual story begins with an idea worth exploring. At Social Edge, we develop creative shoots around the identity, materials and distinctive character of a brand, translating them into " },
    { text: "visual content that communicates more than what meets the eye.", accent: true },
  ],
  marquee: [
    "Concept Development",
    "Creative Direction",
    "Moodboards & Visual Planning",
    "Art Direction",
    "Photography & Videography",
    "Visual Storytelling",
    "Content Creation & Editing",
  ],
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export default function CreativeShootPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        eyebrow="Content production for design"
        lines={["Creative Shoots"]}
        body="From spaces and materials to the people behind them, we create visual stories that bring every design narrative to life."
        cta="Plan a Shoot"
        visual={<CreativeMood />}
      />
      <AboutStats stats={STATS} />
      <ServiceIncluded title="What We Do" items={WHAT_WE_DO} />
      <ServiceProcess eyebrow="How we work" lines={["Understanding first.", "Creating next."]} steps={PROCESS} />
      <AboutFaq faqs={FAQS} />
      <ExploreMore links={EXPLORE} />
      <ServiceGuide {...CREATIVE_GUIDE} />
    </main>
  );
}

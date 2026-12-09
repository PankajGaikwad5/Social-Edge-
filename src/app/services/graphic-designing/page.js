import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import ExploreMore from "@/components/ExploreMore";
import PenToolCanvas from "@/components/PenToolCanvas";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { EXPLORE, GUIDE, STATS } from "@/lib/brandServiceContent";

// Graphic Design's own "How we work" steps, passed to the shared ServiceProcess.
const GRAPHIC_PROCESS = [
  {
    title: "Understand the brief",
    body: "We look at your visual identity, project imagery and what the artwork needs to communicate.",
  },
  {
    title: "Set the visual direction",
    body: "We agree on how to use photography, type and layout so the designs feel at home alongside your existing work.",
  },
  {
    title: "Design and review",
    body: "We develop the first layouts and share them with you. This is where we refine the image selection, pacing and details.",
  },
  {
    title: "Prepare the final artwork",
    body: "Once approved, we check the artwork and export it in the sizes and formats agreed in the brief.",
  },
];

// Graphic Design's own "What's included" cards, passed to the shared ServiceIncluded.
const GRAPHIC_INCLUDED = [
  {
    title: "Project carousels",
    body: "Layouts that take readers through a space, collection or detail, with room for photographs, drawings and short captions.",
  },
  {
    title: "Social graphics",
    body: "Single-image posts and story layouts for project reveals, studio updates and announcements.",
  },
  {
    title: "Launch graphics",
    body: "A coordinated set of posts and stories for a new collection, exhibition or showroom opening.",
  },
  {
    title: "Graphic templates",
    body: "Repeatable layouts for recurring features such as material details, project credits or founder notes.",
  },
];

// Graphic Design's own mid-page FAQ block, passed to the shared AboutFaq.
const GRAPHIC_FAQS = [
  {
    q: "Which industries do you work with?",
    a: "We focus on architecture, interiors and design. We create graphics that help studios, furniture brands and other design-led businesses present their projects, products and ideas on social media.",
  },
  {
    q: "Do you work with startups?",
    a: "If you're launching a studio or design brand, we can start with the graphics you need for the first reveal and build a set of layouts you can return to as you have more to share.",
  },
  {
    q: "How is pricing structured?",
    a: "Pricing depends on the number of graphics, the formats you need and whether the brief calls for a new visual direction or layouts that follow your existing brand guidelines. We confirm the deliverables in the quote before design begins.",
  },
  {
    q: "How do we get started?",
    a: "Share what you're announcing or showing, where the graphics will appear and when you need them. Send any brand guidelines, project images, drawings or copy you already have so we can agree on the formats and scope.",
  },
];

export const metadata = {
  title: "Graphic Design, Iconography & Illustration | Social Edge",
  description: "Graphic design services in India from Social Edge: distinctive visual systems, from a single icon to a full campaign look.",
};

// Every section after the hero shares the Social Media Management copy
export default function GraphicDesigningPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        eyebrow="Graphic design services in India"
        lines={["Graphic Design,", "Iconography", "& Illustration"]}
        body="Distinctive visual systems, from a single icon to a full campaign look."
        visual={<PenToolCanvas />}
      />
      <AboutStats stats={STATS} />
      <ServiceIncluded title="What's included" items={GRAPHIC_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From brief", "to final artwork."]} steps={GRAPHIC_PROCESS} />
      <AboutFaq faqs={GRAPHIC_FAQS} />
      <ExploreMore links={EXPLORE} />
      <ServiceGuide {...GUIDE} />
    </main>
  );
}

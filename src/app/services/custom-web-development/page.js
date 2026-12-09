import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import WebBuild from "@/components/WebBuild";
import { GUIDE, STATS } from "@/lib/brandServiceContent";

// Custom Web Development's own "How we work" steps, passed to the shared ServiceProcess.
const WEB_PROCESS = [
  {
    title: "Understand the brief",
    body: "We look through your work, discuss who the site needs to reach and agree on what visitors should be able to find or do.",
  },
  {
    title: "Map the site",
    body: "We agree on which pages you need, which projects to feature and how visitors will move from browsing to making an enquiry.",
  },
  {
    title: "Design and build",
    body: "We share the key page layouts for review, then build the site once the design is approved.",
  },
  {
    title: "Test and launch",
    body: "We check the site across screen sizes and test the enquiry flow before it goes live.",
  },
];

// Custom Web Development's own "What's included" cards, passed to the shared ServiceIncluded.
const WEB_INCLUDED = [
  {
    title: "Site structure",
    body: "A clear page structure for your portfolio, studio profile, services and enquiries.",
  },
  {
    title: "Website design",
    body: "Page layouts that give your project photography, drawings and descriptions room to work together.",
  },
  {
    title: "Website development",
    body: "The approved designs built into a site that works across desktop and mobile.",
  },
  {
    title: "Launch & handover",
    body: "Final checks on pages, links and enquiry forms, followed by a walkthrough of how to update your site.",
  },
];

// Custom Web Development's own mid-page FAQ block, passed to the shared AboutFaq.
// The deck supplied the four questions and the "Good to Know" heading but no answers;
// these four answers were written by the agent on 2026-12-09 and are NOT owner copy.
// They deliberately make no claim about price, timeline or platform.
const WEB_FAQS = [
  {
    q: "What kind of websites can you create?",
    a: "Portfolio sites for architecture and interior practices, brand sites for furniture and décor labels, and studio profiles with project pages, services and a clear enquiry route. We scope the pages around the work you want to show.",
  },
  {
    q: "Will the website be customised to our brand?",
    a: "Yes. The layouts, type and use of imagery are built around your identity and your project photography. If you have brand guidelines we work to them; if you don't, we agree on a visual direction before the build begins.",
  },
  {
    q: "What determines the cost and timeline of a website?",
    a: "The number of pages, how much of the design is new rather than adapted, and how much of your project material is ready to use. We confirm the scope and the deliverables in the quote before work starts.",
  },
  {
    q: "What do you need from us to get started?",
    a: "Your project images and drawings, any copy you already have, and a sense of which work you want to lead with. Brand guidelines and examples of sites you like help us agree on the direction quickly.",
  },
];

// Custom Web Development's own Explore More row. Labels are the deck's. Links 03 and 04
// name real services, so they point at those routes; 01 and 02 keep the existing hrefs
// because no service carries those names.
const WEB_EXPLORE = [
  { label: "Strategy & Content", href: "/services/original-content-copy" },
  { label: "Creative & Design", href: "/services/graphic-designing" },
  { label: "Project Shoots", href: "/services/project-shoot" },
  { label: "Creative Shoots", href: "/services/creative-shoot" },
];

export const metadata = {
  title: "Custom Web Development | Social Edge",
  description: "Web development services in India from Social Edge: fast, conversion-focused websites built to your spec.",
};

// Every section after the hero shares the Social Media Management copy
export default function CustomWebDevelopmentPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Custom Web Development"
        eyebrow="For architecture & design practices"
        lines={["Custom Web", "Development"]}
        body="Websites for architects, interior designers and design brands. Give each project room to tell its story and make it easy for visitors to explore your work and get in touch."
        cta="Discuss your website"
        visual={<WebBuild />}
      />
      <AboutStats stats={STATS} />
      <ServiceIncluded title="What's included" items={WEB_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From portfolio", "to launch."]} steps={WEB_PROCESS} />
      <AboutFaq lines={["Good to", "Know"]} faqs={WEB_FAQS} />
      <ExploreMore links={WEB_EXPLORE} />
      <ServiceGuide {...GUIDE} />
    </main>
  );
}

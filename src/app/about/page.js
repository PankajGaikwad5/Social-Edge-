import AboutHero from "@/components/AboutHero";
import AboutStats from "@/components/AboutStats";
import AboutValues from "@/components/AboutValues";
import AboutFaq from "@/components/AboutFaq";
import AboutMore from "@/components/AboutMore";
import AboutTeam from "@/components/AboutTeam";
import AboutVision from "@/components/AboutVision";
import SayHello from "@/components/SayHello";

// About-page questions. The service pages keep AboutFaq's own default set.
const FAQS = [
  {
    q: "Who does Social Edge work with?",
    a: "We work with architects, interior designers, design studios and design-led brands, including furniture and home décor brands.",
  },
  {
    q: "Can we work with you on a single project?",
    a: "Yes. You can come to us for a project shoot, a launch campaign or ongoing social media support.",
  },
  {
    q: "How is pricing structured?",
    a: "Pricing depends on the scope of work, the platforms involved and any production the project needs. Once we understand your brief, we share a proposal outlining the deliverables and fees.",
  },
  {
    q: "How do we get started?",
    a: "Tell us a little about your studio or brand, share a link to your work and let us know what you need help with. We'll set up a conversation to understand your priorities and discuss where to begin.",
  },
];

export const metadata = {
  title: "About | Social Edge",
  description:
    "Social Edge is an in-house marketing team across Mumbai and Dubai, redefining trust in marketing with transparent processes and measurable results.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <AboutHero />
      <AboutStats />
      <AboutValues />
      <AboutVision />
      <AboutTeam />
      <AboutFaq faqs={FAQS} />
      <AboutMore />
    </main>
  );
}

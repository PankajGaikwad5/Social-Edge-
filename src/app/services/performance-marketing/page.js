import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import ExploreMore from "@/components/ExploreMore";
import RoasChart from "@/components/RoasChart";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { EXPLORE, GUIDE, STATS } from "@/lib/brandServiceContent";

// Performance Marketing's own "How we work" steps, passed to the shared ServiceProcess.
const PERFORMANCE_PROCESS = [
  {
    title: "Set the goal",
    body: "We start with what the campaign needs to achieve, whether that's introducing a new collection, attracting visitors to a showroom or generating project enquiries.",
  },
  {
    title: "Plan the campaign",
    body: "We agree on who to reach, what to show them, where to send them and how we'll measure the response.",
  },
  {
    title: "Build and launch",
    body: "We prepare the ad copy and visuals, check that the link or enquiry form works, and launch once you've approved the campaign.",
  },
  {
    title: "Review and adjust",
    body: "We look at which ads and audiences are getting the response we agreed to track, then adjust the campaign based on what we learn.",
  },
];

// Performance Marketing's own "What's included" cards, passed to the shared ServiceIncluded.
const PERFORMANCE_INCLUDED = [
  {
    title: "Campaign planning",
    body: "A plan that sets out the audience, message, budget and action you want people to take.",
  },
  {
    title: "Ad copy & creative",
    body: "Copy, layouts and short edits that give people a clear reason to explore your collection, visit your showroom or enquire.",
  },
  {
    title: "Paid campaign management",
    body: "Campaign setup, monitoring and adjustments to targeting, creative and spend within the agreed scope.",
  },
  {
    title: "Performance reports",
    body: "A clear view of spend and the results we agreed to track, with recommendations for the next round.",
  },
];

// Performance Marketing's own mid-page FAQ block, passed to the shared AboutFaq.
const PERFORMANCE_FAQS = [
  {
    q: "Which industries do you work with?",
    a: "We focus on architecture, interiors and design. A campaign might help an interiors studio attract project enquiries or give a furniture or décor brand a way to introduce a collection and bring people to its website or showroom.",
  },
  {
    q: "Do you work with startups?",
    a: "If you're launching a design brand or running your first paid campaign, we can start with one clear goal, such as introducing your first collection or testing interest in a specific product. That gives us a defined audience, budget and result to review.",
  },
  {
    q: "How is pricing structured?",
    a: "We quote based on the campaign scope, including the channels, duration and creative required. The proposal sets out the service fee, what it covers and the ad budget, so you can see what's allocated to each.",
  },
  {
    q: "How do we get started?",
    a: "Tell us what you're promoting, who you want to reach and what you'd like people to do next. Share the relevant website or enquiry page, along with any launch date and budget you have in mind. We'll use that to scope the campaign and agree on what can be measured.",
  },
];

export const metadata = {
  title: "Performance Marketing | Social Edge",
  description: "Performance marketing in India from Social Edge: ROI-focused campaigns, optimised in real time.",
};

// Every section after the hero shares the Social Media Management copy
export default function PerformanceMarketingPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Performance Marketing"
        eyebrow="For design brands & studios"
        lines={["Performance", "Marketing"]}
        body="Launching a collection or looking to bring in more project enquiries? We plan targeted ads and creator collaborations around what you want people to discover or do next."
        cta="Discuss a campaign"
        visual={<RoasChart />}
      />
      <AboutStats stats={STATS} />
      <ServiceIncluded title="What's included" items={PERFORMANCE_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From campaign brief", "to results."]} steps={PERFORMANCE_PROCESS} />
      <AboutFaq faqs={PERFORMANCE_FAQS} />
      <ExploreMore links={EXPLORE} />
      <ServiceGuide {...GUIDE} />
    </main>
  );
}

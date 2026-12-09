import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import CampaignGantt from "@/components/CampaignGantt";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Campaign Planning's own four-card strip. Figures are the agency figures from the
// Social Edge client deck; the descriptions are written for this page.
const CAMPAIGN_STATS = [
  {
    value: 350,
    suffix: "+",
    label: "Clients Served",
    body: "Launches, collections and brand campaigns planned for design-led businesses and brands beyond the industry.",
  },
  {
    value: 7,
    suffix: "+",
    label: "Years of Experience",
    body: "Years spent planning campaigns and seeing them through to publication.",
  },
  {
    value: 5,
    suffix: "M+",
    label: "Instagram Followers Added",
    body: "Audience growth across the accounts our campaigns have run on.",
  },
  {
    value: 100,
    suffix: "M+",
    label: "Total Views Clocked",
    body: "Cumulative views on the campaign content we have produced.",
  },
];

// Campaign Planning's own "What's Included" cards.
const CAMPAIGN_INCLUDED = [
  {
    title: "Campaign Strategy",
    body: "The objective, the audience and the one idea the campaign is built on, agreed before anything is produced.",
  },
  {
    title: "Channel & Format Plan",
    body: "Which platforms carry the campaign, what each one gets, and how the formats work together rather than repeating each other.",
  },
  {
    title: "Calendar & Timeline",
    body: "A dated plan covering production, approvals and publishing, so every asset has a deadline and an owner.",
  },
  {
    title: "Measurement & Reporting",
    body: "What the campaign will be judged on, agreed upfront, and a plain read on how it performed once it has run.",
  },
];

// Campaign Planning's own "How we work" stages.
const CAMPAIGN_PROCESS = [
  {
    title: "Agree the Objective",
    body: "We start with what the campaign has to achieve, by when, and for whom, because a launch, a reveal and a repositioning are not the same brief.",
  },
  {
    title: "Find the Idea",
    body: "We develop the one thought the campaign holds together, so every asset belongs to the same story instead of being a separate post.",
  },
  {
    title: "Plan the Rollout",
    body: "We map the channels, formats, assets and dates into a calendar you can see, with production and approval time built in.",
  },
  {
    title: "Run & Report",
    body: "We produce, schedule and publish to the plan, track it against what we agreed to measure and tell you plainly how it went.",
  },
];

// Campaign Planning's own mid-page questions.
const CAMPAIGN_FAQS = [
  {
    q: "How is this different from ongoing social media management?",
    a: "Ongoing management keeps your channels active month to month. A campaign has a start, an end and a specific objective, usually a launch, a collection or a reveal. The two work well together: the campaign sits inside the regular calendar rather than replacing it.",
  },
  {
    q: "Do you produce the campaign as well as plan it?",
    a: "Yes. Planning is where we start, but the same team can write, design, shoot and edit the campaign content, and publish it to the schedule. If part of the production sits with your team or another supplier, we plan around them.",
  },
  {
    q: "How far ahead do we need to start?",
    a: "Early enough for the idea, the production and the approvals to happen without compressing each other. Once you tell us the launch date we work backwards and show you what has to be decided when.",
  },
  {
    q: "What if the launch date moves?",
    a: "It usually does. The calendar is built so dates can shift without the idea falling apart, and we tell you which parts of the plan are affected rather than quietly resequencing it.",
  },
];

// Guide FAQ chapter: eight questions for the long-form block, separate from the
// mid-page four. Written for this page.
const GUIDE_FAQS = [
  {
    q: "What does campaign planning actually involve?",
    a: "Agreeing the objective, developing the central idea, deciding which channels and formats carry it, mapping everything into a dated calendar, then producing, publishing and reporting against it. The plan is the deliverable, but it is only useful if someone is accountable for running it.",
  },
  {
    q: "What kinds of campaigns do you plan?",
    a: "Collection and product launches, project reveals, brand campaigns, exhibition and event pushes, and awards or press moments. Most are for architecture, interiors, furniture and design-led brands, where the campaign has to carry a visual idea as much as a message.",
  },
  {
    q: "Why does a campaign need one idea?",
    a: "Because without one it becomes a series of posts that happen to share a date. The idea is what makes a film, a carousel, a set of stories and a press note feel like parts of the same thing, and it is what people actually remember once the individual assets have scrolled past.",
  },
  {
    q: "Can a campaign run across more than one platform?",
    a: "Yes, and most should. Instagram, LinkedIn, Pinterest, YouTube, email and your website each reach people in a different frame of mind. We decide what each one gets rather than posting the same asset everywhere, which is where most multi-platform campaigns lose their effect.",
  },
  {
    q: "How do you decide what to measure?",
    a: "From the objective, before the campaign runs. A collection launch might be judged on reach, saves and watch time; an enquiry-led campaign on what can honestly be attributed. We agree that upfront so the reporting is a straight answer rather than a search for a favourable number.",
  },
  {
    q: "Do you handle paid promotion within a campaign?",
    a: "We can plan paid support alongside the organic content where it serves the objective, and scope it separately so the budget and the deliverables are clear. Where paid is the main vehicle, performance marketing is the better starting point.",
  },
  {
    q: "What determines the cost of a campaign?",
    a: "The scale of the idea, how much content has to be produced, whether a shoot is involved, the number of channels and the length of the rollout. Once the objective and scope are agreed, we share a proposal that sets out the assets and the timeline.",
  },
  {
    q: "How do we get started?",
    a: "Tell us what is coming up, the date it has to land and what you want it to achieve. Even a rough idea is enough to start from; the concept and the plan are what we develop with you.",
  },
];

// Chapters 01-05 and 07, merged per index over the shared GUIDE chapters.
// 06 Latest articles keeps the shared body.
const CHAPTERS = [
  {
    title: "A Launch Is Not a Week of Posts",
    highlight: "Most launches fail quietly: the work is good, the posts go out, and nothing accumulates.",
    lead: "That happens when a campaign is treated as a publishing schedule rather than an idea. Each asset is fine on its own and forgettable together, because nothing connects them beyond the date.",
    quote: "Give the campaign one idea, then let every asset argue for it.",
    paragraphs: [
      "A collection launch, a project reveal and a repositioning each need a different answer, but they need the same thing structurally: a single thought that everything else serves. The film introduces it, the carousel explains it, the stories show it being made, the press note states it plainly. Someone who sees only one of those should still come away with the idea intact.",
      "Planning is where that gets decided, and it is also where the awkward questions get asked while they are still cheap to answer. What is this campaign actually for. Who has to see it. What are we willing to be judged on. What happens if the date moves. Working those out first is what keeps the rollout from becoming a scramble to fill a calendar.",
    ],
  },
  {
    title: "How a Campaign Gets Planned",
    intro:
      "Every campaign moves through the same six stages. The first three decide what the campaign is; the last three make sure it actually happens on time.",
    steps: [
      {
        title: "Objective & Audience",
        body: "We agree what the campaign must achieve, by when, and who has to see it for that to be true.",
      },
      {
        title: "The Central Idea",
        body: "We develop the single thought the campaign is built on, and the visual and verbal direction that carries it.",
      },
      {
        title: "Channel & Format Plan",
        body: "We decide which platforms are involved and what each one gets, so the formats complement rather than repeat each other.",
      },
      {
        title: "Calendar & Assets",
        body: "We map every asset to a date, with production, review and approval time built in and an owner at each stage.",
      },
      {
        title: "Production & Scheduling",
        body: "The content is written, designed, shot and edited to the plan, then scheduled and published across the agreed channels.",
      },
      {
        title: "Review & Report",
        body: "We report against what we agreed to measure and record what we would do differently next time.",
      },
    ],
  },
  {
    title: "Campaigns We Plan",
    steps: [
      {
        title: "Collection & Product Launches",
        body: "Introducing a furniture, lighting or décor collection through a rollout that builds rather than announces once.",
      },
      {
        title: "Project Reveals",
        body: "Taking a completed residence, workspace or hospitality project to market with the story behind it intact.",
      },
      {
        title: "Brand Campaigns",
        body: "Communicating a studio's positioning, philosophy or new direction across a sustained set of content.",
      },
      {
        title: "Events & Exhibitions",
        body: "Building anticipation before a fair or showcase, covering it while it runs and keeping it working afterwards.",
      },
    ],
  },
  {
    title: "The Calendar Is the Part People Skip",
    highlight: "An idea without dates is a conversation. An idea with dates is a campaign.",
    lead: "Most of what goes wrong in a rollout is not creative. It is a shoot booked too late, an approval sitting with one person for a week, or a film that needed captions nobody wrote.",
    paragraphs: [
      "So the plan we hand over is not a document describing intentions. It names every asset, the date it publishes, the date it has to be approved by, the date production starts, and who is accountable at each of those points. That makes the dependencies visible, which is the only way to tell early that something will not land.",
      "It also makes a moving launch date survivable. When a collection slips by three weeks, the question is which parts of the rollout can shift with it and which ones were tied to something fixed, like a fair or a press deadline. If the calendar was real in the first place, that is a conversation of a few minutes rather than a rebuild.",
    ],
  },
  { title: "Campaign Planning FAQs", faqs: GUIDE_FAQS },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    intro: [
      { text: "Campaigns are planned and run by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", for architecture, interiors and design brands across India and the UAE." },
    ],
    links: [
      { label: "Social Media Management", href: "/services/social-media-management" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "New Brand Launch & Rebranding", href: "/services/brand-launch-rebranding" },
      { label: "Campaign Shoot", href: "/services/campaign-shoot" },
      { label: "Original Content & Copy", href: "/services/original-content-copy" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
      { label: "Event Shoot", href: "/services/event-shoot" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Campaign Planning's own outline marquee.
const CAMPAIGN_MARQUEE = [
  "Campaign Strategy",
  "The Central Idea",
  "Channel Planning",
  "Content Calendars",
  "Launch Rollouts",
  "Production Scheduling",
  "Campaign Reporting",
];

// Campaign Planning's own Explore More row. Real SERVICE_GROUPS labels and routes.
const CAMPAIGN_EXPLORE = [
  { label: "Campaign Shoot", href: "/services/campaign-shoot" },
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "New Brand Launch & Rebranding", href: "/services/brand-launch-rebranding" },
  { label: "Social Media Management", href: "/services/social-media-management" },
];

const CAMPAIGN_GUIDE = {
  ...GUIDE,
  eyebrow: "More about campaign planning",
  tag: "Brand & Creative",
  statement: [
    { text: "Social Edge plans campaigns for design-led brands, building a launch around one idea and a dated rollout so every asset, channel and deadline " },
    { text: "works towards the same thing.", accent: true },
  ],
  marquee: CAMPAIGN_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Campaign Planning | Social Edge",
  description:
    "Campaign planning for architecture, interiors and design brands: one idea, a dated rollout across every channel, and honest reporting from Social Edge.",
};

export default function CampaignPlanningPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Campaign Planning"
        eyebrow="Launches, reveals & brand campaigns"
        lines={["Campaign", "Planning"]}
        body="One idea, rolled out across every channel on a calendar with real dates, real owners and a measure agreed before it runs."
        cta="Plan a Campaign"
        visual={<CampaignGantt />}
      />
      <AboutStats stats={CAMPAIGN_STATS} />
      <ServiceIncluded title="What's Included" items={CAMPAIGN_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From one idea", "to every channel."]} steps={CAMPAIGN_PROCESS} />
      <AboutFaq lines={["Common", "Questions"]} faqs={CAMPAIGN_FAQS} />
      <ExploreMore links={CAMPAIGN_EXPLORE} />
      <ServiceGuide {...CAMPAIGN_GUIDE} />
    </main>
  );
}

import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import AutomationJourney from "@/components/AutomationJourney";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Marketing Automation's own four-stage strip, following the campaign-shoot pattern.
// Deliberately stages rather than figures: the shared agency stats are audience and
// view counts, which say nothing about an enquiry process. No invented metrics.
const AUTOMATION_STATS = [
  {
    value: 1,
    pad: 2,
    label: "Map the Journey",
    body: "What happens between a first enquiry and a signed project, written down as it actually works today.",
  },
  {
    value: 2,
    pad: 2,
    label: "Capture & Organise",
    body: "Every enquiry landing in one place, with enough context attached to tell which ones are worth your time.",
  },
  {
    value: 3,
    pad: 2,
    label: "Follow Up Automatically",
    body: "The messages that should always go out, going out on time, without anyone remembering to send them.",
  },
  {
    value: 4,
    pad: 2,
    label: "Review & Refine",
    body: "Seeing where enquiries stall, then changing the sequence rather than guessing at it.",
  },
];

// Marketing Automation's own "What's Included" cards.
const AUTOMATION_INCLUDED = [
  {
    title: "Enquiry Capture",
    body: "Forms, enquiry routes and channel messages feeding into one place, so nothing arrives somewhere nobody checks.",
  },
  {
    title: "Follow-Up Journeys",
    body: "The sequences that run after an enquiry, a download or a quiet month, written and timed so they read as your studio talking.",
  },
  {
    title: "Lead Organisation",
    body: "Enquiries sorted by what they are and how far along they are, so your team can see what needs answering first.",
  },
  {
    title: "Reporting",
    body: "A clear view of where enquiries come from and where they stall, so the process can be changed on evidence.",
  },
];

// Marketing Automation's own "How we work" stages.
const AUTOMATION_PROCESS = [
  {
    title: "Map What Happens Now",
    body: "We follow a real enquiry through your practice from arrival to answer, including the parts that depend on one person remembering.",
  },
  {
    title: "Decide What to Automate",
    body: "We separate what should always happen automatically from what genuinely needs a person, because automating the wrong half is what makes studios sound like software.",
  },
  {
    title: "Write & Build the Flows",
    body: "We write the messages, set the timings and build the sequences, then test them end to end before anything reaches a real enquiry.",
  },
  {
    title: "Review & Refine",
    body: "Once it is live we look at where enquiries progress and where they stop, and adjust the sequence rather than adding more of it.",
  },
];

// Marketing Automation's own mid-page questions.
const AUTOMATION_FAQS = [
  {
    q: "Will this make us sound automated?",
    a: "Only if the wrong things are automated. Acknowledging an enquiry promptly, sending what you promised to send and following up when a conversation goes quiet can all run on their own. The actual conversation about someone's project should not, and we do not build it to.",
  },
  {
    q: "Do we need to buy new software?",
    a: "Not necessarily. We start with what you already use for enquiries, email and messaging and see how far that goes. Where a tool is genuinely missing we will tell you what it needs to do before recommending anything specific.",
  },
  {
    q: "We are a small studio. Is this worth it?",
    a: "It tends to matter more in a small practice, because there is no one whose job it is to chase. The value is not volume, it is that an enquiry arriving while you are on site still gets acknowledged the same day.",
  },
  {
    q: "What do you need from us to set this up?",
    a: "A walkthrough of how enquiries reach you now, access to the tools you already use, and a decision on who owns a lead once it is qualified. The writing and the building sit with us.",
  },
];

// Guide FAQ chapter: eight questions for the long-form block, separate from the
// mid-page four. Written for this page. No platform or tool is named: the stack is
// decided per studio, and naming one here would commit the page to it.
const GUIDE_FAQS = [
  {
    q: "What does marketing automation mean for a design practice?",
    a: "Mostly it means that the predictable parts of handling an enquiry stop depending on memory. An enquiry gets acknowledged, the person gets what you said you would send, a follow-up goes out when a conversation stalls, and the whole trail is visible. It is not about replacing the conversation; it is about making sure the conversation starts.",
  },
  {
    q: "Where do enquiries usually get lost?",
    a: "In the gap between arriving and being answered. A message in one inbox, a form to an address nobody checks, a comment on a post, a call taken on site. Each is fine alone, but together they mean nobody can say how many enquiries came in last month, let alone what happened to them.",
  },
  {
    q: "What should never be automated?",
    a: "Anything that requires judgement about someone's project. Scope, budget, feasibility and timelines are conversations. A sequence that tries to answer those questions automatically reads as a studio that has not read the enquiry, which costs more than the time it saves.",
  },
  {
    q: "How is this different from email marketing?",
    a: "Email marketing is content you choose to send to a list, such as a newsletter or a launch announcement. Automation is triggered by what someone does: enquiring, downloading, going quiet. The two overlap in the tooling and often run alongside each other, but the intent is different.",
  },
  {
    q: "Which tools do you work with?",
    a: "We start from what you already have rather than arriving with a preferred stack, because most practices already run their enquiries through tools they are not about to replace. Where something is genuinely missing, we define what it needs to do first and recommend on that basis.",
  },
  {
    q: "How long does it take to set up?",
    a: "The mapping is quick; the writing and testing take longer, because the messages have to sound like your practice and every path has to be tried before a real enquiry meets it. We confirm the timeline once we have seen how your enquiries currently flow.",
  },
  {
    q: "What determines the cost?",
    a: "The number of journeys being built, how much writing each one needs, whether new tooling has to be connected, and how much of your existing process is being reorganised. The scope and deliverables are set out in the proposal before work begins.",
  },
  {
    q: "How do we get started?",
    a: "Walk us through what happens when an enquiry reaches you today, including the awkward parts. That conversation usually makes it obvious which two or three things are worth automating first.",
  },
];

// Chapters 01-05 and 07, merged per index over the shared GUIDE chapters.
// 06 Latest articles keeps the shared body.
const CHAPTERS = [
  {
    title: "The Enquiry That Arrived While You Were On Site",
    highlight: "Most practices do not have a lead problem. They have a follow-up problem.",
    lead: "The enquiry came in on a Thursday afternoon, during a site visit. It was read on a phone, mentally filed and never answered, and three weeks later the project went to a studio that replied the same day.",
    quote: "The studio that answers first is often the studio that gets the work.",
    paragraphs: [
      "This is the actual failure mode in a design practice. Not a shortage of interest, but a process that depends on the principal remembering, at the end of a long day, which messages are still unanswered. It gets worse as the practice grows, because the enquiries arrive across more channels and the people receiving them are busier.",
      "Automation is worth doing to the extent that it removes that dependency. An enquiry should be acknowledged without anyone deciding to acknowledge it. Whatever you promised to send should arrive. A conversation that has gone quiet for a fortnight should raise its hand. None of that requires judgement, which is exactly why it should not be left to a person who has twelve other things to do.",
    ],
  },
  {
    title: "How We Build the Flow",
    intro:
      "We map before we build, because automating a process nobody has examined usually makes the mess faster rather than smaller.",
    steps: [
      {
        title: "Map the Journey",
        body: "We follow a real enquiry from arrival to answer, recording every channel it can come through and every step that relies on memory.",
      },
      {
        title: "Fix the Capture Points",
        body: "We bring forms, channel messages and enquiry routes into one place, with enough context attached to be useful.",
      },
      {
        title: "Decide the Boundary",
        body: "We agree what should always happen automatically and what must stay a conversation with a person.",
      },
      {
        title: "Write the Sequences",
        body: "We write the messages and set the timings so each one sounds like your studio rather than a system.",
      },
      {
        title: "Build & Test",
        body: "We connect the tools and run every path end to end, including the ones that only trigger occasionally.",
      },
      {
        title: "Review & Refine",
        body: "Once live, we look at where enquiries progress and where they stall, and change the sequence on that evidence.",
      },
    ],
  },
  {
    title: "Where Automation Earns Its Place",
    steps: [
      {
        title: "New Enquiries",
        body: "Acknowledged the same day, routed to the right person and recorded, whoever happens to be on site.",
      },
      {
        title: "Slow Decisions",
        body: "Design projects take months to commit. Sequences keep a quiet conversation alive without anyone having to chase it.",
      },
      {
        title: "Past Clients & Referrals",
        body: "Staying in contact with the people most likely to recommend you, on a rhythm that does not depend on remembering.",
      },
      {
        title: "Internal Handovers",
        body: "A qualified enquiry reaching the person who owns it, with the context already attached.",
      },
    ],
  },
  {
    title: "Automate the Admin, Not the Relationship",
    highlight: "The point is to give your team back the conversations, not to remove them.",
    lead: "A sequence that tries to discuss someone's budget, site or timeline will get the tone wrong and cost you the enquiry. A sequence that makes sure a real person is having that discussion within a day is worth building.",
    paragraphs: [
      "So we draw the line deliberately and write it into the build. Acknowledgements, document delivery, reminders, nudges on stalled threads and internal handovers run on their own. Anything touching scope, feasibility, cost or design judgement is routed to a person, with the context already gathered so they are not starting from nothing.",
      "We also keep the number of flows small. Studios that automate enthusiastically end up with a dozen overlapping sequences nobody can fully describe, which is harder to maintain than the manual process it replaced. Two or three journeys that reliably work beat a system that technically covers every case and is quietly sending the wrong message to someone you have already spoken to.",
    ],
  },
  { title: "Marketing Automation FAQs", faqs: GUIDE_FAQS },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    intro: [
      { text: "Automation and enquiry workflows are set up by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", for architecture, interiors and design practices across India and the UAE." },
    ],
    links: [
      { label: "Email Marketing", href: "/services/email-marketing" },
      { label: "Custom Web Development", href: "/services/custom-web-development" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "Social Media Management", href: "/services/social-media-management" },
      { label: "Original Content & Copy", href: "/services/original-content-copy" },
      { label: "Campaign Planning", href: "/services/campaign-planning" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Marketing Automation's own outline marquee.
const AUTOMATION_MARQUEE = [
  "Enquiry Capture",
  "Lead Organisation",
  "Follow-Up Journeys",
  "Nurture Sequences",
  "Internal Handovers",
  "Workflow Testing",
  "Reporting",
];

// Marketing Automation's own Explore More row. Real SERVICE_GROUPS labels and routes.
const AUTOMATION_EXPLORE = [
  { label: "Email Marketing", href: "/services/email-marketing" },
  { label: "Custom Web Development", href: "/services/custom-web-development" },
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "Social Media Management", href: "/services/social-media-management" },
];

const AUTOMATION_GUIDE = {
  ...GUIDE,
  eyebrow: "More about marketing automation",
  tag: "Tech & Automation",
  statement: [
    { text: "Social Edge sets up the enquiry and follow-up workflows behind a design practice, so the predictable part of winning work happens on time " },
    { text: "without depending on anyone remembering.", accent: true },
  ],
  marquee: AUTOMATION_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Marketing Automation | Social Edge",
  description:
    "Marketing automation for architecture, interiors and design practices: enquiry capture, follow-up journeys and reporting set up by Social Edge.",
};

export default function MarketingAutomationPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Marketing Automation"
        eyebrow="Enquiries, follow-ups & workflows"
        lines={["Marketing", "Automation"]}
        body="From first enquiry to signed project, without the follow-up depending on someone remembering it."
        cta="Discuss Your Workflow"
        visual={<AutomationJourney />}
      />
      <AboutStats stats={AUTOMATION_STATS} />
      <ServiceIncluded title="What's Included" items={AUTOMATION_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From first enquiry", "to signed project."]} steps={AUTOMATION_PROCESS} />
      <AboutFaq lines={["Common", "Questions"]} faqs={AUTOMATION_FAQS} />
      <ExploreMore links={AUTOMATION_EXPLORE} />
      <ServiceGuide {...AUTOMATION_GUIDE} />
    </main>
  );
}

import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import EmailFlow from "@/components/EmailFlow";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// Reworked 2026-12-09 (second pass): this page previously carried content-strategy
// copy applied from a deck written for another service. Every section below is now
// email copy. The EmailFlow panel was left untouched - its envelope icons and stage
// dial fit the page again now that the copy is about email.

// Email Marketing's own four-stage strip, following the campaign-shoot pattern.
// Deliberately stages rather than figures: the shared agency stats are audience and
// view counts, which belong to social, not email. No open or click rates are invented.
const EMAIL_STATS = [
  {
    value: 1,
    pad: 2,
    label: "Audience & List",
    body: "Who is actually on your list, how they got there and which groups are worth writing to differently.",
  },
  {
    value: 2,
    pad: 2,
    label: "Plan the Sends",
    body: "What goes out, how often and around which projects, collections or launches.",
  },
  {
    value: 3,
    pad: 2,
    label: "Write & Design",
    body: "Copy and layout built for an inbox, where your project photography still has to work at a glance.",
  },
  {
    value: 4,
    pad: 2,
    label: "Send & Review",
    body: "Tested, sent, and read back honestly: what was opened, what was clicked and what to change next time.",
  },
];

// Email Marketing's own "What's Included" cards.
const EMAIL_INCLUDED = [
  {
    title: "List & Audience",
    body: "Your contacts organised into groups that make sense: past clients, live enquiries, architects and consultants, press and trade. Written to differently because they want different things.",
  },
  {
    title: "Campaign Planning",
    body: "A calendar of sends built around your projects, collections and launches, so each email has a reason to exist rather than filling a monthly slot.",
  },
  {
    title: "Copy & Design",
    body: "Subject lines, body copy and layouts built for the inbox, giving your project images room to work on both desktop and a phone.",
  },
  {
    title: "Sending & Reporting",
    body: "Testing, scheduling and sending, followed by a plain read on opens, clicks and unsubscribes and what they suggest for the next send.",
  },
];

// Email Marketing's own "How we work" stages.
const EMAIL_PROCESS = [
  {
    title: "Review the List",
    body: "We look at who you already have, where they came from and how they are grouped, because that decides what is worth sending before anything is written.",
  },
  {
    title: "Plan the Sends",
    body: "We agree the rhythm and the reasons: a project completed, a collection launched, a studio update worth reading, rather than a newsletter for its own sake.",
  },
  {
    title: "Write & Build",
    body: "We write the subject line and copy, lay the email out around your images, and test how it renders before it goes anywhere.",
  },
  {
    title: "Send & Learn",
    body: "We send, report on what happened without dressing it up, and use that to decide the next subject, format and timing.",
  },
];

// Email Marketing's own mid-page questions.
const EMAIL_FAQS = [
  {
    q: "We have a list but have never used it. Where do we start?",
    a: "With the list itself. We look at who is on it, how they got there and how old the contacts are, then decide whether to write to all of it or part of it first. A long-dormant list needs re-introducing carefully rather than a sudden monthly newsletter.",
  },
  {
    q: "How often should we send?",
    a: "Less often than most studios assume, and only when there is something worth reading. For a design practice that usually means sends tied to completed projects, collections and studio milestones. We agree a rhythm you can sustain and that your list will not resent.",
  },
  {
    q: "Who writes and designs the emails?",
    a: "We do. Copy, subject line and layout, built around the project photography you already have. You approve each send before it goes out.",
  },
  {
    q: "Do you need our website or booking tools connected?",
    a: "Only where a send needs to lead somewhere specific, such as a project page or an enquiry form. We will tell you what has to be connected for that to work before it is scoped.",
  },
];

// Guide FAQ chapter: eight questions for the long-form block, separate from the
// mid-page four. Written for this page. No tool or platform is named, and no open,
// click or conversion figures are claimed.
const GUIDE_FAQS = [
  {
    q: "Why would a design practice bother with email?",
    a: "Because it is the only audience you own. A feed reaches the people an algorithm selects on the day you post; a list reaches everyone who asked to hear from you, in the order you choose, whether or not a platform is favouring you that week. For a practice whose clients take months to decide, that distinction matters.",
  },
  {
    q: "What should actually go in a send?",
    a: "Something a recipient would be glad to have read. A completed project with the thinking behind it, a new collection, a material or a detail worth explaining, a studio milestone that gives context to the work. What does not belong is a monthly round-up assembled because the slot existed.",
  },
  {
    q: "How is this different from posting the same thing on social?",
    a: "The reader is in a different frame of mind and has more patience. An email can carry a longer explanation, several images and a clear next step without being scrolled past in two seconds. The same project will often become a short reel and a much fuller email, written differently for each.",
  },
  {
    q: "How do we grow the list without buying one?",
    a: "Slowly and from your own audience: enquiries, past clients, people who met you at a fair, visitors to your site who want to see the next project. A bought list damages the sending reputation you depend on and reaches people who never asked for you, so we do not work that way.",
  },
  {
    q: "How do you segment a list for a design practice?",
    a: "Usually by relationship rather than demographics. Past clients, live enquiries, architects and consultants who refer work, trade and press each want something different from you. Segmenting that way means a collection announcement can go to the people it concerns instead of everyone at once.",
  },
  {
    q: "What do you report on?",
    a: "Opens, clicks, unsubscribes and which content drew the most interest, read as a trend rather than a scoreboard. We tell you plainly when a send underperformed and what we would change, because the value of email is cumulative and a bad month is information rather than a verdict.",
  },
  {
    q: "What determines the cost?",
    a: "How many sends are planned, how much copy and design each needs, whether list organisation or template work is included upfront, and whether automated sequences are part of the scope. The proposal sets out the sends and the deliverables before work begins.",
  },
  {
    q: "How do we get started?",
    a: "Tell us whether a list exists and how it was built, and what you have coming up that would be worth telling people about. If there is no list yet, that is the first thing we would set up rather than the reason to wait.",
  },
];

// Chapters 01-05 and 07, merged per index over the shared GUIDE chapters.
// 06 Latest articles keeps the shared body.
const CHAPTERS = [
  {
    title: "The One Audience No Platform Can Take Away",
    highlight: "Everything else you build an audience on is rented.",
    lead: "A feed reaches whoever the algorithm selects on the day you post. A list reaches everyone who asked to hear from you, in the order you decide, for as long as they want to keep hearing from you.",
    quote: "Social media introduces you. Email is where the relationship continues.",
    paragraphs: [
      "For a design practice that distinction is practical rather than philosophical. The people who commission architecture and interiors take months, sometimes years, to move from interest to appointment. During that time they will see a fraction of what you post, and almost none of it in sequence. An email arrives whole, in a quieter place, to someone who already raised their hand.",
      "That is also why email rewards restraint. A list is a standing permission, and the fastest way to lose it is to send something nobody needed. We would rather plan six sends a year that each have an obvious reason to exist than twelve that fill a calendar, because the measure here is whether people still open the seventh.",
    ],
  },
  {
    title: "How a Send Gets Made",
    intro:
      "Every send goes through the same six stages. The first two decide whether the email should exist at all, which is the question most newsletters skip.",
    steps: [
      {
        title: "Audience & List",
        body: "We review who is on the list, how they were added and which groups should be written to differently.",
      },
      {
        title: "The Reason to Send",
        body: "We agree what this email is for: a completed project, a collection, a milestone, or something genuinely worth explaining.",
      },
      {
        title: "Copy & Subject Line",
        body: "We write the subject line, preview text and body copy for someone deciding in two seconds whether to open it.",
      },
      {
        title: "Design & Layout",
        body: "We lay the email out around your project photography so it holds up on a desktop and on a phone.",
      },
      {
        title: "Build & Test",
        body: "We build the send, check the links and preview how it renders before anyone on the list sees it.",
      },
      {
        title: "Send & Review",
        body: "We schedule and send, then report on opens, clicks and unsubscribes and what they suggest for next time.",
      },
    ],
  },
  {
    title: "What We Send",
    steps: [
      {
        title: "Project Newsletters",
        body: "A completed residence, workspace or hospitality project, with the decisions behind it explained properly.",
      },
      {
        title: "Collection & Launch Announcements",
        body: "A furniture, lighting or décor release going to the clients, architects and press it concerns.",
      },
      {
        title: "Studio Updates",
        body: "Awards, press, new team, a new vertical: the milestones that give context to the work.",
      },
      {
        title: "Re-engagement Sends",
        body: "Reintroducing a practice to a list that has not heard from it in a while, carefully rather than suddenly.",
      },
    ],
  },
  {
    title: "Written for the Inbox, Not Repurposed Into It",
    highlight: "A caption pasted into an email template reads exactly like a caption pasted into an email template.",
    lead: "The reader has more patience here and a higher expectation. They are not scrolling, they chose to open it, and they will notice if there was nothing inside worth the click.",
    paragraphs: [
      "So the same project is written twice. On social it becomes a short, visual piece that works in a few seconds. In an email it can carry the brief, the constraint, three images and an explanation of why the plan changed, with one clear thing to do at the end. Treating those as the same job is why so much email from design studios goes unopened by the third send.",
      "The layout follows the same logic. Project photography has to survive a phone screen and a cautious image-loading client, which means the email cannot depend on a single hero image to carry its meaning. We build around that rather than against it, so the subject line, the first line of copy and the first image each do real work.",
    ],
  },
  { title: "Email Marketing FAQs", faqs: GUIDE_FAQS },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    intro: [
      { text: "Email campaigns are planned and sent by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", for architecture, interiors and design brands across India and the UAE." },
    ],
    links: [
      { label: "Marketing Automation", href: "/services/marketing-automation" },
      { label: "Custom Web Development", href: "/services/custom-web-development" },
      { label: "Original Content & Copy", href: "/services/original-content-copy" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
      { label: "Social Media Management", href: "/services/social-media-management" },
      { label: "Campaign Planning", href: "/services/campaign-planning" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// Email Marketing's own outline marquee.
const EMAIL_MARQUEE = [
  "List & Segmentation",
  "Campaign Planning",
  "Subject Lines & Copy",
  "Email Design",
  "Project Newsletters",
  "Launch Announcements",
  "Reporting",
];

// Email Marketing's own Explore More row. Replaces the previous labels, two of which
// ("Marketing & Brand Promotion", "Content & Strategy") named no real service and
// pointed at pages that did not match them. Every label is now a SERVICE_GROUPS name
// on its own route.
const EMAIL_EXPLORE = [
  { label: "Marketing Automation", href: "/services/marketing-automation" },
  { label: "Custom Web Development", href: "/services/custom-web-development" },
  { label: "Original Content & Copy", href: "/services/original-content-copy" },
  { label: "Graphic Designing", href: "/services/graphic-designing" },
];

const EMAIL_GUIDE = {
  ...GUIDE,
  eyebrow: "More about email marketing",
  tag: "Tech & Automation",
  statement: [
    { text: "Social Edge plans, writes and sends email for design-led brands, turning the one audience you own into a channel that keeps working " },
    { text: "between projects and launches.", accent: true },
  ],
  marquee: EMAIL_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Email Marketing | Social Edge",
  description:
    "Email marketing for architecture, interiors and design brands: list segmentation, project newsletters, launch announcements and reporting from Social Edge.",
};

export default function EmailMarketingPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Email Marketing"
        eyebrow="The one audience you own"
        lines={["Email Marketing"]}
        body="Project newsletters, collection announcements and studio updates, written for the inbox and sent to a list that wants to hear from you."
        cta="Start a Project"
        visual={<EmailFlow />}
      />
      <AboutStats stats={EMAIL_STATS} />
      <ServiceIncluded title="What's Included" items={EMAIL_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From your first list", "to a send worth opening."]} steps={EMAIL_PROCESS} />
      <AboutFaq lines={["Common", "Questions"]} faqs={EMAIL_FAQS} />
      <ExploreMore links={EMAIL_EXPLORE} />
      <ServiceGuide {...EMAIL_GUIDE} />
    </main>
  );
}

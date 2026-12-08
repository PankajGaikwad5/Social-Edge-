import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import ExploreMore from "@/components/ExploreMore";
import InterviewStories from "@/components/InterviewStories";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import { GUIDE } from "@/lib/brandServiceContent";

// This page's own four-card strip. Scoped here: AboutStats is shared, so the cards
// come in through its `stats` prop and no other page is affected.
const INTERVIEW_STATS = [
  {
    value: 1,
    pad: 2,
    label: "Personal Branding",
    body: "Giving architects, designers and founders a platform to share their journeys, ideas and experiences.",
  },
  {
    value: 2,
    pad: 2,
    label: "Professional Credibility",
    body: "Bringing expertise, design thinking and professional insights into conversations that audiences can connect with.",
  },
  {
    value: 3,
    pad: 2,
    label: "Authentic Perspectives",
    body: "Letting clients and collaborators share their experiences in their own words, beyond what a brand says about itself.",
  },
  {
    value: 4,
    pad: 2,
    label: "Lasting Content",
    body: "Creating interview-led stories and excerpts that can continue communicating your brand across digital platforms.",
  },
];

// This page's own "What's Included" cards, passed to the shared ServiceIncluded.
const INTERVIEW_INCLUDED = [
  {
    title: "Interview Planning",
    body: "Developing interview themes and questions around your experience, expertise and the stories you want to share.",
  },
  {
    title: "Guided Conversations",
    body: "Thoughtfully structured conversations that allow founders, designers and clients to share their perspectives naturally.",
  },
  {
    title: "Video Production",
    body: "Capturing interviews and testimonials on camera, with attention to framing, presentation and the conversation itself.",
  },
  {
    title: "Edited Content",
    body: "Turning recorded conversations into edited interviews, short-form videos and excerpts for digital platforms.",
  },
];

// This page's own "How we work" steps, passed to the shared ServiceProcess.
const INTERVIEW_PROCESS = [
  {
    title: "Understanding Your Story",
    body: "We begin by understanding your experiences, expertise and the stories you want to share with your audience.",
  },
  {
    title: "Preparing the Conversation",
    body: "We develop relevant themes and questions that help shape a natural, meaningful conversation on camera.",
  },
  {
    title: "The Interview",
    body: "We capture the conversation in a setting where the person can speak openly, share their perspective and be themselves.",
  },
  {
    title: "Editing the Story",
    body: "We shape the recorded conversation into an edited interview, testimonial or short-form content for your digital platforms.",
  },
];

// This page's own questions, passed to the shared AboutFaq.
const INTERVIEW_FAQS = [
  {
    q: "Who can be featured in an interview or testimonial?",
    a: "We work with architects, interior designers, founders, creative professionals, clients and collaborators. Whether it's sharing a design journey, discussing a project or talking about a personal experience, we focus on bringing out stories and perspectives that feel genuine.",
  },
  {
    q: "Do I need to prepare what I'm going to say?",
    a: "Not at all. We'll discuss the topics beforehand and prepare questions around your experiences, work and ideas. You don't need to memorise anything. The idea is to help you speak naturally and feel comfortable in front of the camera.",
  },
  {
    q: "Are interviews scripted or conversational?",
    a: "We prefer keeping conversations natural rather than heavily scripted. While we plan the topics and questions in advance, there's always room for spontaneous thoughts, personal experiences and moments that make the conversation more interesting.",
  },
  {
    q: "What happens to the footage after the shoot?",
    a: "We review and edit the footage into content suited to your requirements. This can include complete interviews, testimonial videos, short-form reels and smaller excerpts for social media. The final formats and deliverables are decided based on the project.",
  },
];

// This page's own Explore more links, passed to the shared ExploreMore.
const INTERVIEW_EXPLORE = [
  { label: "Creative Shoots", href: "/services/creative-shoot" },
  { label: "Project Shoots", href: "/services/project-shoot" },
  { label: "Campaign Shoots", href: "/services/campaign-shoot" },
];

// Guide FAQ chapter: the owner's eight questions, replacing the shared six.
const GUIDE_FAQS = [
  {
    q: "What types of interviews and testimonials do you create?",
    a: "We create founder interviews, designer conversations, project discussions, professional journey stories and client testimonials. Each interview is developed around the person's experiences, expertise and the story they want to share, ensuring the content feels genuine and relevant to their brand.",
  },
  {
    q: "Who can be featured in an interview or testimonial?",
    a: "We work with architects, interior designers, founders, creative professionals, clients and collaborators. Whether it's a designer sharing their creative process, a founder discussing their journey or a client talking about their experience, we focus on bringing out authentic perspectives.",
  },
  {
    q: "Do I need to prepare what I'm going to say?",
    a: "Not at all. We'll discuss the topics beforehand and prepare questions around your experiences, work and ideas. You don't need to memorise a script. The aim is to help you feel comfortable in front of the camera and express your thoughts naturally.",
  },
  {
    q: "Are interviews scripted or conversational?",
    a: "We prefer keeping interviews natural and conversational rather than heavily scripted. While we plan the questions and key talking points in advance, there's always room for spontaneous thoughts, personal experiences and moments that make the conversation more interesting and genuine.",
  },
  {
    q: "Can interviews be filmed at our office, studio or project location?",
    a: "Yes, interviews can be planned at your office, design studio, project site or another suitable location. We discuss the setting, visual background and production requirements beforehand to choose an environment that complements the conversation.",
  },
  {
    q: "What happens to the footage after the shoot?",
    a: "We review and edit the recorded footage into content suited to your requirements. This can include complete interviews, testimonial videos, short-form reels and selected excerpts for social media. The final formats and deliverables are discussed and agreed upon before production.",
  },
  {
    q: "What determines the cost of an interview or testimonial shoot?",
    a: "Pricing depends on the filming location, number of people being interviewed, shoot duration, production requirements, editing needs and final deliverables. Once we understand your requirements, we can recommend an approach and share a quotation accordingly.",
  },
  {
    q: "How do we get started with Social Edge?",
    a: "Simply get in touch and tell us about your brand, the person you'd like to feature and the story you want to communicate. We'll discuss the interview's purpose, potential topics, filming requirements and creative direction before planning the next steps.",
  },
];

// Chapters 01-05, merged per index over the shared GUIDE chapters so each one keeps
// its renderer type and only the copy changes. 06 and 07 keep their shared bodies.
const CHAPTERS = [
  {
    title: "The People Behind the Work",
    highlight: "Behind every architectural practice, design studio or furniture brand are people whose ideas, decisions and experiences shape the work.",
    lead: "While photographs and finished projects show what has been created, conversations reveal how people think, what influences them and the journeys that have brought them here.",
    quote: "Sometimes, the most compelling part of a project is the story behind it.",
    paragraphs: [
      "An architect might share the thinking behind a particular design decision. A furniture designer might talk about experimenting with materials or developing a collection. A founder might reflect on building a brand, the challenges along the way or the experiences that have shaped their approach. These conversations bring another dimension to the work.",
      "At Social Edge, we approach interviews and testimonials through content strategy and storytelling. We focus on creating space for genuine perspectives, whether they come from the people building a brand or clients sharing their experiences. The aim is to bring forward the voices that give the work context, character and a more personal connection with its audience.",
    ],
  },
  {
    title: "From Conversation to Content",
    intro:
      "Every meaningful interview begins with understanding the person and the story they want to share. From developing the questions and preparing the conversation to filming, editing and delivering the final content, each stage helps bring that perspective forward.",
    steps: [
      {
        title: "Understanding the Story",
        body: "We explore the person's experiences, expertise and the message the interview or testimonial needs to communicate.",
      },
      {
        title: "Interview Themes & Questions",
        body: "We develop relevant topics and questions that guide the conversation without making it feel rehearsed.",
      },
      {
        title: "Shoot Preparation",
        body: "We discuss the setting, visual references, filming requirements and key talking points before the shoot.",
      },
      {
        title: "Interview & Testimonial Filming",
        body: "We capture the conversation on camera, allowing room for genuine, unscripted moments.",
      },
      {
        title: "Editing & Storytelling",
        body: "We select and edit the footage, bringing together the strongest moments into a clear, engaging narrative.",
      },
      {
        title: "Final Content Delivery",
        body: "We prepare the agreed interview videos, testimonials and shorter edits for their intended digital platforms.",
      },
    ],
  },
  {
    title: "What We Create",
    steps: [
      {
        title: "Founder & Designer Interviews",
        body: "Conversations exploring professional journeys, creative philosophies, experiences and the people behind the brand.",
      },
      {
        title: "Project & Design Conversations",
        body: "Interviews that bring attention to design decisions, material choices, creative processes and the stories behind projects.",
      },
      {
        title: "Client & Collaborator Testimonials",
        body: "Genuine accounts of experiences, relationships and collaborations, shared by the people who have worked with your brand.",
      },
      {
        title: "Short-Form Interview Content",
        body: "Selected moments from longer conversations edited into reels, short clips and other content for digital platforms.",
      },
    ],
  },
  {
    title: "Beyond the Conversation",
    highlight: "An interview can hold several stories within a single conversation.",
    lead: "What begins as a discussion about a professional journey might lead to insights about a project, a design philosophy, a material choice or an experience that has shaped someone's approach.",
    paragraphs: [
      "A founder interview might be developed into individual pieces about building a brand, navigating challenges or introducing a new collection. A designer conversation might offer shorter stories about a project's planning, materials or custom details. A client testimonial can bring another perspective to the experience of working with a practice or brand.",
      "At Social Edge, we connect interview production with content strategy. We look at how longer conversations can be developed into short-form videos, reels, excerpts and other content for platforms such as Instagram and LinkedIn. Each edit can focus on a different idea while remaining connected to the larger conversation.",
      "This allows brands and professionals to share their experiences and expertise through a series of meaningful stories, rather than limiting everything to a single interview video.",
    ],
  },
  { title: "Interviews & Testimonials FAQs", faqs: GUIDE_FAQS, showCount: true },
  // 06 Latest articles: keeps the shared content.
  undefined,
  {
    // Only services that exist, with their navigation labels. The shared version linked
    // to /services/influencer-marketing, /martech, /media-buying and /media-planning,
    // none of which are built, and to /locations, which is not built either.
    intro: [
      { text: "Interviews and testimonials are produced by our teams in " },
      { text: "Mumbai", href: "#offices" },
      { text: " and " },
      { text: "Dubai", href: "#offices" },
      { text: ", working with architects, interior designers and design brands across India and the UAE." },
    ],
    links: [
      { label: "Creative Shoot", href: "/services/creative-shoot" },
      { label: "Project Shoot", href: "/services/project-shoot" },
      { label: "Campaign Shoot", href: "/services/campaign-shoot" },
      { label: "Event Shoot", href: "/services/event-shoot" },
      { label: "Project Video Shoot", href: "/services/project-video-shoot" },
      { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
      { label: "Original Content & Copy", href: "/services/original-content-copy" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];

// This page's own outline marquee. The ✦ between words is ServiceGuide's own
// lucide Sparkle, so only the words are supplied here.
const INTERVIEW_MARQUEE = [
  "Founder Interviews",
  "Designer Conversations",
  "Client Testimonials",
  "Personal Branding",
  "Professional Perspectives",
  "Video Storytelling",
  "Interview Editing & Reels",
];

const INTERVIEW_GUIDE = {
  ...GUIDE,
  eyebrow: "More about interviews & testimonials",
  statement: [
    { text: "Social Edge films the conversations behind design practices and brands, from founder and designer interviews to client testimonials, then edits them into " },
    { text: "films, reels and excerpts that carry those voices further.", accent: true },
  ],
  marquee: INTERVIEW_MARQUEE,
  chapters: GUIDE.chapters.map((chapter, i) => ({ ...chapter, ...CHAPTERS[i] })),
};

export const metadata = {
  title: "Interviews & Testimonials | Social Edge",
  description: "Interviews and testimonials from Social Edge: architects, designers, founders and clients sharing their experiences, ideas and stories on camera.",
};

// Combines the reference's separate Interviews and Testimonials heroes; every section after the hero shares the Social Media Management copy
export default function InterviewsTestimonialsPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        crumb="Interviews & Testimonials"
        eyebrow="People, perspectives & stories"
        lines={["Interviews &", "Testimonials"]}
        body="From architects and designers to founders and clients, we bring their experiences, ideas and stories to the forefront through conversations on camera."
        cta="Plan an Interview"
        visual={<InterviewStories />}
      />
      <AboutStats stats={INTERVIEW_STATS} />
      <ServiceIncluded title="What's Included" items={INTERVIEW_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["Good conversations", "make great stories."]} steps={INTERVIEW_PROCESS} />
      <AboutFaq lines={["Before We", "Talk"]} faqs={INTERVIEW_FAQS} />
      <ExploreMore links={INTERVIEW_EXPLORE} />
      <ServiceGuide {...INTERVIEW_GUIDE} />
    </main>
  );
}

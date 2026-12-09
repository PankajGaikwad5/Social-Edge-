// Section copy shared by the Brand Solution service pages (from the Social Media Management reference)
import { postsBySlug } from "@/lib/blogPosts";

export const STATS = [
  { value: 350, suffix: "+", label: "Clients Served", body: "Across architecture, interiors, design and beyond." },
  { value: 7, suffix: "+", label: "Years of Experience", body: "Building brands through strategy, content and creative execution." },
  { value: 5, suffix: "M+", label: "Instagram Followers Added", body: "Growing audiences across the Instagram accounts we've managed." },
  { value: 100, suffix: "M+", label: "Total Views Clocked", body: "Across content and campaigns developed for our clients." },
];

export const INCLUDED = [
  { title: "Content strategy", body: "Monthly calendars built around launches, culture moments and what your audience actually saves." },
  { title: "Design & reels", body: "In-house design and edit team producing statics, carousels and reels at volume." },
  { title: "Community", body: "Comments, DMs and reputation handled daily, in your brand voice." },
  { title: "Reporting", body: "Plain-language monthly reports tied to reach, saves, leads and sales." },
];

export const PROCESS = [
  { title: "Get to know your work", body: "We look through your portfolio and current channels, then talk through who you want to reach and what you have coming up." },
  { title: "Agree on a plan", body: "We decide together which projects and ideas to feature, where they belong and what we'll measure." },
  { title: "Create and review", body: "We develop the copy, layouts and edits, then share them with you for review before they go live." },
  { title: "Publish and refine", body: "Once the content is live, we look at what people responded to and use that to shape the next plan." },
];

export const EXPLORE = [
  { label: "Original Content & Copywriting", href: "/services/original-content-copy" },
  { label: "Graphic Design, Iconography & Illustration", href: "/services/graphic-designing" },
  { label: "Video Editing & Animation", href: "/services/video-editing-animation" },
  { label: "Film Production, AVs & Product Photography", href: "/services/project-video-shoot" },
];

export const STEPS = [
  { title: "Review your channels", body: "We look at your portfolio, current profiles and past performance, then agree on who you want to reach." },
  { title: "Build the calendar", body: "We map out project reveals, studio stories and launches so you can see what's planned and when." },
  { title: "Create the content", body: "We write captions, design layouts and edit reels around your studio's voice and visual identity." },
  { title: "Review together", body: "We check the copy, visuals and edits, then share the content for your approval." },
  { title: "Schedule and publish", body: "We format and publish approved posts across the channels in your plan." },
  { title: "Review performance", body: "We look at what people watched, saved or responded to and use those signals to plan what comes next." },
];

const FAQS = [
  {
    q: "How much does social media management cost?",
    a: "Pricing depends on the channels you need, how often you want to post and the type of content involved. Once we understand your brief, we'll share a quote with the scope clearly set out.",
  },
  {
    q: "What's included in ongoing social media management?",
    a: "We handle content planning, captions, design, short-form editing, scheduling, publishing and performance reporting. We agree on the channels, formats and posting frequency with you upfront.",
  },
  {
    q: "How many posts will you publish each month?",
    a: "We agree on a posting schedule based on your channels, the formats you need and what's coming up in your studio. You'll be able to see what's planned in your content calendar before it goes live.",
  },
  {
    q: "How do you measure whether social media is working?",
    a: "We agree on what you want social media to help with. For a project reveal, we might look at reach, saves and video views. If the goal is enquiries, we agree upfront on what can be tracked and use the results to guide the next round of content.",
  },
  {
    q: "Do you run paid campaigns and creator collaborations as well?",
    a: "Yes. We can plan targeted ads or creator collaborations alongside your regular content when they serve a clear goal, such as introducing a collection or supporting a launch. We scope that work separately so you know what's included.",
  },
  {
    q: "What does Social Edge need from our team?",
    a: "We start with your brand guidelines, available project images or footage, and any upcoming launches or milestones. As the plan takes shape, we'll ask for the project details and approvals we need to get the content ready to publish.",
  },
];

export const CHAPTERS = [
  {
    id: "why-social-fails",
    type: "article",
    title: "The story behind the work",
    highlight: "A photograph shows the finished room. A carousel can explain why the layout changed, and a reel can show how the rooms connect.",
    lead: "Those details give people a clearer sense of how your studio thinks.",
    quote: "Show the decisions that shaped the work.",
    paragraphs: [
      "We build content around the parts of a project worth spending time with. That might be a material you tested, a detail you worked through on site or a decision that changed the way the space is used.",
    ],
  },
  {
    id: "consistency",
    type: "steps",
    title: "How we manage your social channels",
    intro: "We agree on what to share, build a plan around your studio's work and review how each round of content performs.",
    steps: STEPS,
  },
  {
    id: "how-we-manage",
    type: "timeline",
    title: "Where your work belongs",
    steps: [
      { title: "Instagram", body: "Give people a closer look at a finished project through walkthroughs, detail carousels and stories from site." },
      { title: "LinkedIn", body: "Share a founder's perspective, a decision that shaped a project or something the studio learned along the way." },
      { title: "Pinterest", body: "Help people discover your work as they gather references for rooms, materials and design ideas." },
      { title: "YouTube", body: "Give walkthroughs, interviews and project films more room to tell the full story." },
    ],
  },
  {
    id: "full-service",
    type: "article",
    title: "What we handle for you",
    highlight:
      "We handle content planning, captions, design, short-form editing, publishing and performance reporting for the channels in your plan.",
    lead: "We agree on the formats and posting frequency before work begins.",
    paragraphs: [
      "If you need a project shoot, paid advertising or creator collaborations, we can scope those around the brief. If you'd like help with comments and DMs, tell us what you need so we can confirm coverage upfront.",
    ],
  },
  { id: "faq", type: "faq", title: "Social Media & Strategy FAQs", faqs: FAQS },
  {
    id: "latest",
    type: "articles",
    title: "Latest on Brand Solutions",
    articles: postsBySlug([
      "why-design-business-needs-digital-strategy",
      "managing-social-media-design-studio",
      "social-media-mistakes-design-studios",
    ]),
  },
  {
    id: "related",
    type: "related",
    title: "Related services",
    // Links repointed 2026-12-09: the previous four services (influencer-marketing,
    // martech, media-buying, media-planning) and /locations were never built and 404ed.
    // These are real routes with their SERVICE_GROUPS labels. Jaipur dropped: two offices.
    intro: [
      { text: "Best Social Media Management in India is delivered by our local teams: see our " },
      { text: "digital marketing agency in Mumbai", href: "#offices" },
      { text: " and " },
      { text: "digital marketing agency in Dubai", href: "#offices" },
      { text: "." },
    ],
    links: [
      { label: "Original Content & Copy", href: "/services/original-content-copy" },
      { label: "Graphic Designing", href: "/services/graphic-designing" },
      { label: "Social Media Management", href: "/services/social-media-management" },
      { label: "Campaign Planning", href: "/services/campaign-planning" },
      { label: "Marketing Automation", href: "/services/marketing-automation" },
      { label: "Performance Marketing", href: "/services/performance-marketing" },
      { label: "New Brand Launch & Rebranding", href: "/services/brand-launch-rebranding" },
    ],
    locations: [
      { label: "Mumbai", href: "#offices" },
      { label: "Dubai", href: "#offices" },
    ],
  },
];


export const GUIDE = {
  eyebrow: "More about social media management in India",
  tag: "Brand & Creative",
  statement: [
    { text: "Social Edge is a full-service social media management team helping brands turn followers into customers through consistent strategy, scroll-stopping " },
    { text: "content and daily account handling.", accent: true },
  ],
  marquee: STEPS.map((s) => s.title),
  chapters: CHAPTERS,
};

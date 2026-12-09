import AboutFaq from "@/components/AboutFaq";
import AboutStats from "@/components/AboutStats";
import ExploreMore from "@/components/ExploreMore";
import ServiceGuide from "@/components/ServiceGuide";
import ServiceIncluded from "@/components/ServiceIncluded";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceSplitHero from "@/components/ServiceSplitHero";
import VideoTimeline from "@/components/VideoTimeline";
import { EXPLORE, GUIDE, STATS } from "@/lib/brandServiceContent";

// Video Editing & Animation's own "How we work" steps, passed to the shared ServiceProcess.
const VIDEO_PROCESS = [
  {
    title: "Review the material",
    body: "We look through your footage, images and references, then agree on what the video needs to show and where it will appear.",
  },
  {
    title: "Shape the story",
    body: "We decide how to open, which moments to hold on and where text or motion can help explain a detail.",
  },
  {
    title: "Edit and review",
    body: "We share a first cut so you can review the pace, the details shown and how the video feels before we finish it.",
  },
  {
    title: "Finish and export",
    body: "We apply the agreed changes and deliver the approved edit in the sizes and versions set out in the brief.",
  },
];

// Video Editing & Animation's own "What's included" cards, passed to the shared ServiceIncluded.
const VIDEO_INCLUDED = [
  {
    title: "Video editing",
    body: "Edits for project walkthroughs, founder interviews, event recaps and collection reveals.",
  },
  {
    title: "Motion graphics",
    body: "Animated titles, product names and callouts that help viewers follow the story or notice a detail.",
  },
  {
    title: "Colour, sound & subtitles",
    body: "Colour adjustments, audio cleanup and subtitles to suit the footage and the agreed format.",
  },
  {
    title: "Social cutdowns",
    body: "Shorter edits and platform-specific crops of the main video, agreed as part of the brief.",
  },
];

// Video Editing & Animation's own mid-page FAQ block, passed to the shared AboutFaq.
const VIDEO_FAQS = [
  {
    q: "Can you edit footage we've already shot?",
    a: "Yes. Share your raw footage, project images or renders, along with what you'd like to make. We'll review the material and suggest what it can support, whether that's a project walkthrough, an interview edit or a short collection teaser.",
  },
  {
    q: "What kind of animation can you add to a video?",
    a: "We can scope animated titles, material labels and on-screen callouts around what the viewer needs to see. If you need architectural walkthrough animation or 3D product animation, include that in your brief so we can confirm the scope.",
  },
  {
    q: "Can you make a full edit and shorter versions for social?",
    a: "Yes. We can plan a main edit alongside shorter cuts for Reels, Stories or other placements. We agree on the lengths and aspect ratios upfront so each version makes sense on its own.",
  },
  {
    q: "How do you price an editing or animation project?",
    a: "The quote depends on the amount of footage, the number and length of the finished videos, and the animation involved. Send us a link to your material, any references and your deadline so we can confirm the scope.",
  },
];

export const metadata = {
  title: "Video Editing & Animation | Social Edge",
  description: "Video editing and animation in India from Social Edge: edits that hold attention and motion that makes a point.",
};

// Every section after the hero shares the Social Media Management copy
export default function VideoEditingAnimationPage() {
  return (
    <main className="flex-1">
      <ServiceSplitHero
        eyebrow="Video editing & animation in India"
        lines={["Video Editing", "& Animation"]}
        body="Edits that hold attention and motion that makes a point."
        visual={<VideoTimeline />}
      />
      <AboutStats stats={STATS} />
      <ServiceIncluded title="What's included" items={VIDEO_INCLUDED} />
      <ServiceProcess eyebrow="How we work" lines={["From raw footage", "to final cut."]} steps={VIDEO_PROCESS} />
      <AboutFaq faqs={VIDEO_FAQS} />
      <ExploreMore links={EXPLORE} />
      <ServiceGuide {...GUIDE} />
    </main>
  );
}

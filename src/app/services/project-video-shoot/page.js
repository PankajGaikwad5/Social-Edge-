import SelectedWork from "@/components/SelectedWork";
import ServiceCases from "@/components/ServiceCases";
import ServiceHero from "@/components/ServiceHero";
import ServiceNext from "@/components/ServiceNext";
import { PROOF_CASES, SELECTED_FILMS } from "@/lib/sampleWork";

const HREF = "/services/project-video-shoot";

export const metadata = {
  title: "Project Video Shoot | Social Edge",
  description: "Project video shoots by Social Edge: concept, production and edit for brand films and launches.",
};

export default function ProjectVideoShootPage() {
  return (
    <main className="flex-1">
      <ServiceHero
        href={HREF}
        title="Project Video Shoot"
        eyebrow="Services"
        lines={["Project Video", "Shoot"]}
        tags={["Project walkthroughs", "Designer interviews", "Social reels"]}
        blurb="We film architecture and interiors projects, from how the rooms connect to the details that give each space its character. We shape the story with you, then film and edit it for the way you want to share it."
        cta="Plan a project shoot"
      />
      <SelectedWork href={HREF} title="Selected work" items={SELECTED_FILMS} />
      <ServiceCases title="Proof, in three" cases={PROOF_CASES} />
      <ServiceNext current={HREF} />
    </main>
  );
}

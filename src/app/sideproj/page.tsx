import { SectionPage } from "@/components/sections/SectionPage";
import { sectionById } from "@/lib/sections-config";

export default function SideProjPage() {
  return <SectionPage config={sectionById.sideproj} />;
}

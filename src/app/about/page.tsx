import { SectionPage } from "@/components/sections/SectionPage";
import { sectionById } from "@/lib/sections-config";

export default function AboutPage() {
  return <SectionPage config={sectionById.about} />;
}

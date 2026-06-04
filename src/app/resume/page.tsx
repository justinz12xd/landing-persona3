import { SectionPage } from "@/components/sections/SectionPage";
import { sectionById } from "@/lib/sections-config";

export default function ResumePage() {
  return <SectionPage config={sectionById.resume} />;
}

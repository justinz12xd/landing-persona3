import { SectionPage } from "@/components/sections/SectionPage";
import { sectionById } from "@/lib/sections-config";

export default function SocialsPage() {
  return <SectionPage config={sectionById.socials} />;
}

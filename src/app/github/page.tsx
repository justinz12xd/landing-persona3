import { SectionPage } from "@/components/sections/SectionPage";
import { sectionById } from "@/lib/sections-config";

export default function GithubPage() {
  return <SectionPage config={sectionById.github} />;
}

import { AlumniHero } from "@/components/sections/AlumniHero";
import { TeamSection, type Student } from "@/components/students/TeamSection";
import {
  get_alumni,
  get_term,
  DEFAULT_PHOTO,
} from "@constants/headshot-constants";

function buildAlumni(): Student[] {
  return get_alumni(get_term()).map(({ person, title }, i) => ({
    // Index keeps ids unique when two people share a name
    id: `${person.name.toLowerCase().replace(/\s+/g, "-")}-${i}`,
    name: person.name,
    role: title,
    headshotSrc: person.img || DEFAULT_PHOTO,
  }));
}

const ALUMNI = buildAlumni();

export default function AlumniPage() {
  return (
    <main className="bg-primary-light mb-12">
      <AlumniHero />
      <TeamSection
        teamName="Previous Blueprint Members"
        students={ALUMNI}
        headingLineHeight={1}
      />
    </main>
  );
}

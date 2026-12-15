import ContactSection from "@/components/sections/ContactSection";
import { OurSupporters } from "@/components/sections/OurSupporters";
import {
  PartnerHighlights,
  PartnerName,
  type PartnerHighlight,
} from "@/components/sections/PartnerHighlights";
import { PartnershipsHero } from "@/components/sections/PartnershipsHero";
import { partnershipsEmail } from "@/lib/site-links";

// TODO: add an `image` to each event.
const EVENTS: PartnerHighlight[] = [
  {
    title: "Impact-a-thon [July 2026]",
    description: (
      <>
        <PartnerName>Accenture</PartnerName> and <PartnerName>Ramp</PartnerName>{" "}
        helped us to run our Impact-a-thon, a hackathon where teams rolled out
        full-fledged software pitches to support KW Habilitation.
      </>
    ),
  },
  {
    title: "Blueprint Nights [July 2026]",
    description: (
      <>
        <PartnerName>Ramp</PartnerName>, <PartnerName>Verkada</PartnerName>, and{" "}
        <PartnerName>MEF</PartnerName> helped us bring back Blueprint Nights, a
        series of evenings where designers, PMs, and developers, both inside and
        outside Blueprint, celebrate their craft.
      </>
    ),
  },
  {
    title: "Build for Safety [Sept 2026]",
    description: (
      <>
        In partnership with <PartnerName>Verkada</PartnerName>, we ran an
        evening hackathon featuring a challenge at the intersection of
        technology, privacy, and campus safety.
      </>
    ),
  },
];

// TODO: placeholder copy. Replace titles, descriptions and images before launch.
const PROJECTS: PartnerHighlight[] = [1, 2, 3].map((n) => ({
  title: `Project team ${n} [Term Year]`,
  description: (
    <>
      <PartnerName>[Partner name]</PartnerName> supported this team by [what the
      partner provided], helping them [outcome for the nonprofit].
    </>
  ),
}));

export default function PartnershipsPage() {
  return (
    <main>
      <PartnershipsHero />
      <OurSupporters />
      <PartnerHighlights
        id="event-highlights"
        title="event highlights"
        intro="Our partners have allowed us to host some amazing events on campus. Some of our highlights include:"
        items={EVENTS}
      />
      <PartnerHighlights
        id="project-impact"
        title="project impact"
        intro="Our partners also help our project teams build software for nonprofits. Here's the difference their support has made:"
        items={PROJECTS}
      />
      <ContactSection
        id="get-in-touch"
        email={partnershipsEmail}
        organizationLabel="Company Name"
        organizationPlaceholder="Company Name"
        messagePlaceholder="Send us a message!"
        intro={
          <>
            If you&apos;re interested in supporting our work and connecting with
            the Waterloo community, reach out using the form below or email us
            at{" "}
            <a href={`mailto:${partnershipsEmail}`} className="underline">
              {partnershipsEmail}
            </a>
            .
          </>
        }
      />
    </main>
  );
}

import type { CSSProperties } from "react";

import OptimizedImage from "@/components/common/OptimizedImage";

type Supporter = {
  name: string;
  /** Use a full-colour file: it shows in grayscale until hovered. Falls back to the name as text. */
  logo?: { src: string; width: number; height: number };
  /** Hover colour for the text fallback. */
  brandColor?: string;
};

const SUPPORTERS: Supporter[] = [
  {
    name: "Ramp",
    logo: { src: "/about/ramp.png", width: 435, height: 116 },
  },
  // TODO: add logo files for the supporters without a `logo`.
  { name: "Ambrook" },
  { name: "Sequence Financial Specialists" },
  {
    name: "Roblox",
    logo: { src: "/about/roblox-logo.png", width: 3840, height: 796 },
  },
  { name: "Konrad" },
  { name: "Stripe", brandColor: "#635BFF" },
  { name: "Mintlify", brandColor: "#0D9373" },
  { name: "Clearco" },
  { name: "Accenture", brandColor: "#A100FF" },
  {
    name: "Verkada",
    logo: { src: "/about/verkada.png", width: 478, height: 143 },
  },
];

function SupporterLogo({ name, logo, brandColor }: Supporter) {
  if (!logo) {
    return (
      <span
        style={
          { "--brand": brandColor ?? "var(--primary-dark)" } as CSSProperties
        }
        className="text-md text-[color:var(--primary-dark)] transition-colors duration-200 hover:text-[color:var(--brand)]"
      >
        {name}
      </span>
    );
  }

  return (
    <OptimizedImage
      {...logo}
      alt={name}
      className="h-auto w-full max-w-[150px] grayscale transition-[filter] duration-200 hover:grayscale-0"
    />
  );
}

export function OurSupporters() {
  return (
    <section
      id="our-supporters"
      aria-labelledby="our-supporters-heading"
      className="bg-[var(--primary-light)] px-8 pb-8 pt-24"
    >
      <h2
        id="our-supporters-heading"
        className="pb-8 text-xxl lowercase text-[var(--bp-blue)] md:pb-16"
      >
        our supporters
      </h2>

      <div className="flex flex-col gap-6 pb-12 text-lg text-[var(--primary-dark)] md:w-9/12 md:pb-16">
        <p>
          Our partners help us bridge infrastructure costs and foster an
          impact-driven tech community at the University of Waterloo.
        </p>
        <p>
          Sponsors also have the option to co-host events with us at Waterloo,
          furthering our mission, growing brand awareness, and connecting with a
          group of talented individuals.
        </p>
      </div>

      <ul className="grid grid-cols-2 items-center gap-x-8 gap-y-12 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7">
        {SUPPORTERS.map((supporter) => (
          <li key={supporter.name} className="min-w-0">
            <SupporterLogo {...supporter} />
          </li>
        ))}
      </ul>
    </section>
  );
}

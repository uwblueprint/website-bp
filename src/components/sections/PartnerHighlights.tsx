import type { ReactNode } from "react";

import OptimizedImage from "@/components/common/OptimizedImage";
import { FadeUp } from "@/components/ui/FadeUp";

export type PartnerHighlight = {
  title: string;
  description: ReactNode;
  /** Shows a grey placeholder until an image is provided. */
  image?: { src: string; alt: string };
};

type PartnerHighlightsProps = {
  id: string;
  title: string;
  intro: string;
  items: PartnerHighlight[];
};

/** Heading, intro and three-column image cards; used for events and projects. */
export function PartnerHighlights({
  id,
  title,
  intro,
  items,
}: PartnerHighlightsProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-[var(--primary-light)] px-8 py-24"
    >
      <h2
        id={`${id}-heading`}
        className="pb-8 text-xxl lowercase text-[var(--bp-blue)] md:pb-16"
      >
        {title}
      </h2>

      <p className="pb-12 text-lg text-[var(--primary-dark)] md:w-9/12 md:pb-16">
        {intro}
      </p>

      <div className="grid grid-cols-1 gap-x-8 gap-y-12 min-[800px]:grid-cols-3 xl:gap-x-14">
        {items.map((item, i) => (
          <FadeUp key={item.title} index={i} inView className="min-w-0">
            <h3 className="pb-4 text-md text-[var(--primary-dark)]">
              {item.title}
            </h3>
            <div className="relative aspect-[13/6] w-full overflow-hidden bg-[#D9D9D9]">
              {item.image && (
                <OptimizedImage
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 800px) 33vw, 100vw"
                  className="object-cover"
                />
              )}
            </div>
            <p className="pt-4 text-md text-[var(--secondary-dark)]">
              {item.description}
            </p>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/** Partner name emphasised inside a highlight description. */
export function PartnerName({ children }: { children: ReactNode }) {
  return <span className="text-[color:var(--bp-blue)]">{children}</span>;
}

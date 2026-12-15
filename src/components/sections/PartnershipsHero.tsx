"use client";

import { Fragment } from "react";

import UnderlineToBackground from "@/components/fancy/text/underline-to-background";
import { scrollToElement } from "@/lib/utils";

const SECTION_LINKS = [
  { id: "our-supporters", label: "our supporters", separator: ", " },
  { id: "event-highlights", label: "event highlights", separator: ", " },
  { id: "project-impact", label: "project impact", separator: ", and " },
  { id: "get-in-touch", label: "get in touch", separator: "" },
];

export function PartnershipsHero() {
  return (
    <section
      aria-label="Partnerships hero"
      className="flex min-h-dvh flex-col justify-end overflow-hidden bg-[var(--bp-blue)]"
    >
      <div className="flex w-full flex-col gap-4 px-8 pb-8 md:gap-16">
        {/* Looser leading on mobile, where the heading wraps onto two lines. */}
        <h1 className="text-xxl lowercase leading-none text-[var(--primary-light)] md:leading-[0.8]">
          partner with us
        </h1>

        <div className="flex flex-col gap-1.5 text-lg">
          <p className="text-[var(--primary-light)]">
            Our work is only possible with the help of our amazing partners. You
            could be one of them.
          </p>
          <p className="text-[var(--secondary-light)]">
            {SECTION_LINKS.map(({ id, label, separator }) => (
              <Fragment key={id}>
                <UnderlineToBackground
                  as="a"
                  href={`#${id}`}
                  onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                    e.preventDefault();
                    scrollToElement(id);
                  }}
                  targetTextColor="var(--bp-blue)"
                  className="text-[var(--secondary-light)]"
                >
                  {label}
                </UnderlineToBackground>
                {separator}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

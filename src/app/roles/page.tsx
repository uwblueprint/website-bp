import type { Metadata } from "next";

import { RolesHero } from "@/components/sections/RolesHero";
import {
  RolesSection,
  type RoleItem,
} from "@/components/sections/RolesSection";

export const metadata: Metadata = {
  title: "Roles | UW Blueprint",
  description: "Learn more about how we work as a team at Blueprint.",
};

const CRAFT: RoleItem[] = [
  {
    title: "President",
    description:
      "You’ll lead Blueprint and serve as its chief representative, with ultimate responsibility for the success of every part of the organization. Leading the executive team, you’ll set Blueprint’s direction and uphold its mission and values.",
    responsibilities: [
      "Drive Blueprint’s vision and set goals for the organization.",
      "Manage the day-to-day operations of the executive team.",
      "Represent Blueprint to nonprofits, sponsors, the university, and other Blueprint chapters.",
      "Lead new ideas and initiatives from planning to execution.",
      "Make final decisions on issues that affect the whole organization.",
    ],
    keyTraits: [
      "Deep understanding of Blueprint and where it could go next.",
      "Confident, professional communicator in public settings.",
      "Experienced in leading cross-functional teams.",
    ],
  },
  {
    title: "VP Engineering",
    description:
      "You’ll own the technical success of Blueprint’s current and future projects. Leading all Technical Leads across the organization, you’ll set the direction for how we design, build, and maintain software.",
    responsibilities: [
      "Hold regular 1:1s with Technical Leads to advise on technical decisions and project challenges.",
      "Conduct architecture design reviews and set code standards.",
      "Build Blueprint’s engineering community.",
      "Provide engineering input on the technical feasibility of new projects.",
      "Improve how teams across Blueprint plan, review, and release code.",
    ],
    keyTraits: [
      "Experienced in leading technical projects and making architecture decisions.",
      "Invested in mentoring other engineers and helping them grow.",
      "Able to explain technical tradeoffs clearly.",
    ],
  },
  {
    title: "VP Product",
    description:
      "You’ll own everything product at Blueprint, ensuring each project meets a high bar for quality and impact. Leading all Product Managers across the organization, you’ll set the standard for how our teams scope, prioritize, and deliver their work.",
    responsibilities: [
      "Hold regular 1:1s with Product Managers to advise on product decisions and project challenges.",
      "Define Blueprint’s product management templates and processes.",
      "Provide product input on the scope and user needs of new projects.",
      "Build Blueprint’s product community.",
      "Track progress across projects and step in when scope or timelines slip.",
    ],
    keyTraits: [
      "Experienced in managing products end to end.",
      "Invested in mentoring other product managers and helping them grow.",
      "Strong product judgment.",
    ],
  },
  {
    title: "VP Design",
    description:
      "You’ll own design at Blueprint, ensuring each project is thoughtful, consistent, and easy to use. Leading all Product Designers and DesignOps across the organization, you’ll set the direction for our design standards and processes.",
    responsibilities: [
      "Hold regular 1:1s with Product Designers and DesignOps to advise on design decisions and project challenges.",
      "Run weekly design meetings with project share-outs and critiques.",
      "Build Blueprint’s design community.",
      "Provide design input on the scope of new projects.",
      "Improve design workflows, developer handoff, and shared Figma assets.",
    ],
    keyTraits: [
      "Strong foundation in product design and a high standard for craft.",
      "Skilled at giving specific, constructive feedback.",
      "Invested in mentoring other designers and helping them grow.",
    ],
    link: {
      href: "https://medium.com/uw-blueprint/member-spotlight-vp-design-carmen-lee-a146ec8ae0fd",
      label: "Member Spotlight — VP Design",
    },
  },
  {
    title: "VP Scoping",
    description:
      "You’ll own Blueprint’s search for nonprofit partners that align with our mission and values. From the first conversation to project kickoff, you’ll define what each nonprofit needs and the scope of a potential project.",
    responsibilities: [
      "Manage relationships with nonprofits throughout the scoping process.",
      "Lead intro calls to learn about each nonprofit and its goals.",
      "Run scoping pods with project team members to evaluate each project’s fit and feasibility.",
      "Consult with nonprofits to assess their technology needs, IT capabilities, and potential challenges.",
      "Write a statement of work for each project.",
    ],
    keyTraits: [
      "Strong interest in early-stage product ideation and defining problems before solutions.",
      "Clear, confident communicator who handles ambiguity and builds trust with nonprofits.",
      "Highly organized and proactive, with the ability to manage several relationships at once.",
    ],
    link: {
      href: "https://uwblueprint.medium.com/member-spotlight-vp-scoping-rona-he-8dfe4a7b7222",
      label: "Member Spotlight — VP Scoping",
    },
  },
];

const COMMUNITY: RoleItem[] = [
  {
    title: "VP Events",
    description:
      "You’ll own Blueprint’s events, from small workshops to our largest gatherings. Leading the Events Directors, you’ll set the direction for what we host, who it’s for, and how our events shape the way people see Blueprint.",
    responsibilities: [
      "Set the vision and goals for our events.",
      "Plan the event calendar with the Events Directors.",
      "Set the standard for how our events are planned and run.",
      "Mentor Events Directors and give feedback on their plans.",
      "Review turnout and feedback to decide which events to repeat, change, or drop.",
    ],
    keyTraits: [
      "Experienced in planning events of different sizes.",
      "Highly organized and adaptable.",
      "Strong sense of what makes an event worth attending.",
    ],
  },
  {
    title: "Events Director",
    description:
      "You’ll plan and run the events that shape how Blueprint is seen, both on campus and across the wider community. Leading each event from start to finish, you’ll decide on its concept, format, and program.",
    responsibilities: [
      "Pitch event ideas and develop them into full plans.",
      "Manage each event’s venue, schedule, and logistics.",
      "Coordinate speakers, vendors, and volunteers.",
      "Gather feedback after each event and use it to improve the next one.",
    ],
    keyTraits: [
      "Creative, with ideas for events people want to attend.",
      "Organized and dependable, with the ability to manage several events at once.",
      "Quick to solve problems on the day of an event.",
    ],
  },
  {
    title: "VP Partnerships",
    description:
      "You’ll own Blueprint’s relationships with sponsors, companies, and community organizations that support our work. Leading the Partnerships Directors, you’ll set the direction for who we approach and what we offer.",
    responsibilities: [
      "Create Blueprint’s sponsorship package, including sponsor tiers and benefits.",
      "Coordinate outreach with the Partnerships Directors.",
      "Lead negotiations with major sponsors and partners.",
      "Ensure we deliver on our commitments to each partner.",
    ],
    keyTraits: [
      "Experienced in sponsorships, sales, or fundraising.",
      "Confident negotiator and persuasive communicator.",
      "Skilled at building long-term relationships.",
    ],
  },
  {
    title: "Partnerships Director",
    description:
      "You’ll connect Blueprint with the companies, sponsors, and community partners that create opportunities for our members and expand our impact. The partnerships you build will help fund our work and support the nonprofits we build for.",
    responsibilities: [
      "Identify and reach out to potential sponsors and partners that align with Blueprint’s mission.",
      "Secure sponsorships, resources, and in-kind support for events, initiatives, and operations.",
      "Maintain long-term relationships with industry professionals, companies, other clubs, and community organizations.",
      "Develop proposals and pitches that clearly communicate Blueprint’s value.",
      "Manage partner communications, follow-ups, and deliverables.",
    ],
    keyTraits: [
      "Outgoing, resourceful, and comfortable reaching out to new people.",
      "Persuasive communicator, both in writing and in conversation.",
      "Skilled at finding opportunities that benefit everyone involved.",
    ],
  },
  {
    title: "VP Culture",
    description:
      "You’ll own Blueprint’s culture and member experience, from someone’s first week to their last term. Leading the Culture Directors, you’ll set the direction for a community that members want to come back to term after term.",
    responsibilities: [
      "Plan the calendar of socials, retreats, and demo nights.",
      "Create opportunities for people on different projects and in different roles to get to know each other.",
      "Decide which traditions to start, keep, or change.",
      "Encourage members to share ideas, learn from each other, and collaborate outside of their teams.",
    ],
    keyTraits: [
      "Natural at bringing people together.",
      "Strong opinions about what makes a community special.",
      "Creative and eager to experiment, with an eye for what people love.",
    ],
  },
  {
    title: "Culture Director",
    description:
      "You’ll make members feel connected, included, and excited to be part of Blueprint. From term retreats to spontaneous bubble tea runs, you’ll create experiences that bring people together across teams and projects.",
    responsibilities: [
      "Plan and run socials, celebrations, cross-team mixers, and late-night coworking sessions.",
      "Take ownership of culture initiatives, from brainstorming to execution.",
      "Build and maintain the traditions and shared experiences that make Blueprint distinct.",
      "Stay connected with members and bring fresh ideas for improving their experience.",
    ],
    keyTraits: [
      "Outgoing and comfortable starting conversations with new people.",
      "Creative, proactive, and quick to turn ideas into plans.",
      "Thoughtful and welcoming.",
    ],
  },
  {
    title: "VP Talent",
    description:
      "You’ll own recruitment at Blueprint, from the first application to the final offer. Managing each recruitment cycle, you’ll set the direction for where we recruit, how we interview, and what we look for in new members.",
    responsibilities: [
      "Make recruitment fair and consistent across every role.",
      "Create the recruitment timeline and keep everyone on schedule.",
      "Refresh the application and interview questions for each role.",
      "Coordinate interview scheduling and serve as the main point of contact for candidates.",
      "Send interview invitations, offers, and rejections.",
    ],
    keyTraits: [
      "Friendly, professional, and easy to talk to.",
      "Organized, proactive, and collaborative.",
      "Comfortable managing many candidates and deadlines at once.",
    ],
  },
  {
    title: "VP Finance",
    description:
      "You’ll own Blueprint’s finances and make sure our teams have the funding to do their work. Managing our overall budget, you’ll set the direction for how we plan, track, and spend our money.",
    responsibilities: [
      "Set Blueprint’s budget and allocate funds across teams.",
      "Track spending against the budget and report on Blueprint’s financial position.",
      "Oversee reimbursements and event funding.",
      "Manage incoming sponsorship funds.",
      "Build and improve the process for requesting funds.",
    ],
    keyTraits: [
      "Organized and detail-oriented.",
      "Careful and trustworthy in handling funds.",
      "Analytical, with sound financial judgment.",
    ],
  },
];

const BRAND: RoleItem[] = [
  {
    title: "VP Growth",
    description:
      "You’ll own Blueprint’s growth, getting more people to know and care about what we build. Leading the Growth Directors, Photographers, and Videographers, you’ll set the direction for how we tell our story and where we show up.",
    responsibilities: [
      "Choose which growth experiments to run and which channels to focus on.",
      "Decide which projects, people, events, and wins we feature.",
      "Find new audiences and communities, both on campus and beyond Waterloo.",
      "Grow our channels and turn followers into applicants, partners, and supporters.",
      "Track results and invest more in what works.",
    ],
    keyTraits: [
      "Equal parts creative and analytical.",
      "Curious about why some ideas spread while others don’t.",
      "Full of ideas for how more people could discover Blueprint.",
    ],
  },
  {
    title: "Growth Director",
    description:
      "You’ll tell Blueprint’s story and grow our presence on campus and beyond. Through content and campaigns, you’ll turn our projects, people, and events into stories people want to follow and share.",
    responsibilities: [
      "Plan, write, and manage content and content calendars across social media, newsletters, and other marketing channels.",
      "Run campaigns for events, recruitment, and project launches, using content from Photographers and Videographers.",
      "Maintain Blueprint’s brand voice and keep our messaging consistent.",
      "Run growth experiments and campus activations to reach people who haven’t discovered Blueprint yet.",
      "Track content and campaign performance and use it to improve our growth strategy.",
    ],
    keyTraits: [
      "Natural storyteller who notices what makes a campaign effective.",
      "Skilled at adapting content to different platforms and audiences.",
      "Curious and willing to experiment with new ideas.",
    ],
  },
  {
    title: "Photographer",
    description:
      "You’ll capture the events, people, and moments that make up Blueprint. Your photos will document our community and show others what being part of Blueprint is like.",
    responsibilities: [
      "Cover events, socials, workshops, recruitment, and other community experiences.",
      "Capture candid moments, portraits, group shots, and event highlights that reflect Blueprint’s personality.",
      "Edit and deliver high-quality photos for our website, social media, marketing materials, and internal channels.",
      "Take photos for Growth campaigns and Graphic Design projects.",
    ],
    keyTraits: [
      "Passionate about telling stories through photos.",
      "Sharp eye for moments other people might miss.",
      "Confident with a camera and editing software.",
    ],
  },
  {
    title: "Videographer",
    description:
      "You’ll tell the stories behind Blueprint through video, capturing the energy of our events and the impact of our projects. Your videos will help people understand who we are and encourage them to get involved.",
    responsibilities: [
      "Plan and film shoots for events, socials, workshops, projects, and behind-the-scenes moments.",
      "Edit event recaps, member spotlights, and recruitment videos.",
      "Develop creative concepts, from short-form reels and interviews to longer story-driven features.",
      "Produce videos for Growth campaigns.",
      "Experiment with filming styles, editing techniques, and storytelling formats.",
    ],
    keyTraits: [
      "Passionate about turning raw footage into compelling stories.",
      "Strong eye for composition and pacing.",
      "Creative and detail-oriented.",
    ],
  },
  {
    title: "VP Graphic Design",
    description:
      "You’ll own Blueprint’s visual identity across everything we publish, including social media, posters, and merch. Leading the Graphic Designers, you’ll set the direction for our visual style and design standards.",
    responsibilities: [
      "Define and maintain Blueprint’s brand guidelines, templates, and shared assets.",
      "Prioritize design requests across the organization with the Graphic Designers.",
      "Mentor Graphic Designers and give feedback that raises the quality of their work.",
      "Plan the visuals for campaigns, events, and launches.",
      "Lead the design of Blueprint’s largest visual projects.",
    ],
    keyTraits: [
      "Strong portfolio across print and digital design.",
      "Skilled at giving clear, specific feedback on other people’s work.",
      "Able to balance creative ideas with deadlines.",
    ],
  },
  {
    title: "Graphic Designer",
    description:
      "You’ll create the visuals that build and support Blueprint’s brand. From social media graphics to merch, you’ll take each design from early concept to final file.",
    responsibilities: [
      "Create campaign visuals for each of our social media platforms.",
      "Design banners, slides, website visuals, and other brand materials.",
      "Design promotional materials, event visuals, and merch.",
      "Produce graphics and illustrations using Figma and other design tools.",
      "Apply and expand Blueprint’s brand guidelines.",
    ],
    keyTraits: [
      "Passionate about great design, with an instinct to fix anything that looks off.",
      "Eager to keep designs fresh and exciting.",
      "Comfortable designing for both print and digital.",
    ],
  },
];

const SYSTEMS: RoleItem[] = [
  {
    title: "VP Systems",
    description:
      "You’ll own the systems that keep Blueprint running, including our internal tools and the processes our teams share. Leading the Builders in Residence, you’ll set the direction for what we build and how we improve the way we work.",
    responsibilities: [
      "Identify opportunities to build new tools and automate repetitive work.",
      "Scope and prioritize projects with the Builders in Residence, and give feedback on what they build.",
      "Streamline workflows that span multiple teams, including shared requests, inboxes, and approvals.",
      "Create lightweight processes that give teams clarity without unnecessary overhead.",
      "Document how recurring work gets done and who is responsible for it.",
    ],
    keyTraits: [
      "Highly organized, proactive, and quick to notice how things could work more smoothly.",
      "Skilled at bringing structure to ambiguous problems.",
      "Curious about new tools and how they could improve the way teams work.",
    ],
  },
  {
    title: "Builder in Residence",
    description:
      "You’ll design, build, and ship internal tools that replace manual work and save our teams time. Through AI-assisted development, you’ll move quickly from a scoped problem to a working solution.",
    responsibilities: [
      "Interview the people who will use each tool to understand what they need.",
      "Build automations and integrations that connect the tools our teams already use.",
      "Test what you build with the people who use it and improve it based on their feedback.",
      "Document and maintain the tools you launch.",
    ],
    keyTraits: [
      "Passionate about building end-to-end.",
      "Focused on shipping a useful first version and improving it over time.",
      "Fluent in using AI tools to build software.",
    ],
  },
];

const PROJECT_TEAMS: RoleItem[] = [
  {
    title: "Technical Lead",
    description:
      "You’ll co-lead a project team with a Product Manager and own the technical direction of the software you build for a nonprofit. From the first idea to launch, you’ll make sure the product is reliable and easy to maintain.",
    responsibilities: [
      "Define technical requirements, design the software architecture, and make key technical decisions.",
      "Uphold code quality through code reviews and shared best practices.",
      "Write and maintain technical documentation for your project.",
      "Provide leadership, mentorship, and technical guidance to Developers.",
      "Plan and break down technical work with Developers.",
      "Lead client meetings and bi-weekly demos with the nonprofit.",
    ],
    keyTraits: [
      "Experienced in building full-stack applications.",
      "Invested in helping other developers improve.",
      "Comfortable spending more time guiding than coding.",
    ],
    link: {
      href: "https://medium.com/uw-blueprint/member-spotlight-project-lead-anne-chung-1ca9f22c9db3",
      label: "Member Spotlight — Project Lead",
    },
  },
  {
    title: "Product Manager",
    description:
      "You’ll co-lead a project team with a Technical Lead and own the product direction of the software you build for a nonprofit. From the first idea to launch, you’ll keep the product focused on what the nonprofit and its users need.",
    responsibilities: [
      "Own feature definition and decide what gets built.",
      "Scope features with Product Designers and give feedback on flows and prototypes.",
      "Answer product questions and evaluate tradeoffs.",
      "Lead client meetings and bi-weekly demos with the nonprofit.",
      "Set clear expectations with the nonprofit on scope and priorities.",
    ],
    keyTraits: [
      "Clear communicator with both technical and non-technical people.",
      "Confident making decisions based on user needs.",
      "Skilled at prioritizing features when time is limited.",
    ],
    link: {
      href: "https://uwblueprint.medium.com/member-spotlight-sophia-zhu-pm-omhs-a-deep-dive-into-managing-tradeoffs-c56a14840ef3",
      label: "Member Spotlight — Product Manager",
    },
  },
  {
    title: "Product Designer",
    description:
      "You’ll deliver thoughtful, high-quality UI/UX design for our nonprofit projects. Focusing on the people who will use each product, you’ll design experiences that are clear, accessible, and easy to use.",
    responsibilities: [
      "Research user needs and turn them into design decisions.",
      "Present designs to your project team and nonprofit partner, and refine them based on feedback.",
      "Take ownership of design work, from user stories and wireframes to prototypes and visual assets.",
      "Look past personal bias to design for a broad range of audiences.",
      "Prepare final designs for developer handoff.",
    ],
    keyTraits: [
      "Curious, empathetic, and comfortable adapting to feedback.",
      "Dedicated to design craft while valuing collaboration and shipping meaningful work over perfection.",
      "Strong portfolio or examples of past design work.",
    ],
    link: {
      href: "https://medium.com/uw-blueprint/member-spotlight-product-designer-amanda-du-34b816808d88",
      label: "Member Spotlight — Product Designer",
    },
  },
  {
    title: "Developer",
    description:
      "You’ll own features in the software we build for nonprofits, from implementation to release. With each feature, you’ll turn designs and requirements into a product that people rely on.",
    responsibilities: [
      "Write, test, and maintain code that meets your team’s best practices and technical standards.",
      "Take part in code reviews, both giving and receiving feedback.",
      "Communicate progress, blockers, and questions proactively.",
      "Continuously develop your technical skills through mentorship and hands-on work.",
    ],
    keyTraits: [
      "Excited to build software with a team.",
      "Curious, open to feedback, and willing to ask questions.",
      "Eager to learn new technologies.",
    ],
  },
  {
    title: "Forward Deployed Engineer",
    description:
      "You’ll partner with a nonprofit to solve a technical problem from start to finish, using Blueprint’s past projects as a starting point. From the first meeting to launch, you’ll scope the solution, write the code, and make sure it works for the people using it.",
    responsibilities: [
      "Meet with the nonprofit to understand its workflows, challenges, and technical needs.",
      "Turn ambiguous problems into clear requirements and an implementation plan.",
      "Build and deploy full-stack features, integrations, and automations.",
      "Test early with the nonprofit’s staff and improve the solution based on their feedback.",
      "Make technical tradeoffs between speed, scalability, and maintainability.",
      "Document what you learn for future nonprofit projects.",
    ],
    keyTraits: [
      "As comfortable talking to users as writing code.",
      "Resourceful and self-directed.",
      "Product-minded, with strong judgment about what is worth building.",
    ],
  },
  {
    title: "DesignOps",
    description:
      "You’ll maintain the quality, consistency, and scalability of design across all Blueprint projects. Once designs are handed off, you’ll act as the bridge between design, product, and development.",
    responsibilities: [
      "Review completed designs for gaps, and flag issues that surface during development or QA.",
      "Make design fixes and improvements across projects, such as missing states, spacing, accessibility, and design system adjustments.",
      "Refine and maintain our shared design systems and documentation.",
      "Support Developers with design questions during implementation.",
    ],
    keyTraits: [
      "Systems-minded and detail-oriented, with an eye for small issues others may miss.",
      "Comfortable working independently and communicating clearly across multiple projects.",
      "Good judgment about when to polish, when to unblock, and when to ship.",
    ],
  },
];

export default function RolesPage() {
  return (
    <main className="bg-[var(--primary-light)]">
      <RolesHero />

      <RolesSection id="craft" groupName="craft" roles={CRAFT} />

      <RolesSection
        id="community"
        groupName="community"
        roles={COMMUNITY}
        className="pt-0"
      />

      <RolesSection
        id="brand"
        groupName="brand"
        roles={BRAND}
        className="pt-0"
      />

      <RolesSection
        id="systems"
        groupName="systems"
        roles={SYSTEMS}
        className="pt-0"
      />

      <RolesSection
        id="project-teams"
        groupName="project teams"
        roles={PROJECT_TEAMS}
        className="pt-0"
      />

      <section aria-label="And beyond" className="px-8 pt-0 pb-24">
        <div className="grid w-full grid-cols-12 gap-0">
          <h2 className="col-span-12 text-xxl lowercase text-[var(--bp-blue)] pb-12">
            and beyond
          </h2>

          <div className="col-span-12 md:col-span-8 flex flex-col gap-4">
            <p className="text-md text-[var(--primary-dark)]">
              While these descriptions outline what each role is responsible
              for, Blueprint also relies on members working across teams on
              things they care about. If there’s an initiative you want to start
              or a problem you want to fix, bring it to the members it involves
              and help make it happen.
            </p>
            <p className="text-md text-[var(--primary-dark)]">
              Every member is also responsible for advocating for their role,
              helping recruit for it, and onboarding the new members who join
              it.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

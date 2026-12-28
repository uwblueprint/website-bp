import { StudentsHero } from "@/components/sections/StudentsHero";
import { TeamSection, type Student } from "@/components/students/TeamSection";
import Link from "next/link";
import CenterUnderline from "@/components/fancy/text/underline-center";
import membersData from "@constants/members.json";
import {
  get_current_members,
  get_term,
  DEFAULT_PHOTO,
} from "@constants/headshot-constants";

/** Role priority — lower number = displayed first within a team. */
const ROLE_PRIORITY = new Map<string, number>([
  // Exec
  ["president", 0],
  ["co-president", 0],
  ["director lead", 0],
  ["vp engineering", 1],
  ["vp product", 2],
  ["vp design", 3],
  ["vp scoping", 4],
  // Community, in the same order as the roles page
  ["vp internal", 5],
  ["vp events", 6],
  ["events director", 7],
  ["vp communications", 8],
  ["vp partnerships", 9],
  ["partnerships director", 10],
  ["vp culture", 11],
  ["culture director", 12],
  ["vp talent", 13],
  ["vp finance", 14],
  ["vp growth", 15],
  ["growth director", 16],
  // Club support
  ["content strategist", 19],
  ["user researcher", 20],
  ["internal operations lead", 21],
  ["design system", 22],
  ["photographer", 23],
  ["videographer", 24],
  ["vp graphic design", 25],
  ["graphic designer", 26],
  // Operations
  ["vp strategic operations", 27],
  ["builder in residence", 28],
  // Project teams
  ["technical lead", 29],
  ["product manager", 30],
  ["designer", 31],
  ["design mentor", 32],
  ["developer", 33],
  ["developer mentor", 34],
]);

function rolePriority(role: string): number {
  return ROLE_PRIORITY.get(role.toLowerCase()) ?? 100;
}

function buildTeams(): { teamName: string; students: Student[] }[] {
  const currentTerm = get_term();
  const currentMembers = get_current_members(currentTerm);

  // Build a map: teamId -> team name
  const teamIdToName: Record<string, string> = {};
  for (const team of membersData.teams) {
    teamIdToName[team.id] = team.name;
  }

  // Group current members by their first team
  const teamGroups: Record<string, { role: string; student: Student }[]> = {};

  for (const member of currentMembers) {
    const teamId = member.teams[0] || "other";
    const teamName = teamIdToName[teamId] || teamId;

    if (!teamGroups[teamName]) {
      teamGroups[teamName] = [];
    }

    teamGroups[teamName].push({
      role: member.role,
      student: {
        id: member.name.toLowerCase().replace(/\s+/g, "-"),
        name: member.name,
        role: member.role,
        headshotSrc: member.img || DEFAULT_PHOTO,
      },
    });
  }

  // Order teams by the order they appear in members.json teams array,
  // and sort members within each team by role priority.
  const orderedTeams: { teamName: string; students: Student[] }[] = [];
  for (const team of membersData.teams) {
    const group = teamGroups[team.name];
    if (group) {
      // Same role on the same team: alphabetical by name
      group.sort(
        (a, b) =>
          rolePriority(a.role) - rolePriority(b.role) ||
          a.student.name.localeCompare(b.student.name),
      );
      orderedTeams.push({
        teamName: team.name,
        students: group.map((g) => g.student),
      });
    }
  }

  return orderedTeams;
}

const TEAMS = buildTeams();

export default function StudentsPage() {
  return (
    <main className="bg-primary-light">
      <StudentsHero />

      {TEAMS.map((team, idx) => (
        <TeamSection
          key={team.teamName}
          teamName={team.teamName}
          students={team.students}
          headingLineHeight={1}
          priority={idx === 0}
        />
      ))}

      <div className="pt-12 md:py-12 bg-primary-light">
        <div className="grid w-full grid-cols-12 gap-0 px-8">
          <div className="col-span-12 text-xl lowercase text-[var(--bp-blue)] pb-8">
            <Link href="/students/alumni" className="inline-block">
              <CenterUnderline as="span">check out alumni</CenterUnderline>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

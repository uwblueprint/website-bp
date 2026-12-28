import members from "./members.json";

// TYPE & CONSTANT EXPORTS ============================================

// a role someone held in one term
type RoleEntry = {
  term: number;
  role: string;
  teams: string[];
};

// one entry per person in members.json, history has every role they held
type Person = {
  name: string;
  // most recent headshot
  img: string;
  history: RoleEntry[];
};

// one role in one term, used by the members page and /headshots
export type Member = {
  name: string;
  role: string;
  term: number;
  teams: string[];
  img: string;
  isDuplicate?: boolean;
};

export const DEFAULT_PHOTO =
  "https://firebasestorage.googleapis.com/v0/b/uw-blueprint.appspot.com/o/img%2Fdefault.png?alt=media&token=fe95cc90-ba2b-4c04-a808-0f903cc8b519";

const teamsMap = {
  // EXEC TEAM ROLES
  president: ["pres", "president"],
  "co-president": ["co-pres", "co-president"],
  "director lead": ["dl", "director lead"],
  "internal director": ["id", "internal director"],
  "external director": ["ed", "external director"],
  "vp engineering": ["vpe", "vp engineering"],
  "vp design": ["vpd", "vp design"],
  "vp product": ["vpp", "vp product"],
  "vp scoping": ["vps", "vp scoping"],
  "vp internal": ["vpi", "vp internal"],
  "vp external": ["vpx", "vp external"],
  "vp communications": ["vpc", "vp communications"],
  "vp finance": ["vpf", "vp finance"],
  "vp talent": ["vpt", "vp talent"],

  // CLUB SUPPORT ROLES
  "graphic designer": ["gd", "graphic designer"],
  "content strategist": ["content strategist", "content"],
  "user researcher": ["ur", "user researcher"],
  "internal operations lead": ["iol", "internal operations lead"],
  "design system": ["ds", "design system"],

  // PROJECT TEAM ROLES
  "technical lead": ["pl", "project lead"],
  "product manager": ["pm", "product manager"],
  "project mentor": ["mentor", "project mentor"],
  designer: ["designer", "design"],
  "design mentor": ["dm", "design mentor"],
  developer: ["dev", "developer"],
  "developer mentor": ["dev mentor", "developer mentor"],
};
// MEMBER EXPORTS =====================================================

const PEOPLE: Person[] = members.members as Person[];

const lastTerm = (person: Person): number =>
  Math.max(-Infinity, ...person.history.map((entry) => entry.term));

const nameKey = (name: string): string =>
  name.trim().replace(/\s+/g, " ").toLowerCase();

// if two people share a name, use the most recent one
const findByName = (people: Person[], name: string): Person | undefined =>
  people
    .filter((p) => nameKey(p.name) === nameKey(name))
    .sort((a, b) => lastTerm(b) - lastTerm(a))[0];

const toMember = (person: Person, entry: RoleEntry): Member => ({
  name: person.name,
  role: entry.role,
  term: entry.term,
  teams: entry.teams,
  img: person.img,
});

// alumni title order, anything not listed falls back to the most recent role
const ALUMNI_TITLE_ORDER = [
  (r: string) => r === "president",
  (r: string) => r === "co-president",
  (r: string) => ["vp engineering", "vp product", "vp design"].includes(r),
];

const titleOrder = (role: string): number => {
  const i = ALUMNI_TITLE_ORDER.findIndex((test) => test(role.toLowerCase()));
  return i === -1 ? ALUMNI_TITLE_ORDER.length : i;
};

// ties go to the most recent role, then whichever is listed first
const get_alumni_title = (person: Person): string => {
  const [chosen] = [...person.history].sort(
    (a, b) => titleOrder(a.role) - titleOrder(b.role) || b.term - a.term,
  );
  return chosen?.role ?? "";
};

// get every role in the given term, grouped by team
export const get_current_members = (curr_term: number): Member[] => {
  return PEOPLE.flatMap((person) =>
    person.history
      .filter((entry) => entry.term === curr_term)
      .map((entry) => toMember(person, entry)),
  ).sort((a, b) => (a.teams[0] || "").localeCompare(b.teams[0] || ""));
};

// get alumni (no role in the current term), sorted by last term then name
export const get_alumni = (
  curr_term: number,
): { person: Person; title: string }[] => {
  return PEOPLE.filter((p) => p.history.length > 0 && lastTerm(p) < curr_term)
    .sort((a, b) => lastTerm(b) - lastTerm(a) || a.name.localeCompare(b.name))
    .map((person) => ({ person, title: get_alumni_title(person) }));
};

// find a person by name and get their latest role
export const findExistingMember = (name: string): Member | null => {
  if (!name.trim()) return null;
  const person = findByName(PEOPLE, name);
  if (!person || person.history.length === 0) return null;
  const latest = [...person.history].sort((a, b) => b.term - a.term)[0];
  return toMember(person, latest);
};

export const doesMemberExist = (name: string): boolean =>
  findExistingMember(name) !== null;

// for /headshots: replace this term's roles with termRows, other terms are kept
export const merge_term_into_people = (
  curr_term: number,
  termRows: Member[],
): Person[] => {
  const people: Person[] = PEOPLE.map((p) => ({
    ...p,
    history: [...p.history],
  }));
  const updated = new Set<Person>();

  for (const row of termRows) {
    let person = findByName(people, row.name);
    if (!person) {
      person = { name: row.name.trim(), img: row.img, history: [] };
      people.push(person);
    }
    const hasPhoto = !!row.img && row.img !== DEFAULT_PHOTO;

    if (!updated.has(person)) {
      // clear their old roles for this term
      person.history = person.history.filter((e) => e.term !== curr_term);
      updated.add(person);
      // first headshot this term becomes their img
      if (hasPhoto && curr_term >= members.term) person.img = row.img;
    }

    person.history.push({
      term: curr_term,
      role: row.role,
      teams: row.teams,
    });
  }

  // anyone not in termRows loses their roles for this term
  for (const person of people) {
    if (!updated.has(person)) {
      person.history = person.history.filter((e) => e.term !== curr_term);
    }
  }

  // sort by last term, then name
  return people
    .filter((person) => person.history.length > 0)
    .map((person) => ({
      ...person,
      history: [...person.history].sort((a, b) => b.term - a.term),
    }))
    .sort(
      (a, b) =>
        lastTerm(b) - lastTerm(a) ||
        a.name.toLowerCase().localeCompare(b.name.toLowerCase()),
    );
};

export const get_term = (): number => {
  return members.term;
};

export const TEAMS = members.teams;

// FUNCTION EXPORTS ====================================================

export const extractInfoFromUrl = (
  url: string,
): { name: string; role: string; teams: string[] } | null => {
  if (!url.trim()) return null;

  const decodedUrl = decodeURIComponent(url);
  const filename = decodedUrl.split("/").pop()?.split("?")[0] || "";
  const nameWithoutExtension = filename.replace(/\.(png|webp|jpg|jpeg)$/i, "");
  const parts = nameWithoutExtension.split("_");

  if (parts.length >= 3) {
    const firstName = parts[parts.length - 2];
    const lastName = parts[parts.length - 1];
    const role = parts.slice(0, -2).join(" ");

    const formattedName = `${
      firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase()
    } ${lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase()}`;

    const formattedRole = role
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");

    return {
      name: formattedName,
      role: formattedRole,
      teams: [],
    };
  }

  return null;
};

export const normalizeRole = (role: string): string => {
  if (!role) return "";

  const normalizedRole = role.toLowerCase().trim();

  for (const [key, values] of Object.entries(teamsMap)) {
    if (values.some((value) => value.toLowerCase() === normalizedRole)) {
      return key;
    }
  }

  return role.toLowerCase();
};

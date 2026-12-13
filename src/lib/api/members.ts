export interface PublicMember {
  id: string;
  name: string;
  avatarUrl?: string;
  role: string;
  isLead: boolean;
  batch: string;
  department: string;
  skills: string[];
  githubHandle?: string;
  contributionCount?: number;
  bio?: string;
  email?: string;
  links: Array<{
    type: "github" | "linkedin" | "website";
    url: string;
  }>;
  projects: Array<{
    slug: string;
    title: string;
    role: "lead" | "contributor";
  }>;
  events: Array<{
    slug: string;
    title: string;
    startsAt: string;
  }>;
  achievements: Array<{
    id: string;
    title: string;
    awardedAt: string;
  }>;
}

export interface MembersPage {
  items: PublicMember[];
  nextCursor: string | null;
  total: number;
  facets: {
    batches: string[];
    skills: string[];
  };
}

export interface MembersQuery {
  search?: string;
  batch?: string;
  role?: string;
  skills?: string[];
  cursor?: string | null;
  limit?: number;
}

export type PublicMemberRole =
  | "Member"
  | "Community Lead"
  | "Alumni";

export class MembersApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "MembersApiError";
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function getGithubHandle(value: unknown): string | undefined {
  if (!Array.isArray(value)) return undefined;

  for (const link of value) {
    if (!isRecord(link)) continue;
    const url = readString(link.url);
    const handle = url
      ? /^https?:\/\/(?:www\.)?github\.com\/([^/?#]+)/i.exec(url)?.[1]
      : undefined;
    if (handle) return handle;
  }

  return undefined;
}

function readLinks(value: unknown): PublicMember["links"] {
  if (!Array.isArray(value)) return [];
  const links: PublicMember["links"] = [];
  for (const link of value) {
    if (!isRecord(link)) continue;
    const url = readString(link.url);
    if (!url) continue;
    const rawType =
      readString(link.type) ?? readString(link.title) ?? readString(link.icon);
    const lower = rawType?.toLowerCase();
    if (lower?.includes("github") || /^https?:\/\/(?:www\.)?github\.com\//i.test(url)) {
      links.push({ type: "github", url });
    } else if (
      lower?.includes("linkedin") ||
      /^https?:\/\/(?:www\.)?linkedin\.com\//i.test(url)
    ) {
      links.push({ type: "linkedin", url });
    } else if (
      lower?.includes("website") ||
      lower?.includes("web") ||
      lower?.includes("globe")
    ) {
      links.push({ type: "website", url });
    }
  }
  return links;
}

function readDate(value: unknown): string | undefined {
  if (typeof value !== "string" && !(value instanceof Date)) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export function toPublicMember(value: unknown): PublicMember {
  if (!isRecord(value)) {
    throw new MembersApiError("Invalid member data", 500);
  }

  const id = readString(value.id);
  const name = readString(value.name) ?? readString(value.displayName);
  if (!id || !name) {
    throw new MembersApiError("Invalid member data", 500);
  }

  const isLead =
    typeof value.isLead === "boolean"
      ? value.isLead
      : Array.isArray(value.projects) &&
        value.projects.some(
          (project) => isRecord(project) && project.isLead === true,
        );
  const status = value.status ?? value.membershipStatus;
  const providedRole = readString(value.role);
  const publicRole =
    providedRole === "Member" ||
    providedRole === "Core Team" ||
    providedRole === "Community Lead" ||
    providedRole === "Alumni"
      ? providedRole
      : undefined;
  const role =
    publicRole ??
    (status === "ALUMNI" ? "Alumni" : isLead ? "Community Lead" : "Member");
  const batchValue = value.batch ?? value.batchYear;
  const department =
    readString(value.department) ?? readString(value.title) ?? "—";
  const skills = Array.isArray(value.skills)
    ? value.skills.flatMap((skill) => {
        if (typeof skill === "string") return [skill];
        if (isRecord(skill)) {
          const name = readString(skill.name);
          return name ? [name] : [];
        }
        return [];
      })
    : [];
  const githubHandle =
    readString(value.githubHandle) ?? getGithubHandle(value.links);
  const contributionCount =
    typeof value.contributionCount === "number"
      ? value.contributionCount
      : typeof value.projectCount === "number"
        ? value.projectCount
        : undefined;
  const links = readLinks(value.links);
  const projects = Array.isArray(value.projects)
    ? value.projects.flatMap((project) => {
        if (!isRecord(project)) return [];
        const slug = readString(project.slug);
        const title = readString(project.title);
        if (!slug || !title) return [];
        const role =
          project.isLead === true ||
          String(project.role ?? "").toLowerCase() === "lead"
            ? "lead"
            : "contributor";
        return [{ slug, title, role: role as "lead" | "contributor" }];
      })
    : [];
  const events = Array.isArray(value.events)
    ? value.events.flatMap((event) => {
        if (!isRecord(event)) return [];
        const slug = readString(event.slug);
        const title = readString(event.title);
        const startsAt = readDate(event.startsAt);
        return slug && title && startsAt ? [{ slug, title, startsAt }] : [];
      })
    : [];
  const achievements = Array.isArray(value.achievements)
    ? value.achievements.flatMap((achievement) => {
        if (!isRecord(achievement)) return [];
        const id = readString(achievement.id);
        const title = readString(achievement.title);
        const awardedAt =
          readDate(achievement.awardedAt) ?? readDate(achievement.date);
        return id && title && awardedAt
          ? [{ id, title, awardedAt }]
          : [];
      })
    : [];

  return {
    id,
    name,
    ...(readString(value.avatarUrl) || readString(value.photoUrl)
      ? { avatarUrl: readString(value.avatarUrl) ?? readString(value.photoUrl) }
      : {}),
    role,
    isLead,
    batch:
      typeof batchValue === "number" || typeof batchValue === "string"
        ? String(batchValue)
        : "—",
    department,
    skills,
    ...(githubHandle ? { githubHandle } : {}),
    ...(contributionCount !== undefined ? { contributionCount } : {}),
    ...(readString(value.bio) ? { bio: readString(value.bio) } : {}),
    ...(readString(value.email) ? { email: readString(value.email) } : {}),
    links,
    projects,
    events,
    achievements,
  };
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new MembersApiError("The members service returned invalid data", response.status);
  }
}

function errorMessage(body: unknown, fallback: string): string {
  if (!isRecord(body)) return fallback;
  return readString(body.error) ?? readString(body.message) ?? fallback;
}

export async function fetchMembersPage(
  query: MembersQuery,
  signal?: AbortSignal,
): Promise<MembersPage> {
  const params = new URLSearchParams({
    limit: String(query.limit ?? 20),
  });
  if (query.search) params.set("search", query.search);
  if (query.batch) params.set("year", query.batch);
  if (query.role) params.set("role", query.role);
  if (query.skills?.length) params.set("skills", query.skills.join(","));
  if (query.cursor) params.set("cursor", query.cursor);

  const response = await fetch(`/api/people?${params.toString()}`, {
    signal,
    cache: "no-store",
  });
  const body = await readJson(response);
  if (!response.ok) {
    throw new MembersApiError(
      errorMessage(body, "Unable to load people"),
      response.status,
    );
  }

  if (
    !isRecord(body) ||
    !Array.isArray(body.items) ||
    typeof body.total !== "number" ||
    !isRecord(body.facets) ||
    !Array.isArray(body.facets.batches) ||
    !Array.isArray(body.facets.skills) ||
    (body.nextCursor !== null && typeof body.nextCursor !== "string")
  ) {
    throw new MembersApiError("The members service returned invalid data", 500);
  }

  return {
    items: body.items.map(toPublicMember),
    nextCursor: body.nextCursor,
    total: body.total,
    facets: {
      batches: body.facets.batches.map(String),
      skills: body.facets.skills.filter(
        (skill): skill is string => typeof skill === "string",
      ),
    },
  };
}

export async function fetchMember(
  id: string,
  signal?: AbortSignal,
): Promise<PublicMember> {
  const response = await fetch(`/api/people/${encodeURIComponent(id)}`, {
    signal,
    cache: "no-store",
  });
  const body = await readJson(response);

  if (!response.ok) {
    throw new MembersApiError(
      errorMessage(body, "Unable to load this member"),
      response.status,
    );
  }

  return toPublicMember(body);
}

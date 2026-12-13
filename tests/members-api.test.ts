import { afterEach, describe, expect, it, vi } from "vitest";

import {
  fetchMembersPage,
  toPublicMember,
} from "@/lib/api/members";

const fetchMock = vi.fn<typeof fetch>();

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("members API mapper", () => {
  it("keeps only the public member fields and ignores unexpected roles", () => {
    const member = toPublicMember({
      id: "member-1",
      username: "ada",
      name: "Ada Lovelace",
      photoUrl: null,
      department: "Computer Science",
      batch: 2026,
      skills: ["TypeScript"],
      projectCount: 2,
      status: "ACTIVE",
      projects: [{ isLead: true }],
      adminRole: "SUPER_ADMIN",
      role: "SUPER_ADMIN",
      usn: "PRIVATE-USN",
      phone: "PRIVATE-PHONE",
    });

    expect(member).toEqual({
      id: "member-1",
      name: "Ada Lovelace",
      role: "Community Lead",
      isLead: true,
      batch: "2026",
      department: "Computer Science",
      skills: ["TypeScript"],
      contributionCount: 2,
      links: [],
      projects: [],
      events: [],
      achievements: [],
    });
  });

  it("requests the canonical people route with shareable filters and sanitizes results", async () => {
    fetchMock.mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          items: [
            {
              id: "member-1",
              name: "Ada Lovelace",
              photoUrl: null,
              title: "Computer Science",
              batch: 2026,
              skills: ["TypeScript"],
              projectCount: 2,
              role: "Alumni",
              isLead: false,
              phone: "PRIVATE-PHONE",
            },
          ],
          nextCursor: null,
          total: 1,
          facets: { batches: ["2026"], skills: ["TypeScript"] },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await fetchMembersPage({
      search: "Ada",
      batch: "2026",
      role: "Alumni",
      skills: ["TypeScript"],
      limit: 20,
    });
    const requestedUrl = new URL(
      String(fetchMock.mock.calls[0][0]),
      "http://localhost",
    );

    expect(requestedUrl.pathname).toBe("/api/people");
    expect(requestedUrl.searchParams.get("search")).toBe("Ada");
    expect(requestedUrl.searchParams.get("year")).toBe("2026");
    expect(requestedUrl.searchParams.get("role")).toBe("Alumni");
    expect(requestedUrl.searchParams.get("skills")).toBe("TypeScript");
    expect(result.items[0].role).toBe("Alumni");
    expect("phone" in result.items[0]).toBe(false);
  });
});

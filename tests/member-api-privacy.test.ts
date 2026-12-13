import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
  getPublicMemberByIdOrUsername: vi.fn(),
}));

vi.mock("@/services/member.service", () => ({
  getPublicMemberByIdOrUsername: mocks.getPublicMemberByIdOrUsername,
}));

import { GET } from "@/app/api/people/[id]/route";

afterEach(() => vi.clearAllMocks());

describe("public member profile API privacy", () => {
  it("allowlists public fields and excludes private member data", async () => {
    mocks.getPublicMemberByIdOrUsername.mockResolvedValue({
      id: "member-1",
      username: "alice",
      name: "Alice",
      photoUrl: null,
      batch: 2026,
      department: "CSE",
      status: "ACTIVE",
      isLead: true,
      bio: "Public bio",
      email: "alice@example.com",
      skills: ["TypeScript"],
      links: [
        { title: "GitHub", url: "https://github.com/alice", icon: "github" },
      ],
      projects: [
        { id: "project-1", slug: "public-project", title: "Public Project", role: "Developer", isLead: true },
      ],
      events: [
        { slug: "public-event", title: "Public Event", startsAt: "2026-02-14T09:00:00.000Z" },
      ],
      achievements: [
        { id: "achievement-1", title: "Public Award", date: new Date("2025-11-10T00:00:00.000Z") },
      ],
      usn: "PRIVATE-USN",
      phone: "PRIVATE-PHONE",
      membershipStatus: "ACTIVE",
      joinedAt: "2024-01-01",
      attendance: 100,
      activityScore: 999,
      adminNotes: "PRIVATE-NOTES",
    });

    const response = await GET(
      new NextRequest("http://localhost/api/people/member-1"),
      { params: { id: "member-1" } },
    );
    const body = await response.json();
    const serialized = JSON.stringify(body);

    expect(response.status).toBe(200);
    expect(body.email).toBe("alice@example.com");
    expect(body.projects[0].role).toBe("lead");
    for (const forbidden of [
      "PRIVATE-USN",
      "PRIVATE-PHONE",
      "membershipStatus",
      "joinedAt",
      "attendance",
      "activityScore",
      "adminNotes",
      "usn",
      "phone",
    ]) {
      expect(serialized).not.toContain(forbidden);
    }
  });

  it("omits email when showEmail has resulted in null", async () => {
    mocks.getPublicMemberByIdOrUsername.mockResolvedValue({
      id: "member-2",
      name: "Bob",
      photoUrl: null,
      batch: 2025,
      department: "ECE",
      status: "ALUMNI",
      isLead: false,
      email: null,
      bio: null,
      skills: [],
      links: [],
      projects: [],
      events: [],
      achievements: [],
    });

    const response = await GET(
      new NextRequest("http://localhost/api/people/member-2"),
      { params: { id: "member-2" } },
    );
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).not.toHaveProperty("email");
  });
});

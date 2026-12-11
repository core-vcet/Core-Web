// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const navigation = vi.hoisted(() => ({
  query: "",
  push: vi.fn(),
  replace: vi.fn(),
}));

vi.mock("next/navigation", () => {
  const searchParams = {
    toString: () => navigation.query,
    get: (key: string) => new URLSearchParams(navigation.query).get(key),
  };

  return {
    usePathname: () => "/people",
    useRouter: () => ({
      push: navigation.push,
      replace: navigation.replace,
    }),
    useSearchParams: () => searchParams,
  };
});

import { PeopleBoard } from "@/components/people/PeopleBoard";

const emptyProps = {
  initialMembers: [],
  initialLeads: [],
  initialNextCursor: null,
  initialTotal: 0,
  initialFacets: { batches: [], skills: [] },
  initialError: false,
};

afterEach(() => {
  cleanup();
  navigation.query = "";
  vi.clearAllMocks();
});

describe("PeopleBoard empty states", () => {
  it("does not describe an unfiltered empty directory as a filter mismatch", () => {
    navigation.query = "";
    render(
      <PeopleBoard
        {...emptyProps}
        initialQueryKey={JSON.stringify(["", "", "", ""])}
      />,
    );

    expect(screen.getByText("No members to display.")).toBeTruthy();
    expect(
      screen.queryByText("No members match these filters."),
    ).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Clear filters" }),
    ).toBeNull();
  });

  it("offers a clear action when active filters return no members", () => {
    navigation.query = "q=ada";
    render(
      <PeopleBoard
        {...emptyProps}
        initialQueryKey={JSON.stringify(["ada", "", "", ""])}
      />,
    );

    expect(screen.getByText("No members match these filters.")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Clear filters" }),
    ).toBeTruthy();
  });
});

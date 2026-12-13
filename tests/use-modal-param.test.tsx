// @vitest-environment jsdom

import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  push: vi.fn(),
  params: new URLSearchParams("q=typescript&view=grid"),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.push }),
  usePathname: () => "/people",
  useSearchParams: () => mocks.params,
}));

import { useModalParam } from "@/lib/hooks/useModalParam";

describe("useModalParam deep linking", () => {
  beforeEach(() => {
    mocks.push.mockReset();
    mocks.params = new URLSearchParams("q=typescript&view=grid");
  });

  it("preserves other parameters and supports open and close history", () => {
    const { result } = renderHook(() => useModalParam("member"));

    act(() => result.current[1]("member-1"));
    expect(mocks.push).toHaveBeenNthCalledWith(
      1,
      "/people?q=typescript&view=grid&member=member-1",
      { scroll: false },
    );

    act(() => result.current[2]());
    expect(mocks.push).toHaveBeenNthCalledWith(
      2,
      "/people?q=typescript&view=grid",
      { scroll: false },
    );
  });
});

// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("applies its tap-target styles to the child when rendered as a link", () => {
    render(
      <Button asChild>
        <a href="/join">Join CoRE</a>
      </Button>,
    );

    expect(screen.getByRole("link", { name: "Join CoRE" }).className).toContain(
      "min-h-[44px]",
    );
  });
});

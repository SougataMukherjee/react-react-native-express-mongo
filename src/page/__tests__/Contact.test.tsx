import { describe, it } from "vitest";
import { render } from "@testing-library/react";
import Contact from "@/page/Contact";

describe("Contact Component", () => {
  it("renders components", () => {
    render(<Contact />);
  });
});

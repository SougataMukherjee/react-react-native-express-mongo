import { describe, it } from "vitest";
import { render } from "@testing-library/react";
import About from "@/page/About";

describe("About Component", () => {
  it("renders components", () => {
    render(<About />);
  });
});

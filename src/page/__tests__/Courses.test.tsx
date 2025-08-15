import { describe, it } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Courses from "@/page/Courses";

describe("Courses Component", () => {
  it("renders components", () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );
  });
});

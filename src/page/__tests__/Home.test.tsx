import { describe, it } from "vitest";
import { render } from "@testing-library/react";
import { Wrapper } from "../wrapper";
import Home from "@/page/Home/Home";

describe("Home Component", () => {
  it("renders components", () => {
    render(
      <Wrapper>
        <Home />
      </Wrapper>
    );
    // expect(screen.getByText(/Transform Your/i)).toBeInTheDocument();
  });
});

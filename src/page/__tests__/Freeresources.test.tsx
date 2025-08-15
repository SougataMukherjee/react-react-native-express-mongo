import { describe, it } from "vitest";
import { render } from "@testing-library/react";
import { Wrapper } from "../wrapper";
import FreeResources from "@/page/FreeResources";

describe("FreeResources Component", () => {
  it("renders components", () => {
    render(
      <Wrapper>
        <FreeResources />
      </Wrapper>
    );
  });
});

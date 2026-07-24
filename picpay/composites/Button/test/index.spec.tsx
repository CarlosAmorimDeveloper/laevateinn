import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { Button } from "../Button";

describe("Button", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<Button />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click on Me</Button>);
    fireEvent.click(screen.getByText("Click on Me"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

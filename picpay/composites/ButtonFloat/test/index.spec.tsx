import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ButtonFloat } from "../ButtonFloat";

describe("ButtonFloat", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ButtonFloat />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <ButtonFloat onClick={handleClick} dataTestId="button-float-click" />
    );
    fireEvent.click(screen.getByTestId("button-float-click"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("Component should be rendered", () => {
    render(<ButtonFloat dataTestId="button-float" />);
    expect(screen.getByTestId("button-float")).toBeTruthy();
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ButtonModal } from "../index";

describe("ButtonModal", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ButtonModal />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <ButtonModal onClick={handleClick} dataTestId="button-modal-click" />
    );
    fireEvent.click(screen.getByTestId("button-modal-click"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("Loading statement should be rendered", () => {
    render(<ButtonModal loading dataTestId="button-modal-loading" />);
    expect(screen.getByTestId("button-modal-loading")).toBeTruthy();
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ButtonSuitability } from "../index";

describe("ButtonSuitability", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ButtonSuitability />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Loading statement should be rendered", () => {
    render(
      <ButtonSuitability loading dataTestId="button-suitability-loading" />
    );
    expect(screen.getByTestId("button-suitability-loading")).toBeTruthy();
  });

  test("Title should be rendered", () => {
    render(
      <ButtonSuitability title="title" dataTestId="button-suitability-title" />
    );
    expect(screen.getByTestId("button-suitability-title")).toBeTruthy();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <ButtonSuitability
        title="title"
        onClick={handleClick}
        dataTestId="button-suitability-click"
      >
        Click on Me
      </ButtonSuitability>
    );
    fireEvent.click(screen.getByTestId("button-suitability-click"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});

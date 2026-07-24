import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ButtonTertiary } from "../index";

describe("ButtonTertiary", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ButtonTertiary />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Component should be rendered", () => {
    render(<ButtonTertiary dataTestId="button-tertiary" />);
    expect(screen.getByTestId("button-tertiary")).toBeTruthy();
  });

  test("Icon left should be rendered", () => {
    render(<ButtonTertiary iconLeft dataTestId="button-tertiary-icon-left" />);
    expect(screen.getByTestId("button-tertiary-icon-left")).toBeTruthy();
  });

  test("IconRight should be rendered", () => {
    render(
      <ButtonTertiary hasIconRight dataTestId="button-tertiary-icon-right" />
    );
    expect(screen.getByTestId("button-tertiary-icon-right")).toBeTruthy();
  });

  test("Children should be rendered", () => {
    render(
      <ButtonTertiary hasIconRight dataTestId="button-tertiary-children">
        Children
      </ButtonTertiary>
    );
    expect(screen.getByTestId("button-tertiary-children")).toBeTruthy();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <ButtonTertiary onClick={handleClick} hasIconRight>
        Click on Me
      </ButtonTertiary>
    );
    fireEvent.click(screen.getByText("Click on Me"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("Href should be rendered", () => {
    render(
      <ButtonTertiary
        href="https://www.google.com/"
        iconLeft
        hasIconRight
        dataTestId="button-tertiary-href"
      />
    );
    expect(screen.getByTestId("button-tertiary-href")).toBeTruthy();
  });
});

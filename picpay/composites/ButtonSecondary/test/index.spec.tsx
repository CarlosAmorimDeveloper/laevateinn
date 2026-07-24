import { ArrowUp } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ButtonSecondary } from "../ButtonSecondary";

describe("ButtonSecondary", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ButtonSecondary />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Component should be rendered", () => {
    render(<ButtonSecondary dataTestId="button-secondary" />);
    expect(screen.getByTestId("button-secondary")).toBeTruthy();
  });

  test("Icon left should be rendered", () => {
    render(
      <ButtonSecondary
        iconLeft={<ArrowUp.Web />}
        dataTestId="button-secondary-icon-left"
      />
    );
    expect(screen.getByTestId("button-secondary-icon-left")).toBeTruthy();
  });

  test("IconRight should be rendered", () => {
    render(
      <ButtonSecondary hasIconRight dataTestId="button-secondary-icon-right" />
    );
    expect(screen.getByTestId("button-secondary-icon-right")).toBeTruthy();
  });

  test("Children should be rendered", () => {
    render(
      <ButtonSecondary hasIconRight dataTestId="button-secondary-children">
        Children
      </ButtonSecondary>
    );
    expect(screen.getByTestId("button-secondary-children")).toBeTruthy();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <ButtonSecondary
        onClick={handleClick}
        hasIconRight
        dataTestId="button-secondary-click"
      >
        Click on Me
      </ButtonSecondary>
    );
    fireEvent.click(screen.getByTestId("button-secondary-click"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("Href should be rendered", () => {
    render(
      <ButtonSecondary
        href="https://www.google.com/"
        iconLeft={<ArrowUp.Web />}
        hasIconRight
        dataTestId="button-secondary-href"
      />
    );
    expect(screen.getByTestId("button-secondary-href")).toBeTruthy();
  });
});

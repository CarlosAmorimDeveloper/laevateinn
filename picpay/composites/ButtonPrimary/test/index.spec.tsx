import React from "react";
import { ArrowUp } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ButtonPrimary } from "../index";

describe("ButtonPrimary", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ButtonPrimary />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Component should be rendered", () => {
    render(<ButtonPrimary dataTestId="button-primary" />);
    expect(screen.getByTestId("button-primary")).toBeTruthy();
  });

  test("Region br should be rendered", () => {
    render(<ButtonPrimary region="br" dataTestId="button-primary-region-br" />);
    expect(screen.getByTestId("button-primary-region-br")).toBeTruthy();
  });

  test("Region us should be rendered", () => {
    render(<ButtonPrimary region="us" dataTestId="button-primary-region-us" />);
    expect(screen.getByTestId("button-primary-region-us")).toBeTruthy();
  });

  test("Icon left should be rendered", () => {
    render(
      <ButtonPrimary
        region="br"
        iconLeft={<ArrowUp.Web />}
        dataTestId="button-primary-icon-left"
      />
    );
    expect(screen.getByTestId("button-primary-icon-left")).toBeTruthy();
  });

  test("IconRight should be rendered", () => {
    render(
      <ButtonPrimary hasIconRight dataTestId="button-primary-icon-right" />
    );
    expect(screen.getByTestId("button-primary-icon-right")).toBeTruthy();
  });

  test("Children should be rendered", () => {
    render(
      <ButtonPrimary hasIconRight dataTestId="button-primary-children">
        Children
      </ButtonPrimary>
    );
    expect(screen.getByTestId("button-primary-children")).toBeTruthy();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <ButtonPrimary
        onClick={handleClick}
        href="https://www.google.com/"
        iconLeft={<ArrowUp.Web />}
        hasIconRight
      >
        Click on Me
      </ButtonPrimary>
    );
    fireEvent.click(screen.getByText("Click on Me"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("Href should be rendered", () => {
    render(
      <ButtonPrimary
        href="https://www.google.com/"
        iconLeft={<ArrowUp.Web />}
        hasIconRight
        dataTestId="button-primary-href"
      />
    );
    expect(screen.getByTestId("button-primary-href")).toBeTruthy();
  });
});

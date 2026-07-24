import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { HighlightTopItem } from "../HighlightTopItem";

describe("HighlightTopItem", () => {
  test("Should be rendered without data", () => {
    render(<HighlightTopItem href="://" dataTestId="highlight-top-item" />);
    expect(screen.getByTestId("highlight-top-item")).toBeTruthy();
  });

  test("Currency br should be rendered", () => {
    render(
      <HighlightTopItem
        href="://"
        currency="br"
        dataTestId="highlight-top-item-currency-br"
      />
    );
    expect(screen.getByTestId("highlight-top-item-currency-br")).toBeTruthy();
  });

  test("Currency us should be rendered", () => {
    render(
      <HighlightTopItem
        href="://"
        currency="us"
        dataTestId="highlight-top-item-currency-us"
      />
    );
    expect(screen.getByTestId("highlight-top-item-currency-us")).toBeTruthy();
  });

  test("Currency default should be rendered", () => {
    render(
      <HighlightTopItem
        href="://"
        dataTestId="highlight-top-item-currency-default"
      />
    );
    expect(
      screen.getByTestId("highlight-top-item-currency-default")
    ).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <HighlightTopItem
        href="://"
        loading
        dataTestId="highlight-top-item-loading"
      />
    );
    expect(screen.getAllByTestId("highlight-top-item-loading")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<HighlightTopItem href="://" />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});

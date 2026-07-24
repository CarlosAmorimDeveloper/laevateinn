import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { HighlightBottomItem } from "../HighlightBottomItem";

describe("HighlightBottomItem", () => {
  test("Component without data should render", () => {
    render(<HighlightBottomItem dataTestId="highlight-bottom-item" />);
    expect(screen.getByTestId("highlight-bottom-item")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <HighlightBottomItem loading dataTestId="highlight-bottom-item-loading" />
    );
    expect(screen.getByTestId("highlight-bottom-item-loading")).toBeTruthy();
  });

  test("Type currency br should be rendered", () => {
    render(
      <HighlightBottomItem
        currency="br"
        dataTestId="highlight-bottom-item-currency-br"
      />
    );
    expect(
      screen.getByTestId("highlight-bottom-item-currency-br")
    ).toBeTruthy();
  });

  test("Type currency us should be rendered", () => {
    render(
      <HighlightBottomItem
        currency="us"
        dataTestId="highlight-bottom-item-currency-us"
      />
    );
    expect(
      screen.getByTestId("highlight-bottom-item-currency-us")
    ).toBeTruthy();
  });

  test("Negative value should be rendered", () => {
    render(
      <HighlightBottomItem
        currency="us"
        variation="-1"
        dataTestId="highlight-bottom-item-negative-value"
      />
    );
    expect(
      screen.getByTestId("highlight-bottom-item-negative-value")
    ).toBeTruthy();
  });

  test("Positive value should be rendered", () => {
    render(
      <HighlightBottomItem
        currency="us"
        variation="2"
        dataTestId="highlight-bottom-item-positive-value"
      />
    );
    expect(
      screen.getByTestId("highlight-bottom-item-positive-value")
    ).toBeTruthy();
  });

  test("Percent should be rendered", () => {
    render(
      <HighlightBottomItem
        currency="us"
        percent="2"
        dataTestId="highlight-bottom-item-percent"
      />
    );
    expect(screen.getByTestId("highlight-bottom-item-percent")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <HighlightBottomItem
          ticker="JBSS3"
          companyName="JBS S.A"
          price="36,63"
          percent="1,64"
          variation="-0,35"
          loading={false}
          currency="br"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

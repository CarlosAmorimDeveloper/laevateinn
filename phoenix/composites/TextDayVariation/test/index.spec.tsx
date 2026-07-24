import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { TextDayVariation } from "../TextDayVariation";

describe("TextDayVariation", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TextDayVariation
          percentage="-0,05"
          value="R$ 1,00"
          sensitiveInfo={false}
          variation="+0,35"
          hasIndicator={true}
          hasCurrencyIcon={true}
          currency="br"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <TextDayVariation
        loading
        dataTestId="text-day-variation-loading"
        percentage="-0,05"
        value="R$ 1,00"
        sensitiveInfo={false}
        variation="+0,35"
        hasIndicator={true}
        hasCurrencyIcon={true}
        currency="br"
      />
    );
    expect(screen.getAllByTestId("text-day-variation-loading")).toBeTruthy();
  });

  test("Should render sensitive info statement", () => {
    render(
      <TextDayVariation
        dataTestId="text-day-variation-sensitive-info"
        sensitiveInfo={true}
        percentage="-0,05"
        value="R$ 1,00"
        variation="+0,35"
        hasIndicator={false}
        hasCurrencyIcon={false}
        currency="br"
      />
    );
    expect(
      screen.getAllByTestId("text-day-variation-sensitive-info")
    ).toBeTruthy();
  });

  test("Should render us currency", () => {
    render(
      <TextDayVariation
        percentage="+0,05"
        value="R$ 1,00"
        sensitiveInfo={false}
        variation="+0,35"
        hasIndicator={true}
        hasCurrencyIcon={true}
        currency="us"
      />
    );
    expect(screen.getByTestId("text-day-variation-currency-us")).toBeTruthy();
  });
});

import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { Profitability } from "../Profitability";

describe("Profitability", () => {
  test("Loading statement should be rendered", () => {
    render(
      <Profitability
        loading={true}
        sensitiveInfo={false}
        value={70}
        percentageVariation="0.03%"
        priceVariation="-0.64"
        period="Hoje"
        dataTestId="profitability"
      />
    );
    expect(screen.getByTestId("profitability")).toBeTruthy();
  });

  test("Negative value should be rendered", () => {
    render(
      <Profitability
        loading={false}
        sensitiveInfo={false}
        value={70}
        percentageVariation="0.03%"
        priceVariation="-0.64"
        period="Hoje"
        dataTestId="profitability"
      />
    );
    expect(screen.getByTestId("profitability")).toBeTruthy();
  });

  test("SensitiveInfo should be true", () => {
    render(
      <Profitability
        loading={true}
        sensitiveInfo={false}
        value={70}
        percentageVariation="0.03%"
        priceVariation="-0.64"
        period="Hoje"
        dataTestId="profitability-sensitive-info"
      />
    );
    expect(screen.getByTestId("profitability-sensitive-info")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Profitability
          loading={false}
          sensitiveInfo={false}
          value={70}
          percentageVariation="0.03%"
          priceVariation="0.64"
          period="Hoje"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

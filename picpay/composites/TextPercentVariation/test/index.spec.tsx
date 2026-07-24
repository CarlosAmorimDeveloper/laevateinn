import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TextPercentVariation } from "../TextPercentVariation";

describe("TextPercentVariation", () => {
  test("Should be rendered without data", () => {
    render(
      <TextPercentVariation dataTestId="text-percent-variation-without-data" />
    );
    expect(
      screen.getAllByTestId("text-percent-variation-without-data")
    ).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <TextPercentVariation
        dataTestId="text-percent-variation-loading"
        loading
      />
    );
    expect(
      screen.getAllByTestId("text-percent-variation-loading")
    ).toBeTruthy();
  });

  test("Negative Value should be rendered", () => {
    render(
      <TextPercentVariation
        dataTestId="text-percent-variation-negative-value"
        percentageDayVariation={"-50"}
        hasLeftIcon
      />
    );
    expect(
      screen.getAllByTestId("text-percent-variation-negative-value")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TextPercentVariation
          loading={false}
          hasLeftIcon={true}
          hasRightIcon={false}
          percentageDayVariation="+0,41%"
          iconType="arrow"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

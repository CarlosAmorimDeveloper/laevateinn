import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TextDayVariation } from "../TextDayVariation";

describe("TextDayVariation", () => {
  test("Should render loading statement", () => {
    render(
      <TextDayVariation
        percentage="10"
        value="2"
        loading
        dataTestId="text-day-variation-loading"
      />
    );
    expect(screen.getAllByTestId("text-day-variation-loading")).toBeTruthy();
  });

  test("Sensitive Info should be rendered", () => {
    render(
      <TextDayVariation
        percentage="10"
        value="2"
        sensitiveInfo
        dataTestId="text-day-variation-sensitive-info"
      />
    );
    expect(
      screen.getAllByTestId("text-day-variation-sensitive-info")
    ).toBeTruthy();
  });

  test("Negative values should be rendered", () => {
    render(
      <TextDayVariation
        percentage="-10"
        value="-2"
        dataTestId="text-day-variation-negative-value"
      />
    );
    expect(
      screen.getAllByTestId("text-day-variation-negative-value")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<TextDayVariation percentage="10" value="2" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <TextDayVariation percentage="10" value="2" sensitiveInfo={false} />
    ).root;
    expect(tree.props).toMatchObject({
      percentage: "10",
      value: "2",
      sensitiveInfo: false,
    });
  });
});

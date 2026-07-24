import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { CardBalanceTrade } from "../CardBalanceTrade";

describe("CardBalanceTrade", () => {
  test("Should render loading statement", () => {
    render(<CardBalanceTrade loading dataTestId="card-balance-loading" />);
    expect(screen.getAllByTestId("card-balance-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(<CardBalanceTrade error="error" dataTestId="card-balance-error" />);
    expect(screen.getAllByTestId("card-balance-error")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(<CardBalanceTrade dataTestId="card-balance-without-data" />);
    expect(screen.getAllByTestId("card-balance-without-data")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<CardBalanceTrade label="label" value="value" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <CardBalanceTrade label="label" value="value" />
    ).root;
    expect(tree.props).toMatchObject({ label: "label", value: "value" });
  });
});

import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { InvestValueItem } from "../InvestValueItem";

describe("InvestValueItem", () => {
  test("Empty statement should be rendered", () => {
    render(<InvestValueItem title="" dataTestId="invest-value-item" />);
    expect(screen.getByTestId("invest-value-item")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<InvestValueItem title="title" />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});

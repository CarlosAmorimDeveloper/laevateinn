import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TextBalance } from "../TextBalance";

describe("TextBalance", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<TextBalance title="Text Balance" />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Loading statement should be rendered", () => {
    render(
      <TextBalance
        title="Text Balance"
        loading
        dataTestId="text-balance-loading"
      />
    );
    expect(screen.getAllByTestId("text-balance-loading")).toBeTruthy();
  });

  test("Sensitive Info should be rendered", () => {
    render(
      <TextBalance
        title="Text Balance"
        sensitiveInfo
        dataTestId="text-balance-sensitive-info"
      />
    );
    expect(screen.getAllByTestId("text-balance-sensitive-info")).toBeTruthy();
  });
});

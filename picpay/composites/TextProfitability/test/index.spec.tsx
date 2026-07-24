import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TextProfitability } from "../TextProfitability";

describe("TextProfitability", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<TextProfitability title="Text Balance" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Loading statement should be rendered", () => {
    render(
      <TextProfitability
        title="Text Balance"
        loading
        dataTestId="text-balance-loading"
      />
    );
    expect(screen.getAllByTestId("text-balance-loading")).toBeTruthy();
  });

  test("Negative values should be rendered", () => {
    render(
      <TextProfitability
        title="Text Balance"
        value="-15"
        dataTestId="text-balance-with-negative-values"
      />
    );
    expect(
      screen.getAllByTestId("text-balance-with-negative-values")
    ).toBeTruthy();
  });

  test("Currency filled without sensitiveInfo should be rendered", () => {
    render(
      <TextProfitability
        title="Text Balance"
        currency="R$"
        value="80"
        dataTestId="text-balance-currency"
      />
    );
    expect(screen.getAllByTestId("text-balance-currency")).toBeTruthy();
  });

  test("Sensitive Info should be rendered", () => {
    render(
      <TextProfitability
        title="Text Balance"
        sensitiveInfo
        currency="R$"
        value="80"
        dataTestId="text-balance-sensitive-info"
      />
    );
    expect(screen.getAllByTestId("text-balance-sensitive-info")).toBeTruthy();
  });

  test("Sensitive Info with negative value should be rendered", () => {
    render(
      <TextProfitability
        title="Text Balance"
        sensitiveInfo
        currency="R$"
        value="-80"
        dataTestId="text-balance-sensitive-info-with-negative-value"
      />
    );
    expect(
      screen.getAllByTestId("text-balance-sensitive-info-with-negative-value")
    ).toBeTruthy();
  });
});

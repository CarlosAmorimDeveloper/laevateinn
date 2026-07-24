import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { AssetDistributionCard } from "../AssetDistributionCard";

describe("AssetDistributionCard", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <AssetDistributionCard title="Ações" value={"35"} progress={35} />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <AssetDistributionCard
        loading
        dataTestId="asset-distribution-card-loading"
      />
    );
    expect(screen.getByTestId("asset-distribution-card-loading")).toBeTruthy();
  });

  test("Should have sensitiveInfo", () => {
    render(<AssetDistributionCard sensitiveInfo />);
    expect(
      screen.getByTestId("asset-distribution-card-sensitiveInfo")
    ).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(
      <AssetDistributionCard dataTestId="asset-distribution-card-without-data" />
    );
    expect(
      screen.getAllByTestId("asset-distribution-card-without-data")
    ).toBeTruthy();
  });
});

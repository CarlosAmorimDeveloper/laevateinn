import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { AssetInformation } from "../AssetInformation";

describe("AssetInformation", () => {
  test("Should render loading statement", () => {
    render(<AssetInformation loading dataTestId="asset-information-loading" />);
    expect(screen.getAllByTestId("asset-information-loading")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(<AssetInformation dataTestId="asset-information-without-data" />);
    expect(
      screen.getAllByTestId("asset-information-without-data")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <AssetInformation
          loading={false}
          hasGain={false}
          hasTopBorder={false}
          hasBottomBorder={false}
          label="Mínima"
          value="R$ 36,04"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Has gain should be rendered", () => {
    render(
      <AssetInformation
        hasGain
        hasTopBorder={false}
        hasBottomBorder={false}
        label="Mínima"
        value="R$ 36,04"
        dataTestId="asset-information-has-gain"
      />
    );
    expect(screen.getAllByTestId("asset-information-has-gain")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <AssetInformation
        loading={false}
        hasGain={false}
        hasTopBorder={false}
        hasBottomBorder={false}
        label="Mínima"
        value="R$ 36,04"
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      hasGain: false,
      hasTopBorder: false,
      hasBottomBorder: false,
      label: "Mínima",
      value: "R$ 36,04",
    });
  });
});

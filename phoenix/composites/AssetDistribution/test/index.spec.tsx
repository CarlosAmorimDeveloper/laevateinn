import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { AssetDistribution } from "../AssetDistribution";

describe("AssetDistribution", () => {
  test("Component should render", () => {
    render(<AssetDistribution dataTestId="asset-distribution" />);
    expect(screen.getByTestId("asset-distribution")).toBeTruthy();
  });

  test("Loading statemente should render", () => {
    render(
      <AssetDistribution dataTestId="asset-distribution-loading" loading />
    );
    expect(screen.getByTestId("asset-distribution-loading")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<AssetDistribution title="title" value="value" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

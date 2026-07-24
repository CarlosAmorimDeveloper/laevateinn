import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { BannerRate } from "../BannerRate";

describe("BannerRate", () => {
  test("Component should render", () => {
    render(<BannerRate dataTestId="banner-rate" />);
    expect(screen.getByTestId("banner-rate")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<BannerRate loading dataTestId="banner-rate-loading" />);
    expect(screen.getByTestId("banner-rate-loading")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<BannerRate />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});

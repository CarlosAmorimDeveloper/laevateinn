import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Logo } from "../../../Icons";
import { BannerCompanies } from "../BannerCompanies";

describe("BannerCompanies", () => {
  test("Component should render", () => {
    render(<BannerCompanies dataTestId="banner-companies" />);
    expect(screen.getByTestId("banner-companies")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<BannerCompanies loading dataTestId="banner-companies-loading" />);
    expect(screen.getByTestId("banner-companies-loading")).toBeTruthy();
  });

  test("Statement topLeftChildren  should be rendered", () => {
    render(
      <BannerCompanies
        topLeftChildren={Logo}
        dataTestId="banner-companies-top-left-children"
      />
    );
    expect(
      screen.getByTestId("banner-companies-top-left-children")
    ).toBeTruthy();
  });

  test("Statement bottomLeftChildren  should be rendered", () => {
    render(
      <BannerCompanies
        bottomLeftChildren={Logo}
        dataTestId="banner-companies-bottom-left-children"
      />
    );
    expect(
      screen.getByTestId("banner-companies-bottom-left-children")
    ).toBeTruthy();
  });

  test("Statement topRightChildren  should be rendered", () => {
    render(
      <BannerCompanies
        topRightChildren={Logo}
        dataTestId="banner-companies-top-right-children"
      />
    );
    expect(
      screen.getByTestId("banner-companies-top-right-children")
    ).toBeTruthy();
  });

  test("Statement bottomRightChildren  should be rendered", () => {
    render(
      <BannerCompanies
        bottomRightChildren={Logo}
        dataTestId="banner-companies-bottom-right-children"
      />
    );
    expect(
      screen.getByTestId("banner-companies-bottom-right-children")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<BannerCompanies />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});

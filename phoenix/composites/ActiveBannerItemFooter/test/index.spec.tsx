import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ActiveBannerItemFooter } from "../ActiveBannerItemFooter";

describe("ActiveBannerItemFooter", () => {
  test("Should be rendered without data", () => {
    render(<ActiveBannerItemFooter dataTestId="active-banner-item-footer" />);
    expect(screen.getByTestId("active-banner-item-footer")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <ActiveBannerItemFooter
        loading
        dataTestId="active-banner-item-footer-loading"
      />
    );
    expect(
      screen.getByTestId("active-banner-item-footer-loading")
    ).toBeTruthy();
  });

  test("Currency br should be rendered", () => {
    render(
      <ActiveBannerItemFooter
        currency="br"
        dataTestId="active-banner-item-footer-currency-br"
      />
    );
    expect(
      screen.getByTestId("active-banner-item-footer-currency-br")
    ).toBeTruthy();
  });

  test("Currency us should be rendered", () => {
    render(
      <ActiveBannerItemFooter
        currency="us"
        dataTestId="active-banner-item-footer-currency-us"
      />
    );
    expect(
      screen.getByTestId("active-banner-item-footer-currency-us")
    ).toBeTruthy();
  });

  test("Negative value should be rendered", () => {
    render(
      <ActiveBannerItemFooter
        variation="-1"
        dataTestId="active-banner-item-footer-negative-value"
      />
    );
    expect(
      screen.getByTestId("active-banner-item-footer-negative-value")
    ).toBeTruthy();
  });

  test("Positive value should be rendered", () => {
    render(
      <ActiveBannerItemFooter
        variation="99"
        dataTestId="active-banner-item-footer-positive-value"
      />
    );
    expect(
      screen.getByTestId("active-banner-item-footer-positive-value")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ActiveBannerItemFooter
        ticker="JBSS3"
        companyName="JBS S.A"
        price="36,63"
        percent="1,64"
        variation="-0,35"
        loading={false}
        currency="br"
      />
    ).root;
    expect(tree.props).toMatchObject({
      ticker: "JBSS3",
      companyName: "JBS S.A",
      price: "36,63",
      percent: "1,64",
      variation: "-0,35",
      loading: false,
      currency: "br",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveBannerItemFooter
          ticker="JBSS3"
          companyName="JBS S.A"
          price="36,63"
          percent="1,64"
          variation="-0,35"
          loading={false}
          currency="br"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

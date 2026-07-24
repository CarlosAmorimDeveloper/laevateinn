import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ActiveBannerItemHeader } from "../ActiveBannerItemHeader";

describe("ActiveBannerItemHeader", () => {
  test("Should be rendered without data", () => {
    render(
      <ActiveBannerItemHeader
        href="://"
        dataTestId="active-banner-item-header"
      />
    );
    expect(screen.getAllByTestId("active-banner-item-header")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <ActiveBannerItemHeader
        loading
        href="://"
        dataTestId="active-banner-item-header-loading"
      />
    );
    expect(
      screen.getAllByTestId("active-banner-item-header-loading")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ActiveBannerItemHeader
        href="https://www.google.com/"
        loading={false}
        id="1"
        image="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        tickerFallback="j"
      />
    ).root;
    expect(tree.props).toMatchObject({
      href: "https://www.google.com/",
      loading: false,
      id: "1",
      image:
        "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
      tickerFallback: "j",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveBannerItemHeader
          href="https://www.google.com/"
          loading={false}
          id="1"
          image="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
          tickerFallback="j"
          onClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

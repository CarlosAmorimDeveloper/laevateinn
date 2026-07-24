import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ActiveBannerItem } from "../ActiveBannerItem";
const logo =
  "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png";

describe("ActiveBannerItem", () => {
  test("Loading statement should be rendered", () => {
    render(
      <ActiveBannerItem
        title="title"
        tag="tag"
        icon={logo}
        ContentSubscription={() => <></>}
        region="br"
        loading
        dataTestId="active-banner-item-loading"
      />
    );
    expect(screen.getAllByTestId("active-banner-item-loading")).toBeTruthy();
  });

  test("Us Region should be rendered", () => {
    render(
      <ActiveBannerItem
        title="title"
        tag="tag"
        icon={logo}
        ContentSubscription={() => <></>}
        region="us"
        loading
        dataTestId="active-banner-item-us-region"
      />
    );
    expect(screen.getAllByTestId("active-banner-item-us-region")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveBannerItem
          title="title"
          tag="tag"
          icon={logo}
          ContentSubscription={() => <></>}
          region="br"
          dataTestId="active-banner-item-loading"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

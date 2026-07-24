import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { TextDayVariation } from "../../TextDayVariation";
import { ActiveFilteredItemFavorite } from "../ActiveFilteredItemFavorite";

describe("ActiveFilteredItemFavorite", () => {
  test("Should be rendered without data", () => {
    render(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={false}
        icon="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        title="Bolsa Gringa"
        tag="JBSS3"
        onClick={() => alert("ActiveFilteredItemFavorite")}
        href="://"
        ContentSubscription={() => (
          <TextDayVariation
            percentage="1,64"
            value="142.70"
            variation="+0,35"
            hasIndicator={false}
            loading={false}
            sensitiveInfo={false}
            hasCurrencyIcon
            currency="br"
            spacing={0}
          />
        )}
        dataTestId="active-filtered-item-favorite"
      />
    );
    expect(screen.getAllByTestId("active-filtered-item-favorite")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={true}
        icon="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        title="Bolsa Gringa"
        tag="JBSS3"
        onClick={() => alert("ActiveFilteredItemFavorite")}
        href="://"
        ContentSubscription={() => (
          <TextDayVariation
            percentage="1,64"
            value="142.70"
            variation="+0,35"
            hasIndicator={false}
            loading={false}
            sensitiveInfo={false}
            hasCurrencyIcon
            currency="br"
            spacing={0}
          />
        )}
        dataTestId="active-filtered-item-favorite-loading"
      />
    );
    expect(
      screen.getAllByTestId("active-filtered-item-favorite-loading")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const contentMock = jest.fn();
    const handleClick = jest.fn();

    const tree = renderer.create(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={false}
        icon="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        title="Bolsa Gringa"
        tag="JBSS3"
        href="://"
        ContentSubscription={contentMock}
        onClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      bordered: true,
      loading: false,
      icon: "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png",
      title: "Bolsa Gringa",
      tag: "JBSS3",
      href: "://",
      ContentSubscription: contentMock,
      onClick: handleClick,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveFilteredItemFavorite
          bordered={true}
          loading={false}
          icon="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
          title="Bolsa Gringa"
          tag="JBSS3"
          onClick={() => alert("ActiveFilteredItemFavorite")}
          href="://"
          ContentSubscription={() => (
            <TextDayVariation
              percentage="1,64"
              value="142.70"
              variation="+0,35"
              hasIndicator={false}
              loading={false}
              sensitiveInfo={false}
              hasCurrencyIcon
              currency="br"
              spacing={0}
            />
          )}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ActiveFilteredItemFavorite } from "../ActiveFilteredItemFavorite";

describe("ActiveFilteredItemFavorite", () => {
  test("Loading statement should be rendered", () => {
    render(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={true}
        icon={
          "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        }
        title={`Bolsa Gringa`}
        region="br"
        tag="JBSS3"
        value="100"
        dataTestId="active-filtered-item-loading"
      />
    );
    expect(screen.getAllByTestId("active-filtered-item-loading")).toBeTruthy();
  });

  test("Statement isFavorite should be rendered", () => {
    render(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={false}
        icon={
          "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        }
        title={`Bolsa Gringa`}
        region="br"
        tag="JBSS3"
        value="100"
        isFavorite
        onHeartClick={() => {}}
        dataTestId="active-filtered-item-favorite"
      />
    );
    expect(screen.getAllByTestId("active-filtered-item-favorite")).toBeTruthy();
  });

  test("Statement withoutFavorite should be rendered", () => {
    render(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={false}
        icon={
          "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        }
        title={`Bolsa Gringa`}
        region="br"
        tag="JBSS3"
        value="100"
        isFavorite={false}
        onHeartClick={() => {}}
        dataTestId="active-filtered-item-favorite"
      />
    );
    expect(screen.getAllByTestId("active-filtered-item-favorite")).toBeTruthy();
  });

  test("Statement isEditing should be rendered", () => {
    render(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={false}
        icon={
          "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        }
        title={`Bolsa Gringa`}
        region="br"
        tag="JBSS3"
        value="100"
        isEditing
        dataTestId="active-filtered-item-editing"
      />
    );
    expect(screen.getAllByTestId("active-filtered-item-editing")).toBeTruthy();
  });

  test("Event click should be true", () => {
    const handleClick = jest.fn();
    render(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={false}
        icon={
          "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        }
        title={`Bolsa Gringa`}
        region="br"
        tag="JBSS3"
        value="100"
        isEditing
        onClick={handleClick}
      />
    );
    fireEvent.click(screen.getByTestId("active-filtered-item-favorite-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Event heart click should be true", () => {
    const handleOnHeart = jest.fn();
    render(
      <ActiveFilteredItemFavorite
        bordered={true}
        loading={false}
        icon={
          "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        }
        title={`Bolsa Gringa`}
        region="br"
        tag="JBSS3"
        value="100"
        isEditing
        onHeartClick={handleOnHeart}
        isFavorite
      />
    );
    fireEvent.click(
      screen.getByTestId("active-filtered-item-favorite-heart-click")
    );
    expect(handleOnHeart).toHaveBeenCalled();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveFilteredItemFavorite
          bordered={true}
          loading={false}
          icon={
            "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
          }
          title={`Bolsa Gringa`}
          region="br"
          tag="JBSS3"
          value="100"
          dataTestId="active-filtered-item-loading"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

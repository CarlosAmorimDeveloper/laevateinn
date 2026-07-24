import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TextDayVariation } from "../../TextDayVariation/TextDayVariation";
import { ActiveFilteredItem } from "../ActiveFilteredItem";

describe("ActiveFilteredItem", () => {
  test("Loading statement should be rendered", () => {
    render(
      <ActiveFilteredItem
        bordered={true}
        loading={true}
        icon={
          "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        }
        title={`Bolsa Gringa`}
        region="br"
        tag="JBSS3"
        ContentSubscription={() => (
          <TextDayVariation
            percentage="-0,05"
            value="R$ 1,00"
            loading={false}
          />
        )}
        dataTestId="active-filtered-item-loading"
      />
    );
    expect(screen.getAllByTestId("active-filtered-item-loading")).toBeTruthy();
  });

  test("Click event should be rendered", () => {
    render(
      <ActiveFilteredItem
        bordered={true}
        loading={true}
        icon={
          "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
        }
        title={`Bolsa Gringa`}
        region="br"
        tag="JBSS3"
        ContentSubscription={() => (
          <TextDayVariation
            percentage="-0,05"
            value="R$ 1,00"
            loading={false}
          />
        )}
        dataTestId="active-filtered-item-loading"
      />
    );
    expect(screen.getAllByTestId("active-filtered-item-loading")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ActiveFilteredItem
          bordered={true}
          loading={false}
          icon={
            "https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
          }
          title={`Bolsa Gringa`}
          region="br"
          tag="JBSS3"
          ContentSubscription={() => (
            <TextDayVariation
              percentage="-0,05"
              value="R$ 1,00"
              loading={false}
            />
          )}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

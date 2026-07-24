import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { TextPercentVariation } from "../TextPercentVariation";

describe("TextPercentVariation", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TextPercentVariation
          hasLeftIcon={true}
          hasRightIcon={true}
          percentageDayVariation="+0,41%"
          iconType="arrow"
          region="br"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <TextPercentVariation
        loading
        dataTestId="text-percent-variation-loading"
        hasLeftIcon={true}
        hasRightIcon={false}
        percentageDayVariation="-0,41%"
        iconType="arrow"
        region="br"
      />
    );
    expect(
      screen.getAllByTestId("text-percent-variation-loading")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <TextPercentVariation
        hasLeftIcon={true}
        hasRightIcon={true}
        percentageDayVariation="-0,41%"
        iconType="arrow"
        loading={false}
        region="us"
      />
    ).root;
    expect(tree.props).toMatchObject({
      hasLeftIcon: true,
      hasRightIcon: true,
      percentageDayVariation: "-0,41%",
      iconType: "arrow",
      loading: false,
      region: "us",
    });
  });
});

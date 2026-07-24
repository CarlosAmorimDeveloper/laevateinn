import { FlagSquareBr } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ExploreItem } from "../ExploreItem";

describe("ExploreItem", () => {
  test("Click event should be rendered", () => {
    const handleClick = jest.fn();
    render(
      <ExploreItem
        icon={<FlagSquareBr.Web height={24} width={24} />}
        title={`Bolsa Gringa`}
        onClick={handleClick}
      />
    );
    fireEvent.click(screen.getByTestId("explore-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ExploreItem
          icon={<FlagSquareBr.Web height={24} width={24} />}
          onClick={() => {}}
          title={`Bolsa Gringa`}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

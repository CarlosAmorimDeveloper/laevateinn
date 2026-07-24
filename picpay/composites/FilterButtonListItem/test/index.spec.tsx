import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { FilterButtonListItem } from "../FilterButtonListItem";

describe("FilterButtonListItem", () => {
  test("Shoudl render tree of snapshot test in component", () => {
    const handleClick = jest.fn();
    const tree = renderer
      .create(
        <FilterButtonListItem
          title="Ações"
          selected={false}
          type="default"
          region="br"
          onClick={handleClick}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <FilterButtonListItem
        title="Ações"
        loading
        dataTestId="filter-button-list-item-loading"
      />
    );
    expect(screen.getByTestId("filter-button-list-item-loading")).toBeTruthy();
  });

  test("Should test fire event onclick", () => {
    const handleClick = jest.fn();

    render(<FilterButtonListItem title="Ações" onClick={handleClick} />);
    fireEvent.click(screen.getByTestId("filter-button-list-item-on-click"));
    expect(handleClick).toHaveBeenCalled();
  });
});

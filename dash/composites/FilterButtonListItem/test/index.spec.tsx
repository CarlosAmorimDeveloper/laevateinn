import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { FilterButtonListItem } from "../FilterButtonListItem";

describe("FilterButtonListItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<FilterButtonListItem title="title" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("Loading statement should be rendered", () => {
    render(
      <FilterButtonListItem
        title="title"
        loading
        dataTestId="filter-button-list-item-loading"
      />
    );
    expect(screen.getByTestId("filter-button-list-item-loading")).toBeTruthy();
  });

  it("Selected statement should be rendered", () => {
    render(
      <FilterButtonListItem
        title="title"
        loading={false}
        selected
        pointerColor="black"
        dataTestId="filter-button-list-item-selected"
      />
    );
    expect(screen.getByTestId("filter-button-list-item-selected")).toBeTruthy();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <FilterButtonListItem
        title="title"
        onClick={handleClick}
        dataTestId="filter-button-list-item-click"
      />
    );
    fireEvent.click(screen.getByTestId("filter-button-list-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });
});

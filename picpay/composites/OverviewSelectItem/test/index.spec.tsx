import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { OverviewSelectItem } from "../OverviewSelectItem";

describe("OverviewSelectItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <OverviewSelectItem
          loading={false}
          selected={false}
          title="All"
          type="all"
          onClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <OverviewSelectItem
        loading={true}
        selected={false}
        title="All"
        type="all"
        onClick={() => {}}
        dataTestId="overview-select-item-loading"
      />
    );
    expect(screen.getByTestId("overview-select-item-loading")).toBeTruthy();
  });

  test("Click test", () => {
    const handleClick = jest.fn();

    render(
      <OverviewSelectItem
        loading={false}
        selected={false}
        title="Brazuca"
        type="br"
        onClick={handleClick}
        dataTestId="overview-select-item"
      />
    );
    fireEvent.click(screen.getByTestId("overview-select-item"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Selected with type br should be rendered", () => {
    const handleClick = jest.fn();

    render(
      <OverviewSelectItem
        loading={false}
        selected
        title="Brazuca"
        type="br"
        onClick={handleClick}
        dataTestId="overview-select-item"
      />
    );
    fireEvent.click(screen.getByTestId("overview-select-item"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Selected with type us should be rendered", () => {
    const handleClick = jest.fn();

    render(
      <OverviewSelectItem
        loading={false}
        selected
        title="Gringo"
        type="us"
        onClick={handleClick}
        dataTestId="overview-select-item"
      />
    );
    fireEvent.click(screen.getByTestId("overview-select-item"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Without Selected with type br should be rendered", () => {
    const handleClick = jest.fn();

    render(
      <OverviewSelectItem
        loading={false}
        selected={false}
        title="Brazuca"
        type="br"
        onClick={handleClick}
        dataTestId="overview-select-item"
      />
    );
    fireEvent.click(screen.getByTestId("overview-select-item"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Without Selected with type us should be rendered", () => {
    const handleClick = jest.fn();

    render(
      <OverviewSelectItem
        loading={false}
        selected={false}
        title="Gringo"
        type="us"
        onClick={handleClick}
        dataTestId="overview-select-item"
      />
    );
    fireEvent.click(screen.getByTestId("overview-select-item"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Selected with type all should be rendered", () => {
    const handleClick = jest.fn();

    render(
      <OverviewSelectItem
        loading={false}
        selected
        title="All"
        type="all"
        onClick={handleClick}
        dataTestId="overview-select-item"
      />
    );
    fireEvent.click(screen.getByTestId("overview-select-item"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <OverviewSelectItem
        loading={false}
        selected={false}
        title="Brazuca"
        type="br"
        onClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      selected: false,
      title: "Brazuca",
      type: "br",
      onClick: handleClick,
    });
  });
});

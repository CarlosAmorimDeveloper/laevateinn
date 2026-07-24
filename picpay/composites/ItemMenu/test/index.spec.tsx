import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ItemMenu } from "../ItemMenu";

describe("ItemMenu", () => {
  test("Click event should be rendered", () => {
    const handleClick = jest.fn();
    render(
      <ItemMenu
        selected={true}
        title="Maiores altas"
        region="br"
        onClick={handleClick}
        dataTestId="invest-value-item"
      />
    );
    fireEvent.click(screen.getByTestId("invest-value-item"));
    expect(handleClick).toHaveBeenCalled();
    expect(screen.getByTestId("invest-value-item")).toBeTruthy();
  });

  test("Selected false should be rendered", () => {
    render(
      <ItemMenu
        selected={false}
        title="Maiores altas"
        region="br"
        onClick={() => {}}
        dataTestId="invest-value-item-selected-false"
      />
    );
    expect(screen.getByTestId("invest-value-item-selected-false")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ItemMenu
          selected={true}
          title="Maiores altas"
          region="br"
          onClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

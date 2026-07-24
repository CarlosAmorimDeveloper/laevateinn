import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { SelectTrade } from "../SelectTrade";

describe("SelectTrade", () => {
  test("Loading statement should be rendered", () => {
    render(
      <SelectTrade
        valueCheck={false}
        onClick={() => {}}
        onChangeCheck={() => {}}
        title="Limitada"
        description="Para comprar esse ativo por um preço acima do atual"
        loading={true}
        dataTestId="select-trade-loading"
      />
    );
    expect(screen.getByTestId("select-trade-loading")).toBeTruthy();
  });

  test("Click Event should be called", () => {
    const handleClick = jest.fn();
    render(
      <SelectTrade
        valueCheck={false}
        onClick={handleClick}
        onChangeCheck={() => {}}
        title="Limitada"
        description="Para comprar esse ativo por um preço acima do atual"
        loading={false}
        dataTestId="select-trade-click"
      />
    );
    fireEvent.click(screen.getByTestId("select-trade-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <SelectTrade
          valueCheck={false}
          onClick={() => {}}
          onChangeCheck={() => {}}
          title="Limitada"
          description="Para comprar esse ativo por um preço acima do atual"
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

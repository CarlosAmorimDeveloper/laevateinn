import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ProductNegotiation } from "../ProductNegotiation";

describe("ProductNegotiation", () => {
  test("Should render loading statement", () => {
    render(
      <ProductNegotiation loading dataTestId="product-negotiation-loading" />
    );
    expect(screen.getAllByTestId("product-negotiation-loading")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(
      <ProductNegotiation dataTestId="product-negotiation-without-data" />
    );
    expect(
      screen.getAllByTestId("product-negotiation-without-data")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ProductNegotiation
          loading={false}
          leftButtonLabel="Vender"
          rightButtonLabel="Comprar"
          leftButtonClick={() => {}}
          rightButtonClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Left button click test", () => {
    const handleClick = jest.fn();
    render(
      <ProductNegotiation
        loading={false}
        leftButtonLabel="Vender"
        rightButtonLabel="Comprar"
        leftButtonClick={handleClick}
        rightButtonClick={() => {}}
        dataTestId="product-negotiation-left-button-click"
      />
    );
    fireEvent.click(screen.getByText("Vender"));
    expect(
      screen.getAllByTestId("product-negotiation-left-button-click")
    ).toBeTruthy();
    expect(handleClick).toHaveBeenCalled();
  });

  test("Right button click test", () => {
    const handleClick = jest.fn();
    render(
      <ProductNegotiation
        loading={false}
        leftButtonLabel="Vender"
        rightButtonLabel="Comprar"
        leftButtonClick={() => {}}
        rightButtonClick={handleClick}
        dataTestId="product-negotiation-right-button-click"
      />
    );
    fireEvent.click(screen.getByText("Comprar"));
    expect(
      screen.getAllByTestId("product-negotiation-right-button-click")
    ).toBeTruthy();
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleLeftClick = jest.fn();
    const handleRightClick = jest.fn();

    const tree = renderer.create(
      <ProductNegotiation
        loading={false}
        leftButtonLabel="Vender"
        rightButtonLabel="Comprar"
        leftButtonClick={handleLeftClick}
        rightButtonClick={handleRightClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      leftButtonLabel: "Vender",
      rightButtonLabel: "Comprar",
      leftButtonClick: handleLeftClick,
      rightButtonClick: handleRightClick,
    });
  });
});

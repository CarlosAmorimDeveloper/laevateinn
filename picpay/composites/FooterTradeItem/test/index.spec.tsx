import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { FooterTradeItem } from "../FooterTradeItem";

describe("FooterTradeItem", () => {
  test("Should render loading statement", () => {
    render(
      <FooterTradeItem
        loading
        hasPosition
        href=""
        inputSubtotal=""
        labelSubtotal=""
        dataTestId="footer-trade-item-loading"
      />
    );
    expect(screen.getAllByTestId("footer-trade-item-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <FooterTradeItem
        error="error"
        hasPosition
        href=""
        inputSubtotal=""
        labelSubtotal=""
        dataTestId="footer-trade-item-error"
      />
    );
    expect(screen.getAllByTestId("footer-trade-item-error")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(
      <FooterTradeItem
        hasPosition
        href=""
        inputSubtotal=""
        labelSubtotal=""
        dataTestId="footer-trade-item-without-data"
      />
    );
    expect(
      screen.getAllByTestId("footer-trade-item-without-data")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <FooterTradeItem
          hasPosition
          href="https://www.google.com/"
          inputSubtotal="200"
          labelSubtotal="200"
          buttonText="Comprar"
          side="buy"
          onClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("ButtonPrimary should be rendered", () => {
    const handleClick = jest.fn();

    render(
      <FooterTradeItem
        side="buy"
        hasPosition
        href=""
        inputSubtotal=""
        labelSubtotal=""
        buttonText="Comprar"
        dataTestId="footer-trade-item-with-button-primary"
        onClick={handleClick}
      />
    );
    expect(
      screen.getAllByTestId("footer-trade-item-with-button-primary")
    ).toBeTruthy();
    fireEvent.click(screen.getByText("Comprar"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("ButtonSecondary should be rendered", () => {
    const handleClick = jest.fn();

    render(
      <FooterTradeItem
        side="sell"
        hasPosition
        href=""
        inputSubtotal=""
        labelSubtotal=""
        buttonText="Vender"
        dataTestId="footer-trade-item-with-button-secondary"
        onClick={handleClick}
      />
    );
    expect(
      screen.getAllByTestId("footer-trade-item-with-button-secondary")
    ).toBeTruthy();
    fireEvent.click(screen.getByText("Vender"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <FooterTradeItem
        hasPosition
        href=""
        inputSubtotal="80"
        labelSubtotal="100"
      />
    ).root;
    expect(tree.props).toMatchObject({
      inputSubtotal: "80",
      labelSubtotal: "100",
    });
  });
});

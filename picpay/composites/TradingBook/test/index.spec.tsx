import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TradingBook } from "../TradingBook";

describe("TradingBook", () => {
  test("Should render loading statement", () => {
    render(
      <TradingBook
        loading
        bookForce={{
          buyPercentage: 0.42717187080611974,
          sellPercentage: 0.5728281291938803,
        }}
        dataTestId="trading-book-loading"
      />
    );
    expect(screen.getAllByTestId("trading-book-loading")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(
      <TradingBook
        bookForce={{
          buyPercentage: 0.42717187080611974,
          sellPercentage: 0.5728281291938803,
        }}
        dataTestId="trading-book-without-data"
      />
    );
    expect(screen.getAllByTestId("trading-book-without-data")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TradingBook
          bookForce={{
            buyPercentage: 0.42717187080611974,
            sellPercentage: 0.5728281291938803,
          }}
          leftLabel="Venda"
          rightLabel="Compra"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
  //todo
  //   test("Values should be matching", () => {
  //     const tree = renderer.create(
  //       <TradingBook
  //         bookForce={{
  //           buyPercentage: 0.42717187080611974,
  //           sellPercentage: 0.5728281291938803,
  //         }}
  //         leftLabel="Venda"
  //         rightLabel="Compra"
  //       />
  //     ).root;
  //     expect(tree.props).toMatchObject({
  //       bookForce: {
  //         buyPercentage: 0.42717187080611974,
  //         sellPercentage: 0.5728281291938803,
  //       },
  //       leftLabel: "Venda",
  //       rightLabel: "Compra",
  //     });
  //   });
});

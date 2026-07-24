import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { OrderDetails } from "../OrderDetails";

describe("OrderDetails", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <OrderDetails
          title="Nike"
          ticker="NKE"
          label="Executado"
          type="execute"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<OrderDetails loading dataTestId="order-details-loading" />);
    expect(screen.getAllByTestId("order-details-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(<OrderDetails error="error" dataTestId="order-details-error" />);
    expect(screen.getAllByTestId("order-details-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<OrderDetails dataTestId="order-details-without-data" />);
    expect(screen.getAllByTestId("order-details-without-data")).toBeTruthy();
  });

  test("Should render canceled type", () => {
    render(
      <OrderDetails type="canceled" dataTestId="order-details-canceld-type" />
    );
    expect(screen.getAllByTestId("order-details-canceld-type")).toBeTruthy();
  });

  test("Should render opened type", () => {
    render(
      <OrderDetails type="opened" dataTestId="order-details-opened-type" />
    );
    expect(screen.getAllByTestId("order-details-opened-type")).toBeTruthy();
  });

  test("Should render partial-executed type", () => {
    render(
      <OrderDetails
        type="partial-executed"
        dataTestId="order-details-partial-executed-type"
      />
    );
    expect(
      screen.getAllByTestId("order-details-partial-executed-type")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <OrderDetails
        title="Nike"
        ticker="NKE"
        label="Executado"
        type="execute"
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Nike",
      ticker: "NKE",
      label: "Executado",
      type: "execute",
      error: "",
      loading: false,
    });
  });
});

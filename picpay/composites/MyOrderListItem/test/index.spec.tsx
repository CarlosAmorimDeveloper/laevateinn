import { ArrowRight } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { MyOrderListItem } from "../MyOrderListItem";

describe("MyOrderListItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <MyOrderListItem
          type="execute"
          tickerImage=""
          company="Petrobras"
          ticker="PETR4"
          labelTag="Executado"
          iconArrow={<ArrowRight.Web height={24} width={24} fill="#333333" />}
          orderTypeLabel="Tipo de pedido"
          orderTypeValue="Compra"
          quantityLabel="Quantidade"
          quantityValue="200"
          updateLabel="Atualização"
          updateValue="14/04/2022"
          href="://"
          onClickArrow={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<MyOrderListItem loading dataTestId="my-order-list-item-loading" />);
    expect(screen.getAllByTestId("my-order-list-item-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <MyOrderListItem error="error" dataTestId="my-order-list-item-error" />
    );
    expect(screen.getAllByTestId("my-order-list-item-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(
      <MyOrderListItem
        href="://"
        dataTestId="my-order-list-item-without-data"
      />
    );
    expect(
      screen.getAllByTestId("my-order-list-item-without-data")
    ).toBeTruthy();
  });

  test("Should test fire event click arrow", () => {
    const handleClickArrow = jest.fn();
    render(
      <MyOrderListItem
        iconArrow={<ArrowRight.Web height={24} width={24} fill="#333333" />}
        onClickArrow={handleClickArrow}
        href="://"
      />
    );
    fireEvent.click(screen.getByTestId("my-order-list-item-click-arrow"));
    expect(handleClickArrow).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClickArrow = jest.fn();
    const tree = renderer.create(
      <MyOrderListItem
        type="execute"
        tickerImage=""
        company="Petrobras"
        ticker="PETR4"
        labelTag="Executado"
        iconArrow={<ArrowRight.Web height={24} width={24} fill="#333333" />}
        orderTypeLabel="Tipo de pedido"
        orderTypeValue="Compra"
        quantityLabel="Quantidade"
        quantityValue="200"
        updateLabel="Atualização"
        updateValue="14/04/2022"
        href="://"
        onClickArrow={handleClickArrow}
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      type: "execute",
      tickerImage: "",
      company: "Petrobras",
      ticker: "PETR4",
      labelTag: "Executado",
      iconArrow: <ArrowRight.Web height={24} width={24} fill="#333333" />,
      orderTypeLabel: "Tipo de pedido",
      orderTypeValue: "Compra",
      quantityLabel: "Quantidade",
      quantityValue: "200",
      updateLabel: "Atualização",
      updateValue: "14/04/2022",
      href: "://",
      onClickArrow: handleClickArrow,
      error: "",
      loading: false,
    });
  });
});

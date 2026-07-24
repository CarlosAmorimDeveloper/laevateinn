import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { MyOrdersListItem } from "../MyOrdersListItem";

describe("MyOrdersListItem", () => {
  test("Component should render without data", () => {
    render(<MyOrdersListItem dataTestId="my-orders-list-item" />);
    expect(screen.getByTestId("my-orders-list-item")).toBeTruthy();
  });

  test("Status execute should be rendered", () => {
    render(
      <MyOrdersListItem
        statusColor="execute"
        dataTestId="my-orders-list-item-status-execute"
      />
    );
    expect(
      screen.getByTestId("my-orders-list-item-status-execute")
    ).toBeTruthy();
  });

  test("Status opened should be rendered", () => {
    render(
      <MyOrdersListItem
        statusColor="opened"
        dataTestId="my-orders-list-item-status-opened"
      />
    );
    expect(
      screen.getByTestId("my-orders-list-item-status-opened")
    ).toBeTruthy();
  });

  test("Status canceled should be rendered", () => {
    render(
      <MyOrdersListItem
        statusColor="canceled"
        dataTestId="my-orders-list-item-status-canceled"
      />
    );
    expect(
      screen.getByTestId("my-orders-list-item-status-canceled")
    ).toBeTruthy();
  });

  test("Status partial-executed should be rendered", () => {
    render(
      <MyOrdersListItem
        statusColor="partial-executed"
        dataTestId="my-orders-list-item-status-partial-executed"
      />
    );
    expect(
      screen.getByTestId("my-orders-list-item-status-partial-executed")
    ).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <MyOrdersListItem loading dataTestId="my-orders-list-item-loading" />
    );
    expect(screen.getByTestId("my-orders-list-item-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <MyOrdersListItem
        error="error"
        dataTestId="my-orders-list-item-loading"
      />
    );
    expect(screen.getByTestId("my-orders-list-item-loading")).toBeTruthy();
  });

  test("OnClick should be fired", () => {
    const handleClick = jest.fn();

    render(<MyOrdersListItem onClickInformation={handleClick} />);
    fireEvent.click(screen.getByTestId("my-orders-list-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <MyOrdersListItem
        statusColor="execute"
        loading={false}
        tag="NIKE24"
        tagName="Nike"
        title="Executada"
        orderTypeLabel="Tipo de pedido"
        orderType="Compra"
        quantityLabel="Quantidade"
        quantity="200"
        orderUpdateLabel="Atualização"
        date="11/04/2022 às 16:32"
        labelInformation="Ver mais informações"
        onClickInformation={handleClick}
        error=""
      />
    ).root;
    expect(tree.props).toMatchObject({
      statusColor: "execute",
      loading: false,
      tag: "NIKE24",
      tagName: "Nike",
      title: "Executada",
      orderTypeLabel: "Tipo de pedido",
      orderType: "Compra",
      quantityLabel: "Quantidade",
      quantity: "200",
      orderUpdateLabel: "Atualização",
      date: "11/04/2022 às 16:32",
      labelInformation: "Ver mais informações",
      onClickInformation: handleClick,
      error: "",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <MyOrdersListItem
          statusColor="execute"
          loading={false}
          tag="NIKE24"
          tagName="Nike"
          title="Executada"
          orderTypeLabel="Tipo de pedido"
          orderType="Compra"
          quantityLabel="Quantidade"
          quantity="200"
          orderUpdateLabel="Atualização"
          date="11/04/2022 às 16:32"
          labelInformation="Ver mais informações"
          onClickInformation={() => {}}
          error=""
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { MovementsItem } from "../MovementsItem";

describe("MovementsItem", () => {
  test("Component should render without data", () => {
    render(<MovementsItem dataTestId="movements-item" />);
    expect(screen.getByTestId("movements-item")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<MovementsItem loading dataTestId="movements-item-loading" />);
    expect(screen.getByTestId("movements-item-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(<MovementsItem error="error" dataTestId="movements-item-loading" />);
    expect(screen.getByTestId("movements-item-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <MovementsItem
        loading={false}
        error=""
        date="10/09/2022"
        hour="13:15"
        type="Compra"
        orderType="A mercado"
        ticker="JBSS3"
        ammount="100"
        value="R$ 26,42"
        totalValue="R$ 100.000,00"
        orderStatus="in-progress"
        orderStatusName="Em andamento"
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      error: "",
      date: "10/09/2022",
      hour: "13:15",
      type: "Compra",
      orderType: "A mercado",
      ticker: "JBSS3",
      ammount: "100",
      value: "R$ 26,42",
      totalValue: "R$ 100.000,00",
      orderStatus: "in-progress",
      orderStatusName: "Em andamento",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <MovementsItem
          loading={false}
          error=""
          date="10/09/2022"
          hour="13:15"
          type="Compra"
          orderType="A mercado"
          ticker="JBSS3"
          ammount="100"
          value="R$ 26,42"
          totalValue="R$ 100.000,00"
          orderStatus="in-progress"
          orderStatusName="Em andamento"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
